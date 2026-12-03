export const config = { runtime: "edge" };

export default async function handler(request: Request) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "OPENAI_API_KEY belum diatur di Vercel Environment Variables." },
      { status: 501 },
    );
  }
  const blob = await request.blob();
  if (blob.size === 0) {
    return Response.json({ error: "Audio kosong." }, { status: 400 });
  }
  const url = new URL(request.url);
  const lang = url.searchParams.get("lang");
  const form = new FormData();
  form.append("file", blob, "audio.webm");
  form.append("model", "whisper-1");
  if (lang && /^[a-z]{2}$/.test(lang)) form.append("language", lang);

  const resp = await fetch("https://api.openai.com/v1/audio/transcriptions", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}` },
    body: form,
  });

  if (!resp.ok) {
    return Response.json({ error: "Gagal mentranskripsi audio." }, { status: 502 });
  }
  const data = (await resp.json()) as { text?: string };
  return Response.json({ text: (data.text ?? "").trim() });
}
