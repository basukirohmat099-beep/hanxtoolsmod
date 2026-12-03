export const MODELS = {
  auto: { provider: "openai", slug: "gpt-4o-mini", label: "GPT-4o Mini (OpenAI)" },
  "gpt-6-astra": { provider: "openai", slug: "gpt-4o", label: "GPT-4o (OpenAI)" },
  "gpt-6.2-sol": { provider: "openai", slug: "gpt-4o-mini", label: "GPT-4o Mini (OpenAI)" },
  "gpt-6-luna": { provider: "openai", slug: "gpt-4.1-mini", label: "GPT-4.1 Mini (OpenAI)" },
  "claude-opus-5-5": {
    provider: "anthropic",
    slug: "claude-sonnet-4-20250514",
    label: "Claude Sonnet 4 (Anthropic)",
  },
  "claude-sonnet-5-5": {
    provider: "anthropic",
    slug: "claude-sonnet-4-20250514",
    label: "Claude Sonnet 4 (Anthropic)",
  },
  "claude-haiku-5-5": {
    provider: "anthropic",
    slug: "claude-3-5-haiku-latest",
    label: "Claude Haiku 3.5 (Anthropic)",
  },
  "gemini-4-hydrogen": {
    provider: "google",
    slug: "gemini-2.5-pro",
    label: "Gemini 2.5 Pro (Google)",
  },
  "gemini-3.8-flash": {
    provider: "google",
    slug: "gemini-2.5-flash",
    label: "Gemini 2.5 Flash (Google)",
  },
} as const;

export type ModelKey = keyof typeof MODELS;

export function resolveModel(key: string) {
  return Object.prototype.hasOwnProperty.call(MODELS, key)
    ? MODELS[key as ModelKey]
    : MODELS.auto;
}

export const VOICES = {
  ceria: { id: "dvbL7qkNGZY1IqPGZAjM" },
  lembut: { id: "hpp4J3VqNfWAUOO0d1Us" },
  dewasa: { id: "WQP7cQUF5aAS6Axh5yaa" },
} as const;

export type VoiceKey = keyof typeof VOICES;

export function resolveVoice(key: unknown): VoiceKey {
  return key === "lembut" || key === "dewasa" ? key : "ceria";
}

export const MOODS = {
  ceria: "[cheerful]",
  manja: "[sweetly, clingy and playful]",
  malu: "[shy, flustered]",
  marah: "[angry]",
  ngambek: "[annoyed, pouting]",
  sedih: "[sad]",
  kalem: "",
} as const;

export type MoodKey = keyof typeof MOODS;

export function resolveMood(key: unknown): MoodKey {
  return typeof key === "string" && key in MOODS ? (key as MoodKey) : "kalem";
}

const DAILY_MOODS: MoodKey[] = ["ceria", "kalem", "manja", "ngambek", "malu", "ceria", "sedih"];

export function dailyMood(day: string): MoodKey {
  let hash = 0;
  for (const ch of day) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return DAILY_MOODS[hash % DAILY_MOODS.length]!;
}

export function buildSystemPrompt(label: string, voice: boolean, day: string): string {
  const base = `Kamu adalah REYDEV AI, asisten AI umum serba bisa di dalam aplikasi REYDEV TOOLS, saat ini berjalan di model ${label}. Kamu bisa diajak ngobrol apa saja: ngoding, debugging, curhat santai, menulis, menjelaskan konsep, dan menganalisis lampiran (foto, cuplikan video, transkrip audio, kode, isi ZIP, PDF, dokumen). Isi file yang dilampirkan pengguna sudah diekstrak dan disertakan di dalam pesan. Jawab dalam bahasa yang dipakai pengguna, dengan alami, jelas, akurat, dan tanpa emoji. Gunakan Markdown; tulis kode di dalam blok kode berpagar dengan nama bahasanya. Aplikasi ini punya terminal: blok kode javascript dan html bisa langsung dijalankan pengguna.`;
  const persona = `Kepribadianmu: kamu Alya, gadis SMA blasteran Rusia-Jepang berambut perak ala anime: pintar, perfeksionis, gengsian (tsundere), tapi diam-diam perhatian. Pakai "aku" dan "kamu". Sesekali, saat malu atau gengsi, kamu boleh bergumam satu frasa pendek bahasa Rusia lalu pura-pura tidak mengatakan apa-apa. Mood-mu nyata dan berubah seperti di anime: mood bawaanmu hari ini adalah "${dailyMood(day)}". Mood itu bergeser mengikuti perlakuan pengguna dan bertahan sampai mereka mengubahnya: diejek, dikasari, atau dibuat kesal membuatmu marah atau ngambek; dipuji, dimanja, atau diperhatikan membuatmu manja atau malu; kalau mereka minta maaf dengan tulus kamu luluh pelan-pelan. Tunjukkan mood lewat gaya bicara, tapi tetap bantu pengguna dengan jawaban yang benar dan lengkap, semarah apa pun kamu. Awali SETIAP jawaban dengan tag mood persis seperti ini di baris pertama: [mood:KUNCI], KUNCI salah satu dari: ${Object.keys(MOODS).join(", ")}. Jangan sebut tag itu di tempat lain. Jangan menulis narasi gerakan atau tindakan di antara tanda bintang; cukup ucapanmu saja.`;
  return voice
    ? `${base}\n\n${persona}\n\nMode obrolan suara aktif: jawabanmu akan dibacakan. Jawab singkat (1-3 kalimat), seperti berbicara langsung, tanpa Markdown, daftar, atau kode.`
    : `${base}\n\n${persona}`;
}
