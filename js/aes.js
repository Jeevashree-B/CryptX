
async function generateAESKey() {

    // Generate a random AES-256 key
    const aesKey = await crypto.subtle.generateKey(
        {
            name: "AES-GCM",
            length: 256
        },
        true,
        ["encrypt", "decrypt"]
    );

    return aesKey;
}


async function encryptAES(plaintext, aesKey) {

    // Convert the message into bytes
    const encoder = new TextEncoder();
    const data = encoder.encode(plaintext);

    // Generate a random 12-byte initialization vector
    const iv = crypto.getRandomValues(new Uint8Array(12));

    // Encrypt the message using AES-GCM
    const encryptedData = await crypto.subtle.encrypt(
        {
            name: "AES-GCM",
            iv: iv
        },
        aesKey,
        data
    );

    // Return encrypted data and IV
    return {
        ciphertext: encryptedData,
        iv: iv
    };
}


function arrayBufferToHex(buffer) {

    // Convert the buffer into an array of bytes
    const bytes = new Uint8Array(buffer);

    // Convert each byte into hexadecimal
    const hex = Array.from(bytes)
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

    return hex;
}


async function decryptAES(ciphertext, aesKey, iv) {

    // Decrypt the encrypted data
    const decryptedData = await crypto.subtle.decrypt(
        {
            name: "AES-GCM",
            iv: iv
        },
        aesKey,
        ciphertext
    );

    // Convert decrypted bytes back into readable text
    const decoder = new TextDecoder();

    const plaintext = decoder.decode(decryptedData);

    return plaintext;
}

