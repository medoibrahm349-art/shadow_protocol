// ==================== ملف الخطوات التعليمية لكل خوارزمية ====================

function generateSteps(algorithm, text, key, decrypt, alphabet) {
    let stepsHTML = "";

    if (algorithm === "caesar") {
        const shift = Number(key) % 26;
        const firstChars = text.substring(0, 3).toUpperCase();
        stepsHTML += `<div class="step-line" style="color:var(--neon-blue); font-weight:bold;">Alphabet Shift:</div>`;
        stepsHTML += `<div class="step-line" style="font-family:monospace; overflow-x:auto;">Original: <span class="highlight-char">${alphabet}</span></div>`;
        stepsHTML += `<div class="step-line" style="font-family:monospace; overflow-x:auto;">Shifted:  <span class="highlight-char">${alphabet.slice(shift) + alphabet.slice(0, shift)}</span></div>`;
        stepsHTML += `<br><div class="step-line" style="color:var(--neon-blue); font-weight:bold;">Letter by Letter:</div>`;
        firstChars.split('').forEach(char => {
            if (/[A-Z]/.test(char)) {
                const charCode = char.charCodeAt(0) - 65;
                const newCode = decrypt ? (charCode - shift + 26) % 26 : (charCode + shift) % 26;
                const newChar = String.fromCharCode(newCode + 65);
                stepsHTML += `<div class="step-line">Char: <span class="highlight-char">${char}</span> (Pos: ${charCode}) ${decrypt ? '−' : '+'} Key: <span class="highlight-char">${shift}</span> ➔ New Pos: ${newCode} ➔ Char: <span class="highlight-char">${newChar}</span></div>`;
            }
        });
    } 
    else if (algorithm === "vigenere") {
        const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, "");
        const firstChars = text.substring(0, 3).toUpperCase();
        stepsHTML += `<div class="step-line">Vigenère uses a repeating keyword. Each letter shifts by the value of the key letter.</div>`;
        firstChars.split('').forEach((char, i) => {
            if (/[A-Z]/.test(char)) {
                const shift = cleanKey.charCodeAt(i % cleanKey.length) - 65;
                const charCode = char.charCodeAt(0) - 65;
                const newCode = decrypt ? (charCode - shift + 26) % 26 : (charCode + shift) % 26;
                const newChar = String.fromCharCode(newCode + 65);
                stepsHTML += `<div class="step-line">Char: <span class="highlight-char">${char}</span> + Key: <span class="highlight-char">${cleanKey[i % cleanKey.length]}</span> (Shift ${shift}) ➔ <span class="highlight-char">${newChar}</span></div>`;
            }
        });
    }
    else if (algorithm === "mono") {
        const cleanKey = key.toUpperCase();
        const firstChars = text.substring(0, 3).toUpperCase();
        stepsHTML += `<div class="step-line">Substitution replaces letters based on a custom 26-letter alphabet.</div>`;
        stepsHTML += `<div class="step-line" style="font-family:monospace;">Orig: <span class="highlight-char">${alphabet}</span></div>`;
        stepsHTML += `<div class="step-line" style="font-family:monospace;">Key : <span class="highlight-char">${cleanKey}</span></div><br>`;
        firstChars.split('').forEach(char => {
            if (/[A-Z]/.test(char)) {
                const newChar = decrypt ? alphabet[cleanKey.indexOf(char)] : cleanKey[alphabet.indexOf(char)];
                stepsHTML += `<div class="step-line">Replace <span class="highlight-char">${char}</span> with <span class="highlight-char">${newChar || '?'}</span></div>`;
            }
        });
    }
    else if (algorithm === "rail") {
        stepsHTML += `<div class="step-line">Rail Fence is a transposition cipher. It doesn't change letters, just their order.</div>`;
        stepsHTML += `<div class="step-line">1. Write the text in a zigzag down and up across <span class="highlight-char">${key}</span> rails.</div>`;
        stepsHTML += `<div class="step-line">2. Read the text row by row to get the ciphertext.</div>`;
    }
    else if (algorithm === "otp") {
        const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, "");
        const firstChars = text.substring(0, 3).toUpperCase();
        stepsHTML += `<div class="step-line">One-Time Pad is unbreakable if the key is random and used once. It uses modular addition.</div>`;
        firstChars.split('').forEach((char, i) => {
            if (/[A-Z]/.test(char) && cleanKey[i]) {
                const charVal = char.charCodeAt(0) - 65;
                const keyVal = cleanKey.charCodeAt(i) - 65;
                const newVal = decrypt ? (charVal - keyVal + 26) % 26 : (charVal + keyVal) % 26;
                const newChar = String.fromCharCode(newVal + 65);
                stepsHTML += `<div class="step-line">Char: <span class="highlight-char">${char}</span> (${charVal}) ${decrypt ? '−' : '+'} Key: <span class="highlight-char">${cleanKey[i]}</span> (${keyVal}) mod 26 ➔ <span class="highlight-char">${newChar}</span></div>`;
            }
        });
    }
    else if (algorithm === "hill") {
        stepsHTML += `<div class="step-line">Hill Cipher encrypts blocks of letters using Matrix Multiplication.</div>`;
        stepsHTML += `<div class="step-line">1. Convert letters to numbers (A=0, B=1).</div>`;
        stepsHTML += `<div class="step-line">2. Multiply the letter vector by the Key Matrix [<span class="highlight-char">${key}</span>].</div>`;
        stepsHTML += `<div class="step-line">3. Take the result Modulo 26 to get new letters.</div>`;
        stepsHTML += `<div class="step-line" style="color:#ff6868; font-size:14px;">(Calculations are done in blocks, so we show the general formula here).</div>`;
    }
    else if (algorithm === "playfair") {
        stepsHTML += `<div class="step-line">Playfair encrypts pairs of letters (digraphs) using a 5x5 grid.</div>`;
        stepsHTML += `<div class="step-line">1. Build a 5x5 grid starting with the keyword: <span class="highlight-char">${key.toUpperCase()}</span> (J merges with I).</div>`;
        stepsHTML += `<div class="step-line">2. Rules: Same Row (move right), Same Column (move down), Rectangle (swap columns).</div>`;
    }
    else if (algorithm === "jefferson") {
        stepsHTML += `<div class="step-line">Jefferson Disk uses a physical cylinder with rotating disks.</div>`;
        stepsHTML += `<div class="step-line">1. Align the disks using the shift key: <span class="highlight-char">${key}</span>.</div>`;
        stepsHTML += `<div class="step-line">2. For each letter, read the corresponding letter from the next disk in the sequence.</div>`;
    }
    else if (algorithm === "rsa") {
        const parts = key.split(" ").map(Number);
        if (parts.length === 3) {
            const n = parts[0] * parts[1];
            stepsHTML += `<div class="step-line">RSA relies on the mathematical difficulty of factoring large prime numbers.</div>`;
            stepsHTML += `<div class="step-line">1. Compute Modulus: <span class="highlight-char">n = p × q = ${n}</span>.</div>`;
            stepsHTML += `<div class="step-line">2. For each character (m), calculate: <span class="highlight-char">(m ^ ${parts[2]}) mod ${n}</span>.</div>`;
        }
    }
    else if (algorithm === "aes") {
        stepsHTML += `<div class="step-line">AES is the global standard. It operates on blocks of data.</div>`;
        stepsHTML += `<div class="step-line">1. Derive a 256-bit key from your password: <span class="highlight-char">${key}</span>.</div>`;
        stepsHTML += `<div class="step-line">2. Break message into 16-byte blocks.</div>`;
        stepsHTML += `<div class="step-line">3. Apply 14 rounds of SubBytes, ShiftRows, MixColumns, and AddRoundKey.</div>`;
        stepsHTML += `<div class="step-line">4. Result is encoded in Base64.</div>`;
    }
    else if (algorithm === "sha") {
        stepsHTML += `<div class="step-line">SHA-256 is a one-way cryptographic hash function.</div>`;
        stepsHTML += `<div class="step-line">1. Pads the message to a multiple of 512 bits.</div>`;
        stepsHTML += `<div class="step-line">2. Performs 64 rounds of bitwise operations (AND, XOR, Shifts).</div>`;
        stepsHTML += `<div class="step-line">3. Outputs a fixed 256-bit (64-character) hexadecimal hash. It cannot be reversed.</div>`;
    }

    return stepsHTML;
}