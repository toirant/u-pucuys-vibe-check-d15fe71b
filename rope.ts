// rope.ts — the bouncer on the velvet rope.
// A vibe line is only let through if it is real text, one sentence,
// and short enough to fit the 199-character rope.

export const MAX_CHARS = 199;

export function bouncer(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("bouncer: empty line, nothing to file");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `bouncer: ${text.length} chars is over the ${MAX_CHARS} rope`,
    );
  }
  if (!text.endsWith(".")) {
    throw new Error("bouncer: a vibe line ends with a full stop");
  }
}
