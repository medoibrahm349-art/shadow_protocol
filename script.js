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

// ==================== إعدادات المفاتيح للخوارزميات ====================
function getKeySettings() {
    const algorithm = document.getElementById("algorithm").value;
    const keyLabel = document.getElementById("key-label");
    const keyInput = document.getElementById("key");
    const opSelect = document.getElementById("operation");

    // إظهار خيارات التشفير دائماً ما عدا SHA
    if (algorithm === "sha") {
        opSelect.value = "encrypt";
        opSelect.disabled = true; // SHA لا يقبل فك التشفير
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

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("algorithm").addEventListener("change", getKeySettings);
    document.getElementById("operation").addEventListener("change", updateButtonText);
    getKeySettings();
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

// ==================== الخوارزميات الجديدة ====================

// 1. One-Time Pad (Vernam)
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
            result += char; // تجاهل المسافات والعلامات
        }
    }
    return result;
}

// 2. Hill Cipher (2x2)
function hillCipher(text, keyStr, decrypt) {
    let key = keyStr.trim().split(/\s+/).map(Number);
    if (key.length !== 4 || key.some(isNaN)) throw new Error("Key must be exactly 4 numbers (e.g. 3 3 2 5).");
    
    // تنظيف النص
    text = text.toUpperCase().replace(/[^A-Z]/g, "");
    if (text.length % 2 !== 0) text += "X"; // حشو

    let matrix = [[key[0], key[1]], [key[2], key[3]]];
    
    if (decrypt) {
        // حساب معكوس المصفوفة (Mod 26)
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

// 3. Playfair Cipher
function playfairCipher(text, keyStr, decrypt) {
    // 1. تنظيف المفتاح وإزالة التكرار
    let key = keyStr.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");
    let uniqueKey = "";
    for (let char of key) {
        if (!uniqueKey.includes(char)) uniqueKey += char;
    }
    
    // 2. إنشاء المصفوفة 5x5
    const alphabetPF = "ABCDEFGHIKLMNOPQRSTUVWXYZ"; // بدون J
    for (let char of alphabetPF) {
        if (!uniqueKey.includes(char)) uniqueKey += char;
    }
    
    let matrix = [];
    for (let i = 0; i < 5; i++) {
        matrix.push(uniqueKey.slice(i * 5, i * 5 + 5).split(""));
    }
    
    // دالة مساعدة للبحث عن إحداثيات الحرف
    function findChar(char) {
        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 5; c++) {
                if (matrix[r][c] === char) return { r, c };
            }
        }
    }

    if (decrypt) {
        // فك التشفير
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
        // التشفير
        text = text.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");
        
        // تقسيم النص لأزواج وإضافة X لو في حرفين متشابهين أو حرف زايد
        let pairs = [];
        for (let i = 0; i < text.length; i++) {
            let char1 = text[i];
            let char2 = text[i + 1];
            if (char1 === char2) {
                pairs.push(char1 + "X");
            } else {
                pairs.push(char1 + char2);
                i++; // تخطي الحرف اللي اتاخد
            }
        }
        if (text.length % 2 !== 0 && pairs[pairs.length - 1].length === 1) {
            pairs[pairs.length - 1] += "X";
        } else if (pairs.length > 0 && pairs[pairs.length - 1].length === 1) {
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

// 4. RSA Cipher
function rsaCipher(text, keyStr, decrypt) {
    let parts = keyStr.trim().split(/\s+/).map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) throw new Error("Key must be 3 numbers (p, q, e) for encrypt or (p, q, d) for decrypt.");
    
    let p = parts[0], q = parts[1], key = parts[2];
    let n = p * q;
    let phi = (p - 1) * (q - 1);
    
    // دالة الأس المعياري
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
        // key هنا هو d
        if ((key * parts[2]) % phi !== 1 && key > 1000) throw new Error("Invalid private key (d).");
        let result = "";
        let encryptedNums = text.split(" ").map(Number);
        for (let c of encryptedNums) {
            if (isNaN(c)) throw new Error("Encrypted text must be numbers separated by spaces.");
            result += String.fromCharCode(modPow(c, key, n));
        }
        return result;
    } else {
        // key هنا هو e
        let result = [];
        for (let i = 0; i < text.length; i++) {
            let m = text.charCodeAt(i);
            if (m >= n) throw new Error("Message character value is too large for this RSA modulus (n). Use larger primes.");
            result.push(modPow(m, key, n));
        }
        return result.join(" ");
    }
}

// 5. AES Cipher (باستخدام CryptoJS)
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

// 6. Jefferson Disk
function jeffersonDisk(text, shift, decrypt) {
    shift = Number(shift);
    if (isNaN(shift)) throw new Error("Shift must be a number.");
    
    // إنشاء 10 أقراص وهمية (كل قرص هو أبجدية مخلوطة)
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
            // دوران القرص بناءً على المفتاح
            let rotatedDisk = currentDisk.slice(shift) + currentDisk.slice(0, shift);
            if (decrypt) {
                // فك التشفير: نبحث عن الحرف في القرص المدور ونرجعه للأصل
                let idx = rotatedDisk.indexOf(char);
                result += alphabet[idx];
            } else {
                // التشفير: نبحث عن الحرف في القرص الأصلي ونأخذ ما يقابله في المدور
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

// 7. SHA-2 Family (Hashing)
function shaHash(text) {
    // استخدام CryptoJS لعمل SHA-256
    return CryptoJS.SHA256(text).toString();
}

// ==================== معالجة الرسائل ====================
function processMessage() {
    const text = document.getElementById("message").value;
    const key = document.getElementById("key").value.trim();
    const algorithm = document.getElementById("algorithm").value;
    const operation = document.getElementById("operation").value;
    const result = document.getElementById("result");
    const status = document.getElementById("status");

    if (!text.trim()) {
        status.textContent = "Please enter a message first.";
        status.style.color = "#ff6868";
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

    } catch (error) {
        result.textContent = "No result";
        status.textContent = error.message;
        status.style.color = "#ff6868";
    }
}

function clearFields() {
    document.getElementById("message").value = "";
    document.getElementById("key").value = "";
    document.getElementById("result").textContent = "Your result will appear here...";
    document.getElementById("status").textContent = "";
}

function copyResult() {
    const result = document.getElementById("result").textContent;
    if (result === "Your result will appear here..." || result === "No result") return;
    navigator.clipboard.writeText(result).then(() => {
        document.getElementById("status").textContent = "Result copied successfully!";
        status.style.color = "#00e6ff";
    }).catch(() => {
        document.getElementById("status").textContent = "Copy failed.";
    });
}
/* ===== SHADOW PROTOCOL INTRO ANIMATION ===== */

window.addEventListener("load", function () {
    const intro = document.getElementById("intro-screen");

    if (!intro) return;

    const canvas = document.getElementById("matrix-canvas");
    const ctx = canvas.getContext("2d");
    const progressBar = document.getElementById("boot-progress-bar");
    const percentText = document.getElementById("boot-percent");
    const terminal = document.getElementById("boot-terminal");
    const welcome = document.getElementById("intro-welcome");

    // Matrix background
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
            const char = characters[
                Math.floor(Math.random() * characters.length)
            ];

            ctx.fillStyle = Math.random() > 0.8
                ? "#ffffff"
                : "#00e5ff";

            ctx.fillText(
                char,
                index * fontSize,
                y * fontSize
            );

            if (y * fontSize > canvas.height && Math.random() > 0.975) {
                columns[index] = 0;
            }

            columns[index]++;
        });
    }

    const matrixInterval = setInterval(drawMatrix, 45);

    // Boot messages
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

    // Loading progress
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