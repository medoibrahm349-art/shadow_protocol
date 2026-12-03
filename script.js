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

// ==================== إعدادات المفاتيح ومعلومات الخوارزميات ====================
function getKeySettings() {
    const algorithm = document.getElementById("algorithm").value;
    const keyLabel = document.getElementById("key-label");
    const keyInput = document.getElementById("key");
    const opSelect = document.getElementById("operation");

    // ==== 1. تحديث معلومات الخوارزمية (التاريخ - المميزات - العيوب) ====
    const infoHistory = document.getElementById("info-history");
    const infoPros = document.getElementById("info-pros");
    const infoCons = document.getElementById("info-cons");

    const algoInfo = {
        caesar: {
            history: "Used by Julius Caesar around 58 BC to protect military messages. It is one of the earliest and simplest substitution ciphers.",
            pros: "Very easy to understand and implement. Good for teaching basic cryptography.",
            cons: "Extremely insecure. Only 25 possible keys (brute force easily). Vulnerable to frequency analysis."
        },
        vigenere: {
            history: "Invented by Giovan Battista Bellaso in 1553, later misattributed to Blaise de Vigenère. Known as 'le chiffre indéchiffrable' (the indecipherable cipher) for 300 years.",
            pros: "Much stronger than Caesar. Resists simple frequency analysis because one letter can be encrypted into different letters.",
            cons: "Vulnerable to Kasiski examination (finding key length) and Friedman test. Key must be truly random."
        },
        mono: {
            history: "Evolved over centuries, used widely in the Middle Ages and by secret societies. Replaces each letter with another based on a permutation.",
            pros: "Hides letter frequency patterns better than simple Caesar.",
            cons: "Still vulnerable to frequency analysis. Key space is huge (26!), but language patterns give it away."
        },
        rail: {
            history: "A transposition cipher used in ancient Greece (Scytale). It doesn't replace letters but rearranges their order.",
            pros: "Simple to implement and understand. Good for demonstrating transposition.",
            cons: "Very weak. Easy to crack by trying different rail numbers (usually 2-10)."
        },
        otp: {
            history: "Invented by Gilbert Vernam in 1917 and proven unbreakable by Claude Shannon in 1949. Used for the Washington-Moscow hotline during the Cold War.",
            pros: "Mathematically unbreakable (perfect secrecy) IF used correctly (key random, as long as message, used only once).",
            cons: "Highly impractical. Key distribution is a huge problem. Reusing the key breaks the security completely."
        },
        hill: {
            history: "Invented by Lester S. Hill in 1929. It was the first cipher that could handle more than three symbols at once using linear algebra.",
            pros: "Strong against simple frequency analysis because it encrypts blocks of letters.",
            cons: "Vulnerable to known-plaintext attacks. Needs matrix inverse, limiting it to certain keys."
        },
        playfair: {
            history: "Invented by Charles Wheatstone in 1854, but promoted by Lord Playfair. Used by British forces in WWI and WWII.",
            pros: "Encrypts digraphs (two letters), making frequency analysis harder. Faster than complex ciphers manually.",
            cons: "Only 26x26 grid, still vulnerable to modern cryptanalysis. Not secure for today's standards."
        },
        rsa: {
            history: "Invented in 1977 by Rivest, Shamir, and Adleman. It revolutionized cryptography by introducing Public-Key cryptography.",
            pros: "Solves the key distribution problem (Public/Private keys). Extremely secure with large primes.",
            cons: "Very slow compared to symmetric ciphers. Requires large key sizes (2048+ bits) for security."
        },
        aes: {
            history: "Established by NIST in 2001 as a replacement for DES. It is the global standard for symmetric encryption.",
            pros: "Extremely fast, highly secure, and efficient. Used everywhere (Wi-Fi, HTTPS, WhatsApp, Banking).",
            cons: "Requires secure key exchange. If the shared key is compromised, all data is lost."
        },
        jefferson: {
            history: "Invented by Thomas Jefferson in the 1790s. It's a mechanical cipher device (cylinder with rotating disks).",
            pros: "Provides a massive number of combinations (26^36 possibilities). Hard to crack manually.",
            cons: "Obsolete in the digital age. Difficult to distribute the physical disks securely."
        },
        sha: {
            history: "SHA-256 is part of the SHA-2 family, published by NSA in 2001. It is a cryptographic hash function, not encryption.",
            pros: "One-way function (cannot be reversed). Used for password storage, digital signatures, and blockchain (Bitcoin).",
            cons: "Not for encrypting data (you can't get the original message back). Vulnerable to collision attacks if not updated."
        }
    };

    if (algoInfo[algorithm]) {
        infoHistory.textContent = algoInfo[algorithm].history;
        infoPros.textContent = algoInfo[algorithm].pros;
        infoCons.textContent = algoInfo[algorithm].cons;
    }

    // ==== 2. إعدادات المفاتيح ====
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

// ==================== الخوارزميات الأساسية ====================
function caesar(text, shift, decrypt) {
    shift = ((shift % 26) + 26) % 26;
    if (decrypt) shift = (26 - shift) % 26;
    return text.replace(/[a-z]/gi, char => {
        const base = char === char.toUpperCase() ? 65 : 97;
        return String.fromCharCode((char.charCodeAt(0) - base + shift) % 26 + base);
    });
}

function vigenere(text, key, decrypt) {
    key = key.toUpperCase().replace(/[^A-Z]/g, "");
    if (!key) throw new Error("Enter a valid keyword.");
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
        throw new Error("Key must contain all 26 letters exactly once.");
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
        throw new Error("Rails must be a whole number between 2 and 20.");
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
    if (key.length < text.length) throw new Error("Key must be at least as long as the message.");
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
    if (key.length !== 4 || key.some(isNaN)) throw new Error("Key must be exactly 4 numbers (e.g. 3 3 2 5).");
    
    text = text.toUpperCase().replace(/[^A-Z]/g, "");
    if (text.length % 2 !== 0) text += "X";

    let matrix = [[key[0], key[1]], [key[2], key[3]]];
    
    if (decrypt) {
        let det = (matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0]) % 26;
        if (det < 0) det += 26;
        let detInv = -1;
        for (let i = 1; i < 26; i++) {
            if ((det * i) % 26 === 1) { detInv = i; break; }
        }
        if (detInv === -1) throw new Error("Key matrix is not invertible (Determinant has no inverse mod 26).");
        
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
        result += String.fromCharCode(c1 + 65) + String.fromCharCode(c2 + 65);
    }
    return result;
}

function playfairCipher(text, keyStr, decrypt) {
    let key = keyStr.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");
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
    }

    if (decrypt) {
        text = text.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");
        if (text.length % 2 !== 0) throw new Error("Encrypted text length must be even.");
        let result = "";
        for (let i = 0; i < text.length; i += 2) {
            let char1 = text[i], char2 = text[i + 1];
            let pos1 = findChar(char1), pos2 = findChar(char2);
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
    if (parts.length !== 3 || parts.some(isNaN)) throw new Error("Key must be 3 numbers (p, q, e) for encrypt or (p, q, d) for decrypt.");
    
    let p = parts[0], q = parts[1], key = parts[2];
    let n = p * q;
    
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
        let encryptedNums = text.split(" ").map(Number);
        for (let c of encryptedNums) {
            if (isNaN(c)) throw new Error("Encrypted text must be numbers separated by spaces.");
            result += String.fromCharCode(modPow(c, key, n));
        }
        return result;
    } else {
        let result = [];
        for (let i = 0; i < text.length; i++) {
            let m = text.charCodeAt(i);
            if (m >= n) throw new Error("Message character value is too large for this RSA modulus (n). Use larger primes.");
            result.push(modPow(m, key, n));
        }
        return result.join(" ");
    }
}

function aesCipher(text, password, decrypt) {
    if (!password) throw new Error("Password is required for AES.");
    if (decrypt) {
        let bytes = CryptoJS.AES.decrypt(text, password);
        let originalText = bytes.toString(CryptoJS.enc.Utf8);
        if (!originalText) throw new Error("Decryption failed. Wrong password or corrupted text.");
        return originalText;
    } else {
        return CryptoJS.AES.encrypt(text, password).toString();
    }
}

function jeffersonDisk(text, shift, decrypt) {
    shift = Number(shift);
    if (isNaN(shift)) throw new Error("Shift must be a number.");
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
        status.textContent = "Please enter a message first.";
        status.style.color = "#ff6868";
        if (stepsBox) stepsBox.style.display = "none";
        return;
    }

    try {
        let output;
        const decrypt = operation === "decrypt";

        if (algorithm === "caesar") {
            if (!/^\d+$/.test(key)) throw new Error("Enter a valid shift number.");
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
        status.textContent = "Operation completed successfully!";
        status.style.color = "#00e6ff";

        if (stepsBox && stepsContent) {
            stepsContent.innerHTML = "";
            stepsBox.style.display = "block";

            if (algorithm === "caesar") {
                const shift = Number(key);
                const firstChars = text.substring(0, 3).toUpperCase();
                firstChars.split('').forEach(char => {
                    if (/[A-Z]/.test(char)) {
                        const charCode = char.charCodeAt(0) - 65;
                        const newCode = decrypt ? (charCode - shift + 26) % 26 : (charCode + shift) % 26;
                        const newChar = String.fromCharCode(newCode + 65);
                        stepsContent.innerHTML += `<div class="step-line">Letter <span class="highlight-char">${char}</span> ${decrypt ? 'moves back' : 'shifts forward'} by <span class="highlight-char">${shift}</span> ➔ <span class="highlight-char">${newChar}</span></div>`;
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
        result.textContent = "No result";
        status.textContent = error.message;
        status.style.color = "#ff6868";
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
    if (result === "Your result will appear here..." || result === "No result") return;
    navigator.clipboard.writeText(result).then(() => {
        document.getElementById("status").textContent = "Result copied successfully!";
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