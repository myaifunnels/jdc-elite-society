/**
 * QR Ph (EMVCo) helpers for payout QR codes from GCash and BPI.
 * A QR Ph payload starts with "000201" and ends with a CRC ("6304" + 4 hex) over the rest,
 * so a valid CRC means the code was read completely and was not changed.
 */

export const MAX_QR_PAYLOAD = 1024;

function crc16(text: string) {
  let crc = 0xffff;
  for (let i = 0; i < text.length; i += 1) {
    crc ^= text.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/** Top-level tag → value. Returns null when the TLV structure is broken. */
export function parseEmv(payload: string): Map<string, string> | null {
  const out = new Map<string, string>();
  let cursor = 0;
  while (cursor < payload.length) {
    const tag = payload.slice(cursor, cursor + 2);
    const length = Number(payload.slice(cursor + 2, cursor + 4));
    if (
      !/^\d{2}$/.test(tag) ||
      !Number.isFinite(length) ||
      cursor + 4 + length > payload.length
    )
      return null;
    out.set(tag, payload.slice(cursor + 4, cursor + 4 + length));
    cursor += 4 + length;
  }
  return out;
}

export function isValidQrPh(payload: string) {
  if (
    !payload ||
    payload.length > MAX_QR_PAYLOAD ||
    !payload.startsWith("000201")
  )
    return false;
  const crcAt = payload.lastIndexOf("6304");
  if (crcAt < 0 || crcAt !== payload.length - 8) return false;
  if (
    crc16(payload.slice(0, crcAt + 4)) !==
    payload.slice(crcAt + 4).toUpperCase()
  )
    return false;
  return parseEmv(payload) !== null;
}

/** The account holder name inside the QR (tag 59). GCash often masks part of it. */
export function qrAccountName(payload: string) {
  return parseEmv(payload)?.get("59")?.trim() ?? "";
}

/** Which wallet or bank issued the QR, when it can be told from the payload. */
export function qrProvider(payload: string): "GCash" | "BPI" | "" {
  const upper = payload.toUpperCase();
  if (upper.includes("GXCHPHM2") || upper.includes("GCASH")) return "GCash";
  if (upper.includes("BOPIPHMM") || upper.includes("BPI")) return "BPI";
  return "";
}
