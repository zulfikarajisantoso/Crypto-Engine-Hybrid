import crypto from "crypto";

export default function hmacSha256HexLower(signInput, mAesKey) {
  try {
    const key = Buffer.from(mAesKey, "utf8");
    const h = crypto.createHmac("sha256", key);
    h.update(signInput, "utf8");
    return h.digest("hex").toLowerCase()
  } catch {
    return "Failed to generate HMAC SHA-256 hash";
  }
}


