
// =====================================
// 0. STORE CRYPTOGRAPHIC KEYS
// =====================================

// Store the generated AES key
let currentAESKey = null;

// Store the generated RSA key pair
let currentRSAKeyPair = null;


// =====================================
// 1. CHARACTER COUNTER
// =====================================

const messageInput = document.getElementById("plaintext");
const charCount = document.getElementById("char-count");

messageInput.addEventListener("input", function () {

    const currentLength = messageInput.value.length;

    charCount.textContent = currentLength + " / 2000 characters";

});


// =====================================
// 2. ENCRYPT MESSAGE
// =====================================

const encryptButton = document.getElementById("encrypt-btn");

encryptButton.addEventListener("click", async function () {

    const plaintext = messageInput.value;

    if (plaintext.trim() === "") {
        alert("Please enter a message first!");
        return;
    }

    try {

        // ---------------------------------
        // STEP 1: GENERATE AES KEY
        // ---------------------------------

        currentAESKey = await generateAESKey();

        console.log("AES Key Generated!");


        // ---------------------------------
        // STEP 2: GENERATE RSA KEY PAIR
        // ---------------------------------

        currentRSAKeyPair = await generateRSAKeyPair();

        console.log("RSA Key Pair Generated!");


        // ---------------------------------
        // STEP 3: EXPORT RSA PUBLIC KEY
        // ---------------------------------

        const publicKeyData = await crypto.subtle.exportKey(
            "spki",
            currentRSAKeyPair.publicKey
        );

        // Convert public key bytes into Base64
        const publicKeyBase64 = btoa(
            String.fromCharCode(
                ...new Uint8Array(publicKeyData)
            )
        );

        // Display RSA public key
        document.getElementById("public-key-output").value =
            publicKeyBase64;


        // ---------------------------------
        // STEP 4: DISPLAY PRIVATE KEY STATUS
        // ---------------------------------

        document.getElementById("private-key-output").value =
            "RSA private key generated successfully.\n" +
            "Stored in application memory.";


        // ---------------------------------
        // STEP 5: UPDATE RSA STATUS
        // ---------------------------------

        document.getElementById("rsa-status").textContent =
            "RSA-2048 key pair generated successfully!";


        // ---------------------------------
        // STEP 6: ENCRYPT AES KEY USING RSA
        // ---------------------------------

        const encryptedAESKey = await encryptAESKeyWithRSA(
            currentAESKey,
            currentRSAKeyPair.publicKey
        );

        console.log("AES Key Successfully Encrypted Using RSA!");


        // Convert RSA encrypted AES key into hexadecimal
        const encryptedAESKeyHex = arrayBufferToHex(
            encryptedAESKey
        );

        // Display RSA encrypted AES key
        document.getElementById("encrypted-aes-key-output").value =
            encryptedAESKeyHex;


        // ---------------------------------
        // STEP 7: ENCRYPT MESSAGE USING AES
        // ---------------------------------

        const result = await encryptAES(
            plaintext,
            currentAESKey
        );

        console.log("AES Encryption Successful!");


        // ---------------------------------
        // STEP 8: CONVERT OUTPUT TO HEX
        // ---------------------------------

        const ciphertextHex = arrayBufferToHex(
            result.ciphertext
        );

        const ivHex = arrayBufferToHex(
            result.iv
        );


        // ---------------------------------
        // STEP 9: DISPLAY ENCRYPTED OUTPUT
        // ---------------------------------

        document.getElementById("ciphertext-output").value =
            ciphertextHex;

        document.getElementById("iv-output").value =
            ivHex;


        // Clear previous decrypted message
        document.getElementById("decrypted-output").value = "";


        // ---------------------------------
        // STEP 10: SHOW OUTPUT SECTION
        // ---------------------------------

        document.getElementById("output-section").hidden = false;

        document.getElementById("output-section").scrollIntoView({
            behavior: "smooth"
        });


    } catch (error) {

        console.error("Encryption failed:", error);

        alert("Something went wrong during encryption.");

    }

});


// =====================================
// 3. DECRYPT MESSAGE
// =====================================

const decryptButton = document.getElementById("decrypt-btn");

decryptButton.addEventListener("click", async function () {

    try {

        // Check whether encryption has happened
        if (!currentAESKey || !currentRSAKeyPair) {

            alert("Please encrypt a message first!");

            return;

        }


        // ---------------------------------
        // STEP 1: GET ENCRYPTED DATA
        // ---------------------------------

        const ciphertextHex =
            document.getElementById("ciphertext-output").value;

        const ivHex =
            document.getElementById("iv-output").value;

        const encryptedAESKeyHex =
            document.getElementById("encrypted-aes-key-output").value;


        // ---------------------------------
        // STEP 2: CONVERT HEX TO BYTES
        // ---------------------------------

        const ciphertextBytes = new Uint8Array(
            ciphertextHex.match(/.{1,2}/g).map(
                byte => parseInt(byte, 16)
            )
        );

        const ivBytes = new Uint8Array(
            ivHex.match(/.{1,2}/g).map(
                byte => parseInt(byte, 16)
            )
        );

        const encryptedAESKeyBytes = new Uint8Array(
            encryptedAESKeyHex.match(/.{1,2}/g).map(
                byte => parseInt(byte, 16)
            )
        );


        // ---------------------------------
        // STEP 3: RSA DECRYPTION
        // ---------------------------------

        const recoveredAESKey = await decryptAESKeyWithRSA(
            encryptedAESKeyBytes.buffer,
            currentRSAKeyPair.privateKey
        );

        console.log("RSA Decryption Successful!");
        console.log("Original AES Key Recovered!");


        // ---------------------------------
        // STEP 4: AES DECRYPTION
        // ---------------------------------

        const decryptedMessage = await decryptAES(
            ciphertextBytes.buffer,
            recoveredAESKey,
            ivBytes
        );

        console.log("AES Decryption Successful!");


        // ---------------------------------
        // STEP 5: DISPLAY ORIGINAL MESSAGE
        // ---------------------------------

        document.getElementById("decrypted-output").value =
            decryptedMessage;

    } catch (error) {

        console.error("Hybrid Decryption Failed:", error);

        alert(
            "Decryption failed. The encrypted data may have been modified."
        );

    }

});


