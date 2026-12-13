
async function generateRSAKeyPair() {

    // Generate RSA public and private keys
    const keyPair = await crypto.subtle.generateKey(
        {
            name: "RSA-OAEP",
            modulusLength: 2048,
            publicExponent: new Uint8Array([1, 0, 1]),
            hash: "SHA-256"
        },
        true,
        ["encrypt", "decrypt"]
    );

    return keyPair;
}


async function encryptAESKeyWithRSA(aesKey, publicKey) {

    // Export the AES key into raw bytes
    const rawAESKey = await crypto.subtle.exportKey(
        "raw",
        aesKey
    );

    // Encrypt the AES key using the RSA public key
    const encryptedAESKey = await crypto.subtle.encrypt(
        {
            name: "RSA-OAEP"
        },
        publicKey,
        rawAESKey
    );

    return encryptedAESKey;
}


async function decryptAESKeyWithRSA(encryptedAESKey, privateKey) {

    // Decrypt the AES key using the RSA private key
    const decryptedAESKey = await crypto.subtle.decrypt(
        {
            name: "RSA-OAEP"
        },
        privateKey,
        encryptedAESKey
    );

    // Import the recovered bytes as an AES-GCM key
    const aesKey = await crypto.subtle.importKey(
        "raw",
        decryptedAESKey,
        {
            name: "AES-GCM"
        },
        true,
        ["encrypt", "decrypt"]
    );

    return aesKey;
}
