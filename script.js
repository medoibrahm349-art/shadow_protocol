// ==================== كود التنقل بين الصفحات ====================
function showPage(pageId) {
    document.querySelectorAll('.page-section').forEach(page => page.classList.remove('active-page'));
    document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
    document.getElementById(pageId + '-page').classList.add('active-page');
    if(document.getElementById('nav-' + pageId)) {
        document.getElementById('nav-' + pageId).classList.add('active');
    }
}

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// ==================== دالة فتح وقفل الصندوق الصغير (Quick Info) ====================
function toggleDeepDive() {
    const box = document.getElementById("deep-dive-box");
    if (box.style.display === "none" || box.style.display === "") {
        box.style.display = "block";
    } else {
        box.style.display = "none";
    }
}

// ==================== صفحة الشرح التفصيلي الكبيرة (Full Deep Dive Page) ====================
function openDeepDive() {
    const algorithm = document.getElementById("algorithm").value;
    
    const data = {
        caesar: {
            title: "CAESAR CIPHER",
            history: "Used by Julius Caesar around 58 BC to protect military messages. It was used extensively by the Roman Empire.",
            strength: "Very Weak. Historically used before advanced cryptanalysis existed.",
            pros: "Extremely simple to understand and implement. Good for teaching basic cryptography.",
            cons: "Highly insecure. Only 25 possible keys. Easily broken by brute force or frequency analysis.",
            formula: "E(x) = (x + k) mod 26\nD(x) = (x - k) mod 26",
            symbols: "E: Encryption, D: Decryption, x: Letter's numeric value (A=0), k: Shift key, mod 26: Remainder after dividing by 26.",
            example: "Plaintext: HELLO\nKey: 3\n\nH (7) + 3 = 10 ➔ K\nE (4) + 3 = 7  ➔ H\nL (11)+ 3 = 14 ➔ O\nL (11)+ 3 = 14 ➔ O\nO (14)+ 3 = 17 ➔ R\n\nCiphertext: KHOOR",
            cryptanalysis: ["Brute Force (Only 25 keys to try).", "Frequency Analysis (Most common letter is usually 'E').", "Known Plaintext."]
        },
        vigenere: {
            title: "VIGENÈRE CIPHER",
            history: "Invented by Giovan Battista Bellaso in 1553. It was considered unbreakable for 300 years.",
            strength: "Historically Strong. Called 'le chiffre indéchiffrable'.",
            pros: "Much stronger than Caesar. Resists simple frequency analysis.",
            cons: "Vulnerable to Kasiski examination. Key must be truly random.",
            formula: "E(xi) = (xi + ki) mod 26",
            symbols: "xi: Plain text letter value, ki: Key letter value at position i.",
            example: "Text: ATTACK\nKey: LEMON\n\nA(0)+L(11) = L(11)\nT(19)+E(4) = X(23)\nT(19)+M(12)= F(5)\n...",
            cryptanalysis: ["Kasiski Examination (Finds key length).", "Friedman Test.", "Frequency Analysis."]
        },
        mono: {
            title: "MONOALPHABETIC CIPHER",
            history: "Evolved over centuries. Used in the Middle Ages and by secret societies.",
            strength: "Weak. It hides simple patterns but fails against advanced analysis.",
            pros: "Hides letter frequency patterns better than simple Caesar.",
            cons: "Still vulnerable to frequency analysis. Key space is huge but language patterns give it away.",
            formula: "E(x) = π(x)",
            symbols: "π: A permutation function mapping each letter to a unique other letter.",
            example: "Alphabet: ABCDEFGHIJKLMNOPQRSTUVWXYZ\nKey:      QWERTYUIOPASDFGHJKLZXCVBNM\n\nA ➔ Q\nB ➔ W\nC ➔ E\n...",
            cryptanalysis: ["Frequency Analysis (Matches letter frequency of the target language).", "Pattern Words (Looking for repeating words like 'THE')."]
        },
        rail: {
            title: "RAIL FENCE CIPHER",
            history: "A transposition cipher used in ancient Greece (Scytale).",
            strength: "Very Weak. Simple geometric rearrangement.",
            pros: "Simple to implement and understand. Good for demonstrating transposition.",
            cons: "Very weak. Easy to crack by trying different rail numbers (usually 2-10).",
            formula: "No math formula. It's a geometric pattern (Zigzag).",
            symbols: "Read row by row after writing in a zigzag.",
            example: "Text: HELLOWORLD\nRails: 3\n\nH . . . O . . . L .\n. E . L . W . R . D\n. . L . . . O . . .\n\nResult: HOLELWRDLO",
            cryptanalysis: ["Brute Force (Try all possible rail numbers).", "Anagramming (Reassembling the zigzag pattern)."]
        },
        otp: {
            title: "ONE-TIME PAD (VERNAM)",
            history: "Invented by Gilbert Vernam in 1917. Proven unbreakable by Claude Shannon in 1949.",
            strength: "Perfectly Secure. Unbreakable IF used correctly.",
            pros: "Mathematically unbreakable (perfect secrecy).",
            cons: "Highly impractical. Key must be as long as message, truly random, and used only once.",
            formula: "C = P ⊕ K",
            symbols: "C: Ciphertext, P: Plaintext, K: Key, ⊕: XOR operation.",
            example: "Text (P): 0 1 0 1 (binary)\nKey (K):  1 1 0 0\nXOR (C):  1 0 0 1",
            cryptanalysis: ["None. If used perfectly, it cannot be broken.", "If key is reused, it's vulnerable to 'Two-Time Pad' attacks."]
        },
        hill: {
            title: "HILL CIPHER",
            history: "Invented by Lester S. Hill in 1929. First cipher using linear algebra.",
            strength: "Moderate. Strong against frequency analysis, but vulnerable to known-plaintext.",
            pros: "Encrypts blocks of letters, hiding individual letter frequencies.",
            cons: "Vulnerable to known-plaintext attacks. Needs matrix inverse, limiting keys.",
            formula: "C = K × P mod 26\nP = K⁻¹ × C mod 26",
            symbols: "C: Cipher vector, P: Plain vector, K: Key Matrix, K⁻¹: Inverse Key Matrix.",
            example: "Text: HI (7, 8)\nMatrix: [3 3; 2 5]\n\nC1 = 3(7) + 3(8) = 21 + 24 = 45 mod 26 = 19 (T)\nC2 = 2(7) + 5(8) = 14 + 40 = 54 mod 26 = 2 (C)\nResult: TC",
            cryptanalysis: ["Known Plaintext (Using linear algebra to find the key matrix).", "Brute Force (If matrix size is small)."]
        },
        playfair: {
            title: "PLAYFAIR CIPHER",
            history: "Invented by Charles Wheatstone in 1854, promoted by Lord Playfair. Used in WWI.",
            strength: "Moderate. Strong manually, but weak by modern computers.",
            pros: "Encrypts digraphs (two letters), making frequency analysis harder.",
            cons: "Vulnerable to modern cryptanalysis. Not secure for today's standards.",
            formula: "Depends on 5x5 grid rules (Row, Column, Rectangle).",
            symbols: "Uses digraphs (pairs). J is combined with I.",
            example: "Key: MONARCHY (Builds 5x5 Grid)\nText: HE LL OX\n\nH and E are in a rectangle: swap columns ➔ E, H\n...",
            cryptanalysis: ["Digraph Frequency Analysis.", "Known Plaintext."]
        },
        rsa: {
            title: "RSA CIPHER",
            history: "Invented in 1977 by Rivest, Shamir, and Adleman. Revolutionized public-key cryptography.",
            strength: "Very Strong. Relies on the difficulty of factoring large primes.",
            pros: "Solves the key distribution problem. Extremely secure with large primes.",
            cons: "Very slow compared to symmetric ciphers. Requires large key sizes.",
            formula: "C = M^e mod n\nM = C^d mod n",
            symbols: "M: Message, C: Cipher, (e, n): Public Key, (d, n): Private Key.",
            example: "p=3, q=11, n=33, e=7, d=3\nMessage: M=2\n\nC = 2^7 mod 33 = 128 mod 33 = 29\nDecrypt: M = 29^3 mod 33 = 24389 mod 33 = 2",
            cryptanalysis: ["Integer Factorization (Finding p and q).", "Side-Channel Attacks (Timing attacks).", "Brute Force (Impossible for 2048-bit keys)."]
        },
        aes: {
            title: "AES CIPHER (ADVANCED ENCRYPTION STANDARD)",
            history: "Established by NIST in 2001 to replace DES. Global standard for symmetric encryption.",
            strength: "Military Grade. Current global standard.",
            pros: "Extremely fast, highly secure. Used everywhere (Wi-Fi, HTTPS, WhatsApp).",
            cons: "Requires secure key exchange. If key compromised, all data lost.",
            formula: "State = (SubBytes → ShiftRows → MixColumns → AddRoundKey) × 14",
            symbols: "State: 4x4 matrix of bytes. Rounds: 10, 12, or 14.",
            example: "Due to complexity, AES operates on 128-bit blocks. A manual step-by-step example requires Galois Field arithmetic on 16 bytes at a time.",
            cryptanalysis: ["Brute Force (Impossible with 256-bit keys).", "Side-Channel Attacks.", "Related-Key Attacks (Theoretical)."]
        },
        jefferson: {
            title: "JEFFERSON DISK",
            history: "Invented by Thomas Jefferson in the 1790s. A mechanical cipher device.",
            strength: "Historically Strong. Provides a massive number of combinations (26^36).",
            pros: "Hard to crack manually. Mechanical nature avoids digital interception.",
            cons: "Obsolete in the digital age. Difficult to distribute physical disks securely.",
            formula: "Manual Mechanical Rotation.",
            symbols: "Uses multiple rotating disks with alphabets on them.",
            example: "Disk 1: ABCDE...\nDisk 2: BCDEF...\nIf aligned to 'HELLO', read from another row.",
            cryptanalysis: ["Brute Force (Impractical manually).", "Known Plaintext (If the disk alignment is found)."]
        },
        sha: {
            title: "SHA-256 HASH",
            history: "Published by NSA in 2001. Part of the SHA-2 family.",
            strength: "Cryptographic Standard. One-way, collision-resistant.",
            pros: "Cannot be reversed. Used for password storage, digital signatures, and Bitcoin.",
            cons: "Not for encrypting data (you can't get the original message back).",
            formula: "H = Hash(Message) -> 256-bit",
            symbols: "Compression function of bitwise operations (AND, XOR, ROTR).",
            example: "Message: HELLO\nHash: 185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969",
            cryptanalysis: ["Collision Attacks (Finding two inputs with same hash).", "Brute Force (Impossible)."]
        }
    };

    const algoData = data[algorithm];

    if (algoData) {
        document.getElementById("dd-page-title").innerHTML = `${algoData.title} <span>DEEP DIVE</span>`;
        document.getElementById("dd-history-text").textContent = algoData.history;
        document.getElementById("dd-strength-text").textContent = algoData.strength;
        document.getElementById("dd-pros-text").textContent = algoData.pros;
        document.getElementById("dd-cons-text").textContent = algoData.cons;
        document.getElementById("dd-formula-text").textContent = algoData.formula;
        document.getElementById("dd-symbols-text").textContent = algoData.symbols;
        document.getElementById("dd-example-text").textContent = algoData.example;

        const ul = document.getElementById("dd-cryptanalysis-text");
        ul.innerHTML = "";
        algoData.cryptanalysis.forEach(item => {
            ul.innerHTML += `<li>${item}</li>`;
        });

        showPage('deep-dive');
    } else {
        alert("Deep Dive information for this algorithm is coming soon!");
    }
}


// ==================== إعدادات المفاتيح (Quick Info) ====================
function getKeySettings() {
    const algorithm = document.getElementById("algorithm").value;
    const keyLabel = document.getElementById("key-label");
    const keyInput = document.getElementById("key");
    const opSelect = document.getElementById("operation");

    const infoHistory = document.getElementById("info-history");
    const infoPros = document.getElementById("info-pros");
    const infoCons = document.getElementById("info-cons");

    // بيانات الصندوق الصغير
    const ddTitle = document.getElementById("dd-title");
    const ddStrength = document.getElementById("dd-strength");
    const ddFormula = document.getElementById("dd-formula");
    const ddSymbols = document.getElementById("dd-symbols");

    const quickInfoData = {
        caesar: {
            name: "Caesar Cipher", strength: "Very Weak (Broken by brute force).",
            formula: "E(x) = (x + k) mod 26", symbols: "E = Encryption, x = Letter value, k = Shift key."
        },
        vigenere: {
            name: "Vigenère Cipher", strength: "Historically Strong (Now broken by Kasiski).",
            formula: "E(xi) = (xi + ki) mod 26", symbols: "xi = Plain letter value, ki = Key letter value."
        },
        mono: {
            name: "Monoalphabetic Cipher", strength: "Weak (Vulnerable to frequency analysis).",
            formula: "E(x) = π(x)", symbols: "π = A permutation function."
        },
        rail: {
            name: "Rail Fence Cipher", strength: "Very Weak.",
            formula: "Geometric pattern (Zigzag).", symbols: "Read row by row."
        },
        otp: {
            name: "One-Time Pad", strength: "Perfectly Secure (Unbreakable).",
            formula: "C = P ⊕ K", symbols: "C = Cipher, P = Plain, K = Key, ⊕ = XOR."
        },
        hill: {
            name: "Hill Cipher", strength: "Moderate (Vulnerable to known-plaintext).",
            formula: "C = K × P mod 26", symbols: "C = Cipher vector, K = Key Matrix, P = Plain vector."
        },
        playfair: {
            name: "Playfair Cipher", strength: "Moderate.",
            formula: "5x5 grid rules.", symbols: "Uses digraphs (pairs)."
        },
        rsa: {
            name: "RSA Cipher", strength: "Very Strong (Large primes).",
            formula: "C = M^e mod n", symbols: "M = Message, (e, n) = Public Key."
        },
        aes: {
            name: "AES Cipher", strength: "Military Grade (Global standard).",
            formula: "SubBytes → ShiftRows → MixColumns → AddRoundKey", symbols: "Operates on 4x4 matrix of bytes."
        },
        jefferson: {
            name: "Jefferson Disk", strength: "Historically Strong.",
            formula: "Manual Mechanical Rotation.", symbols: "Uses rotating disks."
        },
        sha: {
            name: "SHA-256 Hash", strength: "Cryptographic Standard (One-way).",
            formula: "H = Hash(Message)", symbols: "Bitwise operations (AND, XOR, ROTR)."
        }
    };

    const algoInfo = {
        caesar: {
            history: "Used by Julius Caesar around 58 BC to protect military messages.",
            pros: "Very easy to understand and implement.",
            cons: "Extremely insecure. Only 25 possible keys."
        },
        vigenere: {
            history: "Invented by Giovan Battista Bellaso in 1553.",
            pros: "Much stronger than Caesar. Resists simple frequency analysis.",
            cons: "Vulnerable to Kasiski examination."
        },
        mono: {
            history: "Evolved over centuries, used widely in the Middle Ages.",
            pros: "Hides letter frequency patterns better than Caesar.",
            cons: "Still vulnerable to frequency analysis."
        },
        rail: {
            history: "A transposition cipher used in ancient Greece (Scytale).",
            pros: "Simple to implement and understand.",
            cons: "Very weak. Easy to crack."
        },
        otp: {
            history: "Invented by Gilbert Vernam in 1917.",
            pros: "Mathematically unbreakable.",
            cons: "Highly impractical. Key distribution is a problem."
        },
        hill: {
            history: "Invented by Lester S. Hill in 1929.",
            pros: "Strong against simple frequency analysis.",
            cons: "Vulnerable to known-plaintext attacks."
        },
        playfair: {
            history: "Invented by Charles Wheatstone in 1854.",
            pros: "Encrypts digraphs, making frequency analysis harder.",
            cons: "Still vulnerable to modern cryptanalysis."
        },
        rsa: {
            history: "Invented in 1977 by Rivest, Shamir, and Adleman.",
            pros: "Solves the key distribution problem. Extremely secure.",
            cons: "Very slow compared to symmetric ciphers."
        },
        aes: {
            history: "Established by NIST in 2001 as a replacement for DES.",
            pros: "Extremely fast, highly secure, and efficient.",
            cons: "Requires secure key exchange."
        },
        jefferson: {
            history: "Invented by Thomas Jefferson in the 1790s.",
            pros: "Provides a massive number of combinations.",
            cons: "Obsolete in the digital age."
        },
        sha: {
            history: "SHA-256 is part of the SHA-2 family, published by NSA in 2001.",
            pros: "One-way function (cannot be reversed).",
            cons: "Not for encrypting data (you can't get the original message back)."
        }
    };

    if (quickInfoData[algorithm]) {
        ddTitle.textContent = quickInfoData[algorithm].name + " - QUICK INFO";
        ddStrength.textContent = quickInfoData[algorithm].strength;
        ddFormula.innerHTML = quickInfoData[algorithm].formula;
        ddSymbols.textContent = quickInfoData[algorithm].symbols;
    }

    if (algoInfo[algorithm]) {
        infoHistory.textContent = algoInfo[algorithm].history;
        infoPros.textContent = algoInfo[algorithm].pros;
        infoCons.textContent = algoInfo[algorithm].cons;
    }

    // ==== إعدادات المفاتيح ====
    if (algorithm === "sha") {
        opSelect.value = "encrypt";
        opSelect.disabled = true;
        keyLabel.textContent = "No Key Required";
        keyInput.disabled = true;
        keyInput.value = "";
    } else {
        opSelect.disabled = false;
        keyInput.disabled = false;
        if (algorithm === "caesar") {
            keyLabel.textContent = "Enter Shift Number";
            keyInput.placeholder = "Example: 3";
        } else if (algorithm === "vigenere" || algorithm === "otp") {
            keyLabel.textContent = "Enter Keyword (Same length for OTP)";
            keyInput.placeholder = "Example: SECRET";
        } else if (algorithm === "mono") {
            keyLabel.textContent = "Enter 26-Letter Substitution Alphabet";
            keyInput.placeholder = "Example: QWERTYUIOPASDFGHJKLZXCVBNM";
        } else if (algorithm === "rail") {
            keyLabel.textContent = "Enter Number of Rails";
            keyInput.placeholder = "Example: 3";
        } else if (algorithm === "hill") {
            keyLabel.textContent = "Enter 2x2 Matrix (4 numbers)";
            keyInput.placeholder = "Example: 3 3 2 5";
        } else if (algorithm === "playfair") {
            keyLabel.textContent = "Enter Keyword (No J)";
            keyInput.placeholder = "Example: MONARCHY";
        } else if (algorithm === "rsa") {
            keyLabel.textContent = "Enter (p, q, e) or (p, q, d)";
            keyInput.placeholder = "Example: 61 53 17";
        } else if (algorithm === "aes") {
            keyLabel.textContent = "Enter Secret Key (Password)";
            keyInput.placeholder = "Example: MySecret123";
        } else if (algorithm === "jefferson") {
            keyLabel.textContent = "Enter Shift Number (1-25)";
            keyInput.placeholder = "Example: 5";
        }
    }
   
    updateButtonText();
}

function updateButtonText() {
    const algorithm = document.getElementById("algorithm").value;
    const operation = document.getElementById("operation").value;
    const btn = document.getElementById("action-btn");
    if (!btn) return;
    
    if (algorithm === "sha") {
        btn.textContent = "GENERATE HASH";
    } else {
        btn.textContent = operation === "encrypt" ? "RUN ENCRYPTION" : "RUN DECRYPTION";
    }
}

// ==================== تغيير الوضع (Dark/Light Mode) ====================
function toggleTheme() {
    const body = document.body;
    const icon = document.querySelector("#theme-toggle i");
    
    body.classList.toggle("light-mode");
    
    if (body.classList.contains("light-mode")) {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
        localStorage.setItem("theme", "light"); 
    } else {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
        localStorage.setItem("theme", "dark");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("algorithm").addEventListener("change", getKeySettings);
    document.getElementById("operation").addEventListener("change", updateButtonText);
    getKeySettings(); // تشغيل إعدادات الخوارزمية الافتراضية

    // تحميل الوضع المحفوظ
    const savedTheme = localStorage.getItem("theme");
    const icon = document.querySelector("#theme-toggle i");
    
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        if(icon) {
            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");
        }
    }
});

// ==================== دوال مساعدة للتحقق (Validation Helpers) ====================
function isPrime(num) {
    if (num < 2) return false;
    if (num === 2 || num === 3) return true;
    if (num % 2 === 0) return false;
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

function gcd(a, b) {
    while (b) { [a, b] = [b, a % b]; }
    return a;
}

function modInverse(e, phi) {
    for (let d = 1; d < phi; d++) {
        if ((e * d) % phi === 1) return d;
    }
    return -1;
}

// ==================== الخوارزميات الأساسية ====================
function caesar(text, shift, decrypt) {
    shift = Number(shift);
    if (isNaN(shift) || !Number.isInteger(shift)) 
        throw new Error("❌ Shift must be a valid whole number.");
    shift = ((shift % 26) + 26) % 26;
    if (decrypt) shift = (26 - shift) % 26;
    return text.replace(/[a-z]/gi, char => {
        const base = char === char.toUpperCase() ? 65 : 97;
        return String.fromCharCode((char.charCodeAt(0) - base + shift) % 26 + base);
    });
}

function vigenere(text, key, decrypt) {
    key = key.toUpperCase().replace(/[^A-Z]/g, "");
    if (!key) throw new Error("❌ Enter a valid keyword (letters only).");
    let index = 0;
    return text.replace(/[a-z]/gi, char => {
        const base = char === char.toUpperCase() ? 65 : 97;
        const shift = key.charCodeAt(index % key.length) - 65;
        index++;
        const value = char.charCodeAt(0) - base;
        const result = decrypt ? (value - shift + 26) % 26 : (value + shift) % 26;
        return String.fromCharCode(result + base);
    });
}

function monoalphabetic(text, key, decrypt) {
    key = key.toUpperCase();
    if (!/^[A-Z]{26}$/.test(key) || new Set(key).size !== 26) {
        throw new Error("❌ Key must contain all 26 letters exactly once.");
    }
    const source = decrypt ? key : alphabet;
    const target = decrypt ? alphabet : key;
    return text.replace(/[a-z]/gi, char => {
        const upper = char.toUpperCase();
        const result = target[source.indexOf(upper)];
        return char === upper ? result : result.toLowerCase();
    });
}

function railFence(text, rails, decrypt) {
    rails = Number(rails);
    if (!Number.isInteger(rails) || rails < 2 || rails > 20) {
        throw new Error("❌ Rails must be a whole number between 2 and 20.");
    }
    if (rails >= text.length) return text;
    if (!decrypt) {
        const rows = Array.from({length: rails}, () => []);
        let row = 0, direction = 1;
        for (const char of text) {
            rows[row].push(char);
            if (row === 0) direction = 1;
            if (row === rails - 1) direction = -1;
            row += direction;
        }
        return rows.flat().join("");
    }
    const pattern = [];
    let row = 0, direction = 1;
    for (let i = 0; i < text.length; i++) {
        pattern.push(row);
        if (row === 0) direction = 1;
        if (row === rails - 1) direction = -1;
        row += direction;
    }
    const counts = Array(rails).fill(0);
    pattern.forEach(r => counts[r]++);
    const rows = [];
    let position = 0;
    for (let r = 0; r < rails; r++) {
        rows.push(text.slice(position, position + counts[r]).split(""));
        position += counts[r];
    }
    const indexes = Array(rails).fill(0);
    return pattern.map(r => rows[r][indexes[r]++]).join("");
}

// ==================== الخوارزميات الحديثة ====================
function oneTimePad(text, key, decrypt) {
    key = key.toUpperCase().replace(/[^A-Z]/g, "");
    const lettersCount = text.replace(/[^a-z]/gi, "").length;
    if (key.length < lettersCount) 
        throw new Error("❌ Key must be at least as long as the letters in the message.");
    let result = "";
    let keyIndex = 0;
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        if (/[a-z]/i.test(char)) {
            const isUpper = char === char.toUpperCase();
            const charCode = char.toUpperCase().charCodeAt(0) - 65;
            const keyCode = key.charCodeAt(keyIndex % key.length) - 65;
            let newCode = decrypt ? (charCode - keyCode + 26) % 26 : (charCode + keyCode) % 26;
            let newChar = String.fromCharCode(newCode + 65);
            result += isUpper ? newChar : newChar.toLowerCase();
            keyIndex++;
        } else {
            result += char;
        }
    }
    return result;
}

function hillCipher(text, keyStr, decrypt) {
    let key = keyStr.trim().split(/\s+/).map(Number);
    if (key.length !== 4 || key.some(isNaN)) throw new Error("❌ Key must be exactly 4 numbers (e.g. 3 3 2 5).");
    
    text = text.toUpperCase().replace(/[^A-Z]/g, "");
    if (text.length === 0) throw new Error("❌ Message has no letters to encrypt.");
    if (text.length % 2 !== 0) text += "X";

    let matrix = [[key[0], key[1]], [key[2], key[3]]];
    
    // التحقق من قابلية العكس دايماً
    let det = (matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0]) % 26;
    if (det < 0) det += 26;
    
    let detInv = -1;
    for (let i = 1; i < 26; i++) {
        if ((det * i) % 26 === 1) { detInv = i; break; }
    }
    if (detInv === -1) 
        throw new Error(`❌ Key matrix is NOT invertible (det = ${det}, gcd(det, 26) ≠ 1). Choose another matrix.`);
    
    if (decrypt) {
        matrix = [
            [(matrix[1][1] * detInv) % 26, (-matrix[0][1] * detInv + 260) % 26],
            [(-matrix[1][0] * detInv + 260) % 26, (matrix[0][0] * detInv) % 26]
        ];
    }

    let result = "";
    for (let i = 0; i < text.length; i += 2) {
        let p1 = text.charCodeAt(i) - 65;
        let p2 = text.charCodeAt(i+1) - 65;
        let c1 = (matrix[0][0] * p1 + matrix[0][1] * p2) % 26;
        let c2 = (matrix[1][0] * p1 + matrix[1][1] * p2) % 26;
        result += String.fromCharCode(((c1 + 26) % 26) + 65) + String.fromCharCode(((c2 + 26) % 26) + 65);
    }
    return result;
}

function playfairCipher(text, keyStr, decrypt) {
    let key = keyStr.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");
    if (!key) throw new Error("❌ Enter a valid keyword (letters only).");
    
    let uniqueKey = "";
    for (let char of key) {
        if (!uniqueKey.includes(char)) uniqueKey += char;
    }
    const alphabetPF = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
    for (let char of alphabetPF) {
        if (!uniqueKey.includes(char)) uniqueKey += char;
    }
    
    let matrix = [];
    for (let i = 0; i < 5; i++) {
        matrix.push(uniqueKey.slice(i * 5, i * 5 + 5).split(""));
    }
    
    function findChar(char) {
        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 5; c++) {
                if (matrix[r][c] === char) return { r, c };
            }
        }
        return null;
    }

    if (decrypt) {
        text = text.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");
        if (text.length % 2 !== 0) 
            throw new Error("❌ Encrypted text length must be even.");
        let result = "";
        for (let i = 0; i < text.length; i += 2) {
            let char1 = text[i], char2 = text[i + 1];
            let pos1 = findChar(char1), pos2 = findChar(char2);
            if (!pos1 || !pos2) 
                throw new Error(`❌ Character '${!pos1 ? char1 : char2}' not found in Playfair grid. Wrong key or corrupted ciphertext.`);
            if (pos1.r === pos2.r) {
                result += matrix[pos1.r][(pos1.c - 1 + 5) % 5] + matrix[pos2.r][(pos2.c - 1 + 5) % 5];
            } else if (pos1.c === pos2.c) {
                result += matrix[(pos1.r - 1 + 5) % 5][pos1.c] + matrix[(pos2.r - 1 + 5) % 5][pos2.c];
            } else {
                result += matrix[pos1.r][pos2.c] + matrix[pos2.r][pos1.c];
            }
        }
        return result;
    } else {
        text = text.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");
        let pairs = [];
        for (let i = 0; i < text.length; i++) {
            let char1 = text[i];
            let char2 = text[i + 1];
            if (char1 === char2) {
                pairs.push(char1 + "X");
            } else {
                pairs.push(char1 + char2);
                i++;
            }
        }
        if (pairs.length > 0 && pairs[pairs.length - 1].length === 1) {
            pairs[pairs.length - 1] += "X";
        }

        let result = "";
        for (let pair of pairs) {
            let pos1 = findChar(pair[0]);
            let pos2 = findChar(pair[1] ? pair[1] : "X");
            if (pos1.r === pos2.r) {
                result += matrix[pos1.r][(pos1.c + 1) % 5] + matrix[pos2.r][(pos2.c + 1) % 5];
            } else if (pos1.c === pos2.c) {
                result += matrix[(pos1.r + 1) % 5][pos1.c] + matrix[(pos2.r + 1) % 5][pos2.c];
            } else {
                result += matrix[pos1.r][pos2.c] + matrix[pos2.r][pos1.c];
            }
        }
        return result;
    }
}
function rsaCipher(text, keyStr, decrypt) {
    let parts = keyStr.trim().split(/\s+/).map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) 
        throw new Error("❌ Key must be 3 numbers (p, q, e).");
    
    let [p, q, e] = parts;

    // التحقق من إن p و q أعداد أولية
    if (!isPrime(p)) throw new Error(`❌ p = ${p} is NOT a prime number.`);
    if (!isPrime(q)) throw new Error(`❌ q = ${q} is NOT a prime number.`);
    if (p === q) throw new Error("❌ p and q must be different primes.");
    
    let n = p * q;
    let phi = (p - 1) * (q - 1);

    // التحقق من صحة e
    if (e <= 1 || e >= phi) 
        throw new Error(`❌ e must be between 2 and ${phi - 1}.`);
    if (gcd(e, phi) !== 1) 
        throw new Error(`❌ e = ${e} is not coprime with φ(n) = ${phi}. Choose another e.`);

    // حساب المفتاح الخاص d أوتوماتيك
    let d = modInverse(e, phi);
    if (d === -1) 
        throw new Error(`❌ Could not compute private key d for e = ${e}.`);

    function modPow(base, exp, mod) {
        let res = 1;
        base = base % mod;
        while (exp > 0) {
            if (exp % 2 === 1) res = (res * base) % mod;
            exp = Math.floor(exp / 2);
            base = (base * base) % mod;
        }
        return res;
    }

    if (decrypt) {
        let result = "";
        let encryptedNums = text.trim().split(/\s+/).map(Number);
        for (let c of encryptedNums) {
            if (isNaN(c)) throw new Error("❌ Encrypted text must be numbers separated by spaces.");
            if (c >= n) throw new Error(`❌ Cipher value ${c} is ≥ n (${n}). Wrong key.`);
            // هنا بنستخدم d اللي حسبناه فوق
            result += String.fromCharCode(modPow(c, d, n));
        }
        return result;
    } else {
        let result = [];
        for (let i = 0; i < text.length; i++) {
            let m = text.charCodeAt(i);
            if (m >= n) throw new Error(`❌ Character '${text[i]}' (code ${m}) is too large for n=${n}. Use larger primes.`);
            // هنا بنستخدم e
            result.push(modPow(m, e, n));
        }
        return result.join(" ");
    }
}
else {
        // في فك التشفير: key = d
        const e = modInverse(key, phi);
        if (e === -1) 
            throw new Error(`❌ d = ${key} is not a valid private exponent for φ(n) = ${phi}.`);
        if ((key * e) % phi !== 1) 
            throw new Error(`❌ Invalid private key d for this p, q.`);
    }

    function modPow(base, exp, mod) {
        let res = 1;
        base = base % mod;
        while (exp > 0) {
            if (exp % 2 === 1) res = (res * base) % mod;
            exp = Math.floor(exp / 2);
            base = (base * base) % mod;
        }
        return res;
    }

    if (decrypt) {
        let result = "";
        let encryptedNums = text.trim().split(/\s+/).map(Number);
        for (let c of encryptedNums) {
            if (isNaN(c)) throw new Error("❌ Encrypted text must be numbers separated by spaces.");
            if (c >= n) throw new Error(`❌ Cipher value ${c} is ≥ n (${n}). Wrong key.`);
            result += String.fromCharCode(modPow(c, key, n));
        }
        return result;
    } else {
        let result = [];
        for (let i = 0; i < text.length; i++) {
            let m = text.charCodeAt(i);
            if (m >= n) throw new Error(`❌ Character '${text[i]}' (code ${m}) is too large for n=${n}. Use larger primes.`);
            result.push(modPow(m, key, n));
        }
        return result.join(" ");
    }
}

function aesCipher(text, password, decrypt) {
    if (!password) throw new Error("❌ Password is required for AES.");
    if (decrypt) {
        try {
            let bytes = CryptoJS.AES.decrypt(text, password);
            let originalText = bytes.toString(CryptoJS.enc.Utf8);
            if (!originalText) 
                throw new Error("❌ Decryption failed. Wrong password or corrupted text.");
            return originalText;
        } catch (e) {
            throw new Error("❌ Decryption failed. Wrong password or corrupted ciphertext.");
        }
    } else {
        return CryptoJS.AES.encrypt(text, password).toString();
    }
}

function jeffersonDisk(text, shift, decrypt) {
    shift = Number(shift);
    if (isNaN(shift) || !Number.isInteger(shift)) 
        throw new Error("❌ Shift must be a valid whole number.");
    if (shift < 0 || shift > 25) 
        throw new Error("❌ Shift must be between 0 and 25.");
    
    const disks = [
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "BCDEFGHIJKLMNOPQRSTUVWXYZA",
        "CDEFGHIJKLMNOPQRSTUVWXYZAB", "DEFGHIJKLMNOPQRSTUVWXYZABC",
        "EFGHIJKLMNOPQRSTUVWXYZABCD", "FGHIJKLMNOPQRSTUVWXYZABCDE",
        "GHIJKLMNOPQRSTUVWXYZABCDEF", "HIJKLMNOPQRSTUVWXYZABCDEFG",
        "IJKLMNOPQRSTUVWXYZABCDEFGH", "JKLMNOPQRSTUVWXYZABCDEFGHI"
    ];
    let result = "";
    let diskIndex = 0;
    text = text.toUpperCase();
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        if (/[A-Z]/.test(char)) {
            let currentDisk = disks[diskIndex % disks.length];
            let rotatedDisk = currentDisk.slice(shift) + currentDisk.slice(0, shift);
            if (decrypt) {
                let idx = rotatedDisk.indexOf(char);
                result += alphabet[idx];
            } else {
                let idx = alphabet.indexOf(char);
                result += rotatedDisk[idx];
            }
            diskIndex++;
        } else {
            result += char;
        }
    }
    return result;
}

function shaHash(text) {
    if (!text || !text.trim()) throw new Error("❌ Please enter a message to hash.");
    return CryptoJS.SHA256(text).toString();
}

// ==================== معالجة الرسائل (مع الخطوات التعليمية) ====================
function processMessage() {
    const text = document.getElementById("message").value;
    const key = document.getElementById("key").value.trim();
    const algorithm = document.getElementById("algorithm").value;
    const operation = document.getElementById("operation").value;
    const result = document.getElementById("result");
    const status = document.getElementById("status");
    
    const stepsBox = document.getElementById("steps-box");
    const stepsContent = document.getElementById("steps-content");

    if (!text.trim()) {
        status.textContent = "❌ Please enter a message first.";
        status.style.color = "#ff6868";
        status.style.fontWeight = "bold";
        if (stepsBox) stepsBox.style.display = "none";
        return;
    }

    // التحقق من إن المفتاح مش فاضي (ما عدا SHA)
    if (algorithm !== "sha" && !key && algorithm !== "aes" === false) {
        // تم التحقق داخل الدوال، لكن نتأكد قبل التنفيذ
    }

    try {
        let output;
        const decrypt = operation === "decrypt";

        if (algorithm === "caesar") {
            if (!/^\d+$/.test(key)) throw new Error("❌ Enter a valid shift number (positive integer).");
            output = caesar(text, Number(key), decrypt);
        } else if (algorithm === "vigenere") {
            output = vigenere(text, key, decrypt);
        } else if (algorithm === "mono") {
            output = monoalphabetic(text, key, decrypt);
        } else if (algorithm === "rail") {
            output = railFence(text, key, decrypt);
        } else if (algorithm === "otp") {
            output = oneTimePad(text, key, decrypt);
        } else if (algorithm === "hill") {
            output = hillCipher(text, key, decrypt);
        } else if (algorithm === "playfair") {
            output = playfairCipher(text, key, decrypt);
        } else if (algorithm === "rsa") {
            output = rsaCipher(text, key, decrypt);
        } else if (algorithm === "aes") {
            output = aesCipher(text, key, decrypt);
        } else if (algorithm === "jefferson") {
            output = jeffersonDisk(text, key, decrypt);
        } else if (algorithm === "sha") {
            output = shaHash(text);
        }

        result.textContent = output;
        status.textContent = "✅ Operation completed successfully!";
        status.style.color = "#00e6ff";
        status.style.fontWeight = "normal";

        if (stepsBox && stepsContent) {
            stepsContent.innerHTML = "";
            stepsBox.style.display = "block";

            if (algorithm === "caesar") {
                const shift = Number(key) % 26;
                const firstChars = text.substring(0, 3).toUpperCase();
                stepsContent.innerHTML += `<div class="step-line" style="color:var(--neon-blue); font-weight:bold;">Alphabet Shift:</div>`;
                stepsContent.innerHTML += `<div class="step-line" style="font-family:monospace;">Original: <span class="highlight-char">${alphabet}</span></div>`;
                stepsContent.innerHTML += `<div class="step-line" style="font-family:monospace;">Shifted:  <span class="highlight-char">${alphabet.slice(shift) + alphabet.slice(0, shift)}</span></div>`;
                stepsContent.innerHTML += `<br><div class="step-line" style="color:var(--neon-blue); font-weight:bold;">Letter by Letter:</div>`;
                firstChars.split('').forEach(char => {
                    if (/[A-Z]/.test(char)) {
                        const charCode = char.charCodeAt(0) - 65;
                        const newCode = decrypt ? (charCode - shift + 26) % 26 : (charCode + shift) % 26;
                        const newChar = String.fromCharCode(newCode + 65);
                        stepsContent.innerHTML += `<div class="step-line">Char: <span class="highlight-char">${char}</span> (Pos: ${charCode}) ${decrypt ? '−' : '+'} Key: <span class="highlight-char">${shift}</span> ➔ New Pos: ${newCode} ➔ Char: <span class="highlight-char">${newChar}</span></div>`;
                    }
                });
            } 
            else if (algorithm === "vigenere") {
                const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, "");
                const firstChars = text.substring(0, 3).toUpperCase();
                firstChars.split('').forEach((char, i) => {
                    if (/[A-Z]/.test(char)) {
                        const shift = cleanKey.charCodeAt(i % cleanKey.length) - 65;
                        const charCode = char.charCodeAt(0) - 65;
                        const newCode = decrypt ? (charCode - shift + 26) % 26 : (charCode + shift) % 26;
                        const newChar = String.fromCharCode(newCode + 65);
                        stepsContent.innerHTML += `<div class="step-line">Letter <span class="highlight-char">${char}</span> + Key <span class="highlight-char">${cleanKey[i % cleanKey.length]}</span> (Shift ${shift}) ➔ <span class="highlight-char">${newChar}</span></div>`;
                    }
                });
            }
            else if (algorithm === "otp") {
                const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, "");
                const firstChars = text.substring(0, 3).toUpperCase();
                firstChars.split('').forEach((char, i) => {
                    if (/[A-Z]/.test(char) && cleanKey[i]) {
                        const charVal = char.charCodeAt(0) - 65;
                        const keyVal = cleanKey.charCodeAt(i) - 65;
                        const newVal = decrypt ? (charVal - keyVal + 26) % 26 : (charVal + keyVal) % 26;
                        const newChar = String.fromCharCode(newVal + 65);
                        stepsContent.innerHTML += `<div class="step-line">Letter <span class="highlight-char">${char}</span> (${charVal}) ${decrypt ? '−' : '+'} Key <span class="highlight-char">${cleanKey[i]}</span> (${keyVal}) mod 26 ➔ <span class="highlight-char">${newChar}</span></div>`;
                    }
                });
            }
            else if (algorithm === "mono") {
                const cleanKey = key.toUpperCase();
                if (cleanKey.length === 26) {
                    const firstChars = text.substring(0, 3).toUpperCase();
                    firstChars.split('').forEach(char => {
                        if (/[A-Z]/.test(char)) {
                            const newChar = decrypt ? alphabet[cleanKey.indexOf(char)] : cleanKey[alphabet.indexOf(char)];
                            stepsContent.innerHTML += `<div class="step-line">Substitute <span class="highlight-char">${char}</span> with <span class="highlight-char">${newChar || '?'}</span> based on custom alphabet.</div>`;
                        }
                    });
                }
            }
            else if (algorithm === "rail") {
                stepsContent.innerHTML += `<div class="step-line">1. The text is written in a zigzag pattern across <span class="highlight-char">${key}</span> rails.</div>`;
                stepsContent.innerHTML += `<div class="step-line">2. The ciphertext is then read row by row from top to bottom.</div>`;
            }
            else if (algorithm === "hill") {
                stepsContent.innerHTML += `<div class="step-line">1. Convert letters to numbers (A=0, B=1...).</div>`;
                stepsContent.innerHTML += `<div class="step-line">2. Multiply the letter pairs by the key matrix: [<span class="highlight-char">${key}</span>].</div>`;
                stepsContent.innerHTML += `<div class="step-line">3. Take the result modulo 26 to get the new encrypted letters.</div>`;
            }
            else if (algorithm === "playfair") {
                stepsContent.innerHTML += `<div class="step-line">1. Build a 5x5 grid using the keyword: <span class="highlight-char">${key.toUpperCase()}</span> (J is merged with I).</div>`;
                stepsContent.innerHTML += `<div class="step-line">2. Split the message into pairs of letters (e.g., HE LL O).</div>`;
                stepsContent.innerHTML += `<div class="step-line">3. Apply Playfair rules: Same row (move right), Same col (move down), Rectangle (swap columns).</div>`;
            }
            else if (algorithm === "jefferson") {
                stepsContent.innerHTML += `<div class="step-line">1. Align the Jefferson disks using the shift key: <span class="highlight-char">${key}</span>.</div>`;
                stepsContent.innerHTML += `<div class="step-line">2. For each letter, read the corresponding letter from the next disk in the sequence.</div>`;
            }
            else if (algorithm === "rsa") {
                const parts = key.split(" ").map(Number);
                if (parts.length === 3) {
                    const n = parts[0] * parts[1];
                    stepsContent.innerHTML += `<div class="step-line">1. Compute Modulus <span class="highlight-char">n = p × q = ${n}</span>.</div>`;
                    stepsContent.innerHTML += `<div class="step-line">2. For each character, calculate: <span class="highlight-char">(Char ^ ${parts[2]}) mod ${n}</span>.</div>`;
                    stepsContent.innerHTML += `<div class="step-line">3. The results are numbers separated by spaces.</div>`;
                }
            }
            else if (algorithm === "aes") {
                stepsContent.innerHTML += `<div class="step-line">1. Derive a 256-bit key from your password: <span class="highlight-char">${key}</span>.</div>`;
                stepsContent.innerHTML += `<div class="step-line">2. Break message into 16-byte blocks.</div>`;
                stepsContent.innerHTML += `<div class="step-line">3. Apply 14 rounds of SubBytes, ShiftRows, MixColumns, and AddRoundKey.</div>`;
                stepsContent.innerHTML += `<div class="step-line">4. Result is encoded in Base64 format.</div>`;
            }
            else if (algorithm === "sha") {
                stepsContent.innerHTML += `<div class="step-line">1. SHA-256 processes the message in 512-bit chunks.</div>`;
                stepsContent.innerHTML += `<div class="step-line">2. It performs 64 rounds of bitwise operations (AND, XOR, Shifts).</div>`;
                stepsContent.innerHTML += `<div class="step-line">3. Output is a unique, irreversible 256-bit (64-character) hash.</div>`;
            }

            if (["caesar", "vigenere", "otp", "mono"].includes(algorithm) && text.length > 3) {
                stepsContent.innerHTML += `<div style="color: #a0b8d0; font-size: 14px; margin-top: 10px;">* Showing the first 3 letters. The same logic applies to the rest.</div>`;
            }
        }

    } catch (error) {
        result.textContent = "❌ Error";
        status.textContent = error.message;
        status.style.color = "#ff6868";
        status.style.fontWeight = "bold";
        if (stepsBox) stepsBox.style.display = "none";
    }
}

function clearFields() {
    document.getElementById("message").value = "";
    document.getElementById("key").value = "";
    document.getElementById("result").textContent = "Your result will appear here...";
    document.getElementById("status").textContent = "";
    const stepsBox = document.getElementById("steps-box");
    if (stepsBox) stepsBox.style.display = "none";
}

function copyResult() {
    const result = document.getElementById("result").textContent;
    if (result === "Your result will appear here..." || result === "No result" || result === "❌ Error") return;
    navigator.clipboard.writeText(result).then(() => {
        document.getElementById("status").textContent = "✅ Result copied successfully!";
        document.getElementById("status").style.color = "#00e6ff";
    }).catch(() => {
        document.getElementById("status").textContent = "Copy failed.";
    });
}

// ==================== شاشة البداية (Intro Animation) ====================
window.addEventListener("load", function () {
    const intro = document.getElementById("intro-screen");
    if (!intro) return;

    const canvas = document.getElementById("matrix-canvas");
    const ctx = canvas.getContext("2d");
    const progressBar = document.getElementById("boot-progress-bar");
    const percentText = document.getElementById("boot-percent");
    const terminal = document.getElementById("boot-terminal");
    const welcome = document.getElementById("intro-welcome");

    let columns = [];
    const fontSize = 16;
    const characters = "01SHADOWPROTOCOL<>/{}[]";

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const count = Math.floor(canvas.width / fontSize);
        columns = Array(count).fill(1);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    function drawMatrix() {
        ctx.fillStyle = "rgba(2, 8, 19, 0.08)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = fontSize + "px monospace";

        columns.forEach((y, index) => {
            const char = characters[Math.floor(Math.random() * characters.length)];
            ctx.fillStyle = Math.random() > 0.8 ? "#ffffff" : "#00e5ff";
            ctx.fillText(char, index * fontSize, y * fontSize);

            if (y * fontSize > canvas.height && Math.random() > 0.975) {
                columns[index] = 0;
            }
            columns[index]++;
        });
    }

    const matrixInterval = setInterval(drawMatrix, 45);

    const messages = [
        "> Establishing secure connection...",
        "> Loading encryption modules...",
        "> Checking security protocols...",
        "> Initializing cryptographic systems...",
        "> All systems operational."
    ];

    let messageIndex = 0;
    const messageInterval = setInterval(() => {
        if (messageIndex < messages.length) {
            const line = document.createElement("p");
            line.textContent = messages[messageIndex];
            terminal.appendChild(line);
            messageIndex++;
        }
    }, 850);

    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += 1;
        progressBar.style.width = progress + "%";
        percentText.textContent = progress + "%";

        if (progress >= 100) {
            clearInterval(progressInterval);
            clearInterval(messageInterval);
            welcome.classList.add("show-welcome");

            setTimeout(() => {
                intro.classList.add("intro-hidden");
                clearInterval(matrixInterval);
                window.removeEventListener("resize", resizeCanvas);
            }, 2200);
        }
    }, 60);
});