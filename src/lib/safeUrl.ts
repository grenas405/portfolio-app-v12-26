/**
 * Explicit allow-list URL guard (OWASP defense-in-depth against javascript:/data: injection).
 */
const ALLOWED_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'sms:']);

export function assertSafeHref(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) {
    return trimmed;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`Invalid URL configured: ${trimmed}`);
  }

  if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
    throw new Error(`Disallowed URL protocol "${parsed.protocol}" in: ${trimmed}`);
  }

  return parsed.toString();
}
