export function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const TOPIC_PREFIX_RE = /^\[([^\]]+)\]\r?\n([\s\S]*)$/;
const ARABIC_CHAR_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g;
const LATIN_CHAR_RE = /[A-Za-z]/g;

/** Detects natural text direction ("rtl" for Arabic, "ltr" for English/other). */
export function detectTextDir(text: string): "rtl" | "ltr" {
  const arabicCount = (text.match(ARABIC_CHAR_RE) ?? []).length;
  const latinCount = (text.match(LATIN_CHAR_RE) ?? []).length;
  return arabicCount > latinCount ? "rtl" : "ltr";
}

/** Splits an optional leading `[Topic]` line from the message body and detects body direction. */
export function parseMessageContent(raw: string): {
  topic: string | null;
  body: string;
  dir: "rtl" | "ltr";
} {
  const match = raw.match(TOPIC_PREFIX_RE);
  const topic = match?.[1]?.trim() || null;
  const body = match ? (match[2] ?? "").trimStart() : raw;
  return {
    topic,
    body,
    dir: detectTextDir(body),
  };
}
