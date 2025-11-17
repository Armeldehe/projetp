// app/api/generate/route.js
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request) {
  try {
    const body = await request.json();
    const { prompt, user_id } = body ?? {};

    // checks basiques + messages clairs pour le dev
    if (!prompt || !user_id) {
      return NextResponse.json(
        { error: "Missing prompt or user_id in request body", body },
        { status: 400 }
      );
    }

    // Check env vars early
    const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        { error: "Supabase env vars missing. NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY not set" },
        { status: 500 }
      );
    }
    if (!OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY not set in environment" },
        { status: 500 }
      );
    }

    // Init supabase server client (service role key)
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // (Optionnel) simple quota check
    try {
      const today = new Date().toISOString().slice(0, 10);
      const { count, error: countErr } = await supabase
        .from("generations")
        .select("id", { head: true, count: "exact" })
        .eq("user_id", user_id)
        .gte("created_at", `${today}T00:00:00Z`);
      if (countErr) {
        console.warn("Quota check error:", countErr);
      } else if (typeof count === "number" && count >= 5) {
        return NextResponse.json({ error: "Quota journalier dépassé (5)" }, { status: 429 });
      }
    } catch (e) {
      console.warn("Quota check failed:", String(e));
    }

    // Appel OpenAI via fetch (no dependency)
    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 800,
      }),
    });

    if (!openaiRes.ok) {
      const text = await openaiRes.text();
      console.error("OpenAI returned error:", openaiRes.status, text);
      return NextResponse.json(
        { error: "OpenAI API error", status: openaiRes.status, details: text },
        { status: 502 }
      );
    }

    const openaiJson = await openaiRes.json();
    const resultText = openaiJson.choices?.[0]?.message?.content ?? JSON.stringify(openaiJson);

    // Sauvegarde en DB
    const { error: dbError } = await supabase.from("generations").insert({
      user_id,
      prompt,
      result: resultText,
    });

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      return NextResponse.json({ error: "Supabase insert error", details: dbError }, { status: 500 });
    }

    return NextResponse.json({ result: resultText });
  } catch (err) {
    console.error("Unhandled server error in /api/generate:", err);
    return NextResponse.json({ error: "Unhandled server error", details: String(err) }, { status: 500 });
  }
}
