/**
 * Validates and sanitizes external URLs to prevent javascript: or data: URI injection.
 */
export function sanitizeExternalUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed, 'https://placeholder.local');
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return trimmed;
    }
  } catch {
    return '';
  }
  return '';
}

/**
 * Computes a darker hover shade and RGB string from a hex color (#RRGGBB).
 */
export function deriveAccentTokens(hex) {
  const clean = /^#[0-9A-Fa-f]{6}$/.test(hex || '') ? hex : '#C8102E';
  const r = parseInt(clean.slice(1, 3), 16);
  const g = parseInt(clean.slice(3, 5), 16);
  const b = parseInt(clean.slice(5, 7), 16);

  const darken = (v) => Math.max(0, Math.round(v * 0.82));
  const hover = `#${[darken(r), darken(g), darken(b)]
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('')}`;

  return {
    accent: clean,
    hover,
    soft: `rgba(${r}, ${g}, ${b}, 0.08)`,
    border: `rgba(${r}, ${g}, ${b}, 0.25)`,
  };
}

/**
 * Trims and bounds plain-text input.
 */
export function cleanText(value, maxLength = 500) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .trim()
    .slice(0, maxLength);
}
