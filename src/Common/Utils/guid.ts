// Lightweight cross-platform UUIDv4 generator
// Uses crypto.randomUUID when available (Node 19+/modern browsers), otherwise falls back to a secure RNG implementation.

export function generateGuid(): string {
  // Prefer native implementation when available
  const g = globalThis as unknown as { crypto?: Crypto & { randomUUID?: () => string } };
  if (g.crypto && typeof g.crypto.randomUUID === 'function') {
    return g.crypto.randomUUID();
  }

  // Fallback to a RFC4122-compliant UUIDv4 generator using crypto.getRandomValues
  const bytes = new Uint8Array(16);
  if (g.crypto && typeof g.crypto.getRandomValues === 'function') {
    g.crypto.getRandomValues(bytes);
  } else {
    // Last resort: Math.random() (not cryptographically secure) — extremely unlikely in modern environments.
    for (let i = 0; i < 16; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }

  // Per RFC4122: set version bits (4) and clock_seq_hi_and_reserved bits
  bytes[6] = (bytes[6] & 0x0f) | 0x40; // version 4
  bytes[8] = (bytes[8] & 0x3f) | 0x80; // variant 10

  const hex: string[] = [];
  for (let i = 0; i < 16; i++) {
    hex.push(bytes[i].toString(16).padStart(2, '0'));
  }

  return `${hex.slice(0, 4).join('')}-${hex.slice(4, 6).join('')}-${hex.slice(6, 8).join('')}-${hex.slice(8, 10).join('')}-${hex.slice(10, 16).join('')}`;
}
