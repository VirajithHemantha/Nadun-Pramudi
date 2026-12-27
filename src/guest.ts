export const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"] as const;
export type Prefix = (typeof PREFIXES)[number];

/**
 * Combines a prefix and a name into the name shown to the guest.
 * "Dear" is a greeting style, not a title: the greeting adds "Dear" itself,
 * so it never appears in the display name.
 */
export function formatDisplayName(prefix: string, name: string): string {
  const n = name.trim().replace(/\s+/g, " ");
  if (!n) return "";
  switch (prefix) {
    case "Family":
      return `${n} and Family`;
    case "Dear":
    case "":
      return n;
    default:
      return `${prefix} ${n}`;
  }
}

/** Personalized invitation URL: {baseURL}/{displayName}, safely encoded. */
export function buildGuestLink(baseUrl: string, displayName: string): string {
  // Also encode characters that chat apps tend to cut off the end of a link.
  const path = encodeURIComponent(displayName).replace(
    /[!'()*]|\.$/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  return `${baseUrl.replace(/\/+$/, "")}/${path}`;
}

const RESERVED_PATHS = new Set(["admin", "index.html"]);

/**
 * Reads the guest's display name from the current URL.
 * Supports the path form (/Mr.%20Sanjaya) and the older
 * ?prefix=Mr.&name=Sanjaya links that may already have been sent.
 */
export function readGuestDisplayName(): string {
  const params = new URLSearchParams(window.location.search);
  const legacyName = params.get("name");
  if (legacyName) return formatDisplayName(params.get("prefix") ?? "", legacyName);

  const raw = window.location.pathname.replace(/^\/+|\/+$/g, "");
  if (!raw || raw.includes("/")) return "";
  let decoded: string;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return "";
  }
  decoded = decoded.trim().replace(/\s+/g, " ");
  if (!decoded || RESERVED_PATHS.has(decoded.toLowerCase())) return "";
  return decoded;
}
