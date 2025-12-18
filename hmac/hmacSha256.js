import crypto from "crypto";

export default function hmacSha256HexLower(signInput, mAesKey) {
  try {
    const key = Buffer.from(mAesKey, "utf8");
    return crypto
      .createHmac("sha256", key)
      .update(signInput, "utf8")
      .digest("hex")
      .toLowerCase();
  } catch {
    return "";
  }
}


