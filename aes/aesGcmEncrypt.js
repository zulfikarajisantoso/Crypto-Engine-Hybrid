import crypto from "crypto";

function aesGcmEncryptBase64(plaintext, keyB64, ivStr) {
    try {
      let payloadString = JSON.stringify(plaintext);
      const key = Buffer.from(keyB64, "base64"); 
      const iv = Buffer.from(ivStr, "utf8"); 
  
      let algo;
      switch (key.length) {
        case 16:
          algo = "aes-128-gcm";
          break;
        case 24:
          algo = "aes-192-gcm";
          break;
        case 32:
          algo = "aes-256-gcm";
          break;
        default:
          throw new Error("Unsupported AES key length: " + key.length);
      }
  
      const cipher = crypto.createCipheriv(algo, key, iv, { authTagLength: 16 });
  
      const ct1 = cipher.update(payloadString, "utf8");
      const ct2 = cipher.final();
      const ciphertext = Buffer.concat([ct1, ct2]);
      const authTag = cipher.getAuthTag();
  
      const out = Buffer.concat([ciphertext, authTag]); 
      return out.toString("base64");
    } catch (e) {
      console.error(e);
      return null;
    }
  }

export default aesGcmEncryptBase64;