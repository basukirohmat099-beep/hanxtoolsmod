import { VOICES, resolveMood, resolveVoice, MOODS } from "../_lib/models";

export const config = { runtime: "edge" };

export default async function handler(request: Request) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "ELEVENLABS_API_KEY belum diatur di Vercel Environment Variables." },
      { status: 501 },
    );
  }
  const body = (await request.json().catch(() => null)) as {
    text?: string;
    voice?: string;
    mood?: string;
  } | null;
  const text = body?.text?.trim();
  if (!text) return Response.json({ error: "Teks tidak valid." }, { status: 400 });

  const voice = resolveVoice(body?.voice);
  const mood = resolveMood(body?.mood);
  const cue = MOODS[mood];
  const script = cue ? `${cue} ${text}` : text;

  const resp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICES[voice].id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "xi-api-key": apiKey,
    },
    body: JSON.stringify({
      text: script,
      model_id: "eleven_multilingual_v2",
    }),
  });

  if (!resp.ok) {
    return Response.json({ error: "Gagal menghasilkan suara." }, { status: 502 });
  }

  return new Response(resp.body, {
    headers: {
      "Content-Type": "audio/mpeg",
      "Cache-Control": "private, no-store",
    },
  });
}
