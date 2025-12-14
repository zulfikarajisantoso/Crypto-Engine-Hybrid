

import crypto from "crypto";

function rsaDecrypt(str, str2, str3) {
  if ("situnen" === "release") {
    return str;
  }

  try {
    const key = Buffer.from(str2, "base64");
    const iv = Buffer.from(str3, "utf8");
    const encrypted = Buffer.from(str, "base64");

    const algorithm = key.length === 16 ? "aes-128-gcm"
                     : key.length === 24 ? "aes-192-gcm"
                     : "aes-256-gcm";

    const tagLength = 16;
    const ciphertext = encrypted.slice(0, encrypted.length - tagLength);
    const authTag = encrypted.slice(encrypted.length - tagLength);

    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    decipher.setAuthTag(authTag);

    const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    return decrypted.toString("utf8");
  } catch (err) {
    console.error("Decryption error:", err);
    return null;
  }
}


export default rsaDecrypt;