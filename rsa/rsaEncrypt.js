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
const strPublicKey = 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA0UQfZRSV8UYTsK+LhuiFpvjrxaX6m726PKMDWjm6OXmy4Wv+0wr6VBSus5dVxgGrF4dnFuCID8TZ8mqfQS0w4/HqY6iUk5WSLVCrH7znsu5YKXoFd9m3eFIcSzyJZ2Bfz3/sTpjNyYIJeO+f7KkZoMarq5lTB6/38VfMGstI4YGEokH6t9UX5tDcz/kWRFRkUT3Xztqb6uO9okQqH7g8Ft0UOuhFj7WIL9uHNbToIP4bBVgBLCp5Nki8EclmCm3hI8s/k4yYi8OLwGo9AQB65Jrniq1uClZxkTyxsfcHGLSMp1hpy9I6JEpKQL3XqJso7OgHzkb0mkq2eZOA0nGnTQIDAQAB'


console.log(rsaEncrypt("9IUEhpOucFHh7UHxrLFJ0mFn6ZurCBy8PaumN+M0fTM=", strPublicKey));

export default rsaEncrypt;