
 // =====================================
 // CRYPTX - AES-256 VISUALIZER
 // =====================================


// =====================================
// 1. AES SUBSTITUTION BOX (S-BOX)
// =====================================

const AES_SBOX = [

    0x63,0x7c,0x77,0x7b,0xf2,0x6b,0x6f,0xc5,0x30,0x01,0x67,0x2b,0xfe,0xd7,0xab,0x76,
    0xca,0x82,0xc9,0x7d,0xfa,0x59,0x47,0xf0,0xad,0xd4,0xa2,0xaf,0x9c,0xa4,0x72,0xc0,
    0xb7,0xfd,0x93,0x26,0x36,0x3f,0xf7,0xcc,0x34,0xa5,0xe5,0xf1,0x71,0xd8,0x31,0x15,
    0x04,0xc7,0x23,0xc3,0x18,0x96,0x05,0x9a,0x07,0x12,0x80,0xe2,0xeb,0x27,0xb2,0x75,
    0x09,0x83,0x2c,0x1a,0x1b,0x6e,0x5a,0xa0,0x52,0x3b,0xd6,0xb3,0x29,0xe3,0x2f,0x84,
    0x53,0xd1,0x00,0xed,0x20,0xfc,0xb1,0x5b,0x6a,0xcb,0xbe,0x39,0x4a,0x4c,0x58,0xcf,
    0xd0,0xef,0xaa,0xfb,0x43,0x4d,0x33,0x85,0x45,0xf9,0x02,0x7f,0x50,0x3c,0x9f,0xa8,
    0x51,0xa3,0x40,0x8f,0x92,0x9d,0x38,0xf5,0xbc,0xb6,0xda,0x21,0x10,0xff,0xf3,0xd2,
    0xcd,0x0c,0x13,0xec,0x5f,0x97,0x44,0x17,0xc4,0xa7,0x7e,0x3d,0x64,0x5d,0x19,0x73,
    0x60,0x81,0x4f,0xdc,0x22,0x2a,0x90,0x88,0x46,0xee,0xb8,0x14,0xde,0x5e,0x0b,0xdb,
    0xe0,0x32,0x3a,0x0a,0x49,0x06,0x24,0x5c,0xc2,0xd3,0xac,0x62,0x91,0x95,0xe4,0x79,
    0xe7,0xc8,0x37,0x6d,0x8d,0xd5,0x4e,0xa9,0x6c,0x56,0xf4,0xea,0x65,0x7a,0xae,0x08,
    0xba,0x78,0x25,0x2e,0x1c,0xa6,0xb4,0xc6,0xe8,0xdd,0x74,0x1f,0x4b,0xbd,0x8b,0x8a,
    0x70,0x3e,0xb5,0x66,0x48,0x03,0xf6,0x0e,0x61,0x35,0x57,0xb9,0x86,0xc1,0x1d,0x9e,
    0xe1,0xf8,0x98,0x11,0x69,0xd9,0x8e,0x94,0x9b,0x1e,0x87,0xe9,0xce,0x55,0x28,0xdf,
    0x8c,0xa1,0x89,0x0d,0xbf,0xe6,0x42,0x68,0x41,0x99,0x2d,0x0f,0xb0,0x54,0xbb,0x16

];


// =====================================
// 2. ORIGINAL AES STATE MATRIX
// =====================================

const originalAESState = [

    [0x00, 0x44, 0x88, 0xCC],
    [0x11, 0x55, 0x99, 0xDD],
    [0x22, 0x66, 0xAA, 0xEE],
    [0x33, 0x77, 0xBB, 0xFF]

];


// =====================================
// 3. AES-256 DEMONSTRATION KEY
// =====================================

// 32 bytes = 256 bits

const AES256_KEY = [

    0x00, 0x01, 0x02, 0x03,
    0x04, 0x05, 0x06, 0x07,
    0x08, 0x09, 0x0A, 0x0B,
    0x0C, 0x0D, 0x0E, 0x0F,

    0x10, 0x11, 0x12, 0x13,
    0x14, 0x15, 0x16, 0x17,
    0x18, 0x19, 0x1A, 0x1B,
    0x1C, 0x1D, 0x1E, 0x1F

];


// =====================================
// 4. SUBBYTES TRANSFORMATION
// =====================================

function applySubBytes(state) {

    const newState = [];

    for (let row = 0; row < 4; row++) {

        newState[row] = [];

        for (let col = 0; col < 4; col++) {

            const byte = state[row][col];

            newState[row][col] = AES_SBOX[byte];

        }

    }

    return newState;

}


// =====================================
// 5. SHIFTROWS TRANSFORMATION
// =====================================

function applyShiftRows(state) {

    const newState = [];

    for (let row = 0; row < 4; row++) {

        newState[row] = [];

        for (let col = 0; col < 4; col++) {

            const newCol = (col + row) % 4;

            newState[row][col] = state[row][newCol];

        }

    }

    return newState;

}


// =====================================
// 6. GF(2^8) MULTIPLICATION
// =====================================

function multiplyBy2(value) {

    value = value << 1;

    if (value & 0x100) {

        value = value ^ 0x11B;

    }

    return value & 0xFF;

}


function multiplyBy3(value) {

    return multiplyBy2(value) ^ value;

}


// =====================================
// 7. MIXCOLUMNS TRANSFORMATION
// =====================================

function applyMixColumns(state) {

    const newState = [

        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]

    ];

    for (let col = 0; col < 4; col++) {

        const a0 = state[0][col];
        const a1 = state[1][col];
        const a2 = state[2][col];
        const a3 = state[3][col];


        newState[0][col] =
            multiplyBy2(a0) ^
            multiplyBy3(a1) ^
            a2 ^
            a3;


        newState[1][col] =
            a0 ^
            multiplyBy2(a1) ^
            multiplyBy3(a2) ^
            a3;


        newState[2][col] =
            a0 ^
            a1 ^
            multiplyBy2(a2) ^
            multiplyBy3(a3);


        newState[3][col] =
            multiplyBy3(a0) ^
            a1 ^
            a2 ^
            multiplyBy2(a3);

    }

    return newState;

}


// =====================================
// 8. ADDROUNDKEY TRANSFORMATION
// =====================================

function applyAddRoundKey(state, roundKey) {

    const newState = [];

    for (let row = 0; row < 4; row++) {

        newState[row] = [];

        for (let col = 0; col < 4; col++) {

            newState[row][col] =
                state[row][col] ^ roundKey[row][col];

        }

    }

    return newState;

}


// =====================================
// 9. AES-256 KEY EXPANSION
// =====================================


// ROTWORD
// Rotates a four-byte word to the left.

function rotWord(word) {

    return [

        word[1],
        word[2],
        word[3],
        word[0]

    ];

}


// SUBWORD
// Replaces each byte using the AES S-box.

function subWord(word) {

    return word.map(byte => AES_SBOX[byte]);

}


// RCON
// Round constants used during key expansion.

const RCON = [

    0x00,
    0x01,
    0x02,
    0x04,
    0x08,
    0x10,
    0x20,
    0x40,
    0x80,
    0x1B,
    0x36

];


// XOR two four-byte words.

function xorWords(word1, word2) {

    return [

        word1[0] ^ word2[0],
        word1[1] ^ word2[1],
        word1[2] ^ word2[2],
        word1[3] ^ word2[3]

    ];

}


// Generate all 60 words for AES-256.

function generateAES256Words(key) {

    if (key.length !== 32) {

        throw new Error("AES-256 requires a 32-byte key.");

    }

    const words = [];

    // First 8 words come directly from the original key.

    for (let i = 0; i < 8; i++) {

        words[i] = [

            key[i * 4],
            key[i * 4 + 1],
            key[i * 4 + 2],
            key[i * 4 + 3]

        ];

    }


    // Generate the remaining 52 words.

    for (let i = 8; i < 60; i++) {

        let temp = [...words[i - 1]];


        if (i % 8 === 0) {

            temp = subWord(rotWord(temp));

            temp[0] ^= RCON[i / 8];

        }

        else if (i % 8 === 4) {

            temp = subWord(temp);

        }


        words[i] = xorWords(words[i - 8], temp);

    }

    return words;

}


// =====================================
// 10. GENERATE 15 ROUND KEYS
// =====================================

function generateAES256RoundKeys(key) {

    const words = generateAES256Words(key);

    const roundKeys = [];

    for (let round = 0; round < 15; round++) {

        const roundKey = [

            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]

        ];

        for (let col = 0; col < 4; col++) {

            const word = words[round * 4 + col];

            for (let row = 0; row < 4; row++) {

                roundKey[row][col] = word[row];

            }

        }

        roundKeys.push(roundKey);

    }

    return roundKeys;

}


// Generate all round keys.

const AES256_WORDS = generateAES256Words(AES256_KEY);

const AES256_ROUND_KEYS =
    generateAES256RoundKeys(AES256_KEY);


// =====================================
// 11. PRE-CALCULATE AES TRANSFORMATIONS
// =====================================

// Demonstration of one main AES round.
// The input here is a sample state.

const subBytesState =
    applySubBytes(originalAESState);

const shiftRowsState =
    applyShiftRows(subBytesState);

const mixColumnsState =
    applyMixColumns(shiftRowsState);


// Use the actual generated Round Key 1.

const addRoundKeyState =
    applyAddRoundKey(
        mixColumnsState,
        AES256_ROUND_KEYS[1]
    );


// =====================================
// 12. DISPLAY STATE MATRIX
// =====================================

function renderStateMatrix(state) {

    const matrix = document.getElementById("aes-state-matrix");

    matrix.innerHTML = "";

    for (let row = 0; row < 4; row++) {

        for (let col = 0; col < 4; col++) {

            const cell = document.createElement("div");

            cell.className = "state-cell";

            cell.textContent = state[row][col]
                .toString(16)
                .padStart(2, "0")
                .toUpperCase();

            matrix.appendChild(cell);

        }

    }

}


// =====================================
// 13. AES TRANSFORMATION INFORMATION
// =====================================

const aesSteps = [

    {

        title: "SubBytes",

        description:
            "SubBytes replaces every byte in the 4 × 4 AES state matrix using a predefined Substitution Box (S-box).",

        purpose:
            "Introduces non-linearity and helps protect AES against cryptographic attacks.",

        operation:
            "Each byte is independently replaced using the AES S-box."

    },

    {

        title: "ShiftRows",

        description:
            "ShiftRows cyclically shifts the bytes in each row of the AES state matrix to the left.",

        purpose:
            "Provides diffusion by moving bytes to different column positions.",

        operation:
            "Row 0: No shift. Row 1: Shift left by 1 byte. Row 2: Shift left by 2 bytes. Row 3: Shift left by 3 bytes."

    },

    {

        title: "MixColumns",

        description:
            "MixColumns transforms each column of the AES state using matrix multiplication over the finite field GF(2⁸).",

        purpose:
            "Combines the bytes within each column to provide diffusion.",

        operation:
            "Each column is multiplied by a fixed matrix using finite-field arithmetic."

    },

    {

        title: "AddRoundKey",

        description:
            "AddRoundKey combines the current AES state with a round key generated by the AES-256 key expansion process.",

        purpose:
            "Introduces the secret key into the encryption process.",

        operation:
            "Each state byte is XORed with its corresponding round-key byte."

    }

];


// =====================================
// 14. CURRENT TRANSFORMATION
// =====================================

let currentAESStep = 0;


// =====================================
// 15. DISPLAY TRANSFORMATION
// =====================================

function displayAESStep(index) {

    const step = aesSteps[index];

    document.getElementById("aes-step-number").textContent =
        "TRANSFORMATION " + String(index + 1).padStart(2, "0");

    document.getElementById("aes-step-title").textContent =
        step.title;

    document.getElementById("aes-step-description").textContent =
        step.description;

    document.getElementById("aes-step-purpose").textContent =
        step.purpose;


    // Display the corresponding matrix.

    if (index === 0) {

        renderStateMatrix(subBytesState);

    }

    else if (index === 1) {

        renderStateMatrix(shiftRowsState);

    }

    else if (index === 2) {

        renderStateMatrix(mixColumnsState);

    }

    else {

        renderStateMatrix(addRoundKeyState);

    }


    // Update active tab.

    document.querySelectorAll(".aes-step").forEach(

        (button, buttonIndex) => {

            button.classList.toggle(
                "active",
                buttonIndex === index
            );

        }

    );


    // Update progress.

    document.getElementById("aes-progress").textContent =
        (index + 1) + " / " + aesSteps.length;


    // Update navigation buttons.

    document.getElementById("aes-prev").disabled =
        index === 0;

    document.getElementById("aes-next").disabled =
        index === aesSteps.length - 1;

}


// =====================================
// 16. NEXT TRANSFORMATION
// =====================================

document.getElementById("aes-next").addEventListener(

    "click",

    function () {

        if (currentAESStep < aesSteps.length - 1) {

            currentAESStep++;

            displayAESStep(currentAESStep);

        }

    }

);


// =====================================
// 17. PREVIOUS TRANSFORMATION
// =====================================

document.getElementById("aes-prev").addEventListener(

    "click",

    function () {

        if (currentAESStep > 0) {

            currentAESStep--;

            displayAESStep(currentAESStep);

        }

    }

);


// =====================================
// 18. DIRECT TRANSFORMATION SELECTION
// =====================================

document.querySelectorAll(".aes-step").forEach(

    (button) => {

        button.addEventListener("click", function () {

            currentAESStep = Number(this.dataset.aesStep);

            displayAESStep(currentAESStep);

        });

    }

);


// =====================================
// 19. INITIAL DISPLAY
// =====================================

displayAESStep(0);


// =====================================
// 20. KEY EXPANSION TEST OUTPUT
// =====================================

console.log("AES-256 Key Expansion");

console.log("Original key bytes:", AES256_KEY.length);

console.log("Generated words:", AES256_WORDS.length);

console.log("Generated round keys:", AES256_ROUND_KEYS.length);

console.log("Round Key 0:", AES256_ROUND_KEYS[0]);

console.log("Round Key 1:", AES256_ROUND_KEYS[1]);

console.log("Round Key 14:", AES256_ROUND_KEYS[14]);

// =====================================
// DISPLAY AES-256 ROUND KEYS
// =====================================

function renderRoundKeys() {

    const container = document.getElementById("aes-round-keys");

    if (!container) return;

    container.innerHTML = "";

    AES256_ROUND_KEYS.forEach((roundKey, roundIndex) => {

        const card = document.createElement("div");
        card.className = "round-key-card";

        const heading = document.createElement("h3");
        heading.textContent = `Round Key ${roundIndex}`;

        const matrix = document.createElement("div");
        matrix.className = "round-key-matrix";

        for (let row = 0; row < 4; row++) {

            for (let col = 0; col < 4; col++) {

                const cell = document.createElement("span");

                cell.textContent = roundKey[row][col]
                    .toString(16)
                    .padStart(2, "0")
                    .toUpperCase();

                matrix.appendChild(cell);

            }

        }

        card.appendChild(heading);
        card.appendChild(matrix);

        container.appendChild(card);

    });

}

renderRoundKeys();

// =====================================
// W8 KEY GENERATION BREAKDOWN
// =====================================

function displayW8Breakdown() {

    const w7 = AES256_WORDS[7];

    const rotated = rotWord(w7);

    const substituted = subWord(rotated);

    const rconApplied = [...substituted];

    rconApplied[0] ^= RCON[1];

    const w0 = AES256_WORDS[0];

    const w8 = xorWords(w0, rconApplied);


    function displayBytes(elementId, bytes) {

        const container = document.getElementById(elementId);

        if (!container) return;

        container.innerHTML = "";

        bytes.forEach(byte => {

            const span = document.createElement("span");

            span.textContent = byte
                .toString(16)
                .padStart(2, "0")
                .toUpperCase();

            container.appendChild(span);

        });

    }


    displayBytes("w7-value", w7);

    displayBytes("rotword-value", rotated);

    displayBytes("subword-value", substituted);

    displayBytes("rcon-value", rconApplied);

    displayBytes("w0-value", w0);

    const result = document.getElementById("w8-result");

    if (result) {

        result.textContent = w8.map(byte =>
            byte.toString(16).padStart(2, "0").toUpperCase()
        ).join(" ");

    }

}

displayW8Breakdown();