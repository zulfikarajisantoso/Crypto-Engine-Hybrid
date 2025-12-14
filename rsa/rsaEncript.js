import forge from "node-forge";

function rsaEncrypt(base64String, serverPublicKeyBase64) {
    try {
        const pem =
            "-----BEGIN PUBLIC KEY-----\n" +
            serverPublicKeyBase64.match(/.{1,64}/g).join("\n") +
            "\n-----END PUBLIC KEY-----";

        const publicKey = forge.pki.publicKeyFromPem(pem);

        const encryptedBytes = publicKey.encrypt(base64String, "RSA-OAEP", {
            md: forge.md.sha256.create(),
            mgf1: { md: forge.md.sha1.create() }
        });

        return forge.util.encode64(encryptedBytes);
    } catch (e) {
        console.error("Encryption error:", e);
        return null;
    }
}

export default rsaEncrypt;