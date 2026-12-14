const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const strengthLabel = document.getElementById("strengthLabel");
const meter = document.getElementById("meter");
const meterFill = document.getElementById("meterFill");
const feedback = document.getElementById("feedback");
const generateBtn = document.getElementById("generateBtn");
const generatedWrap = document.getElementById("generatedWrap");
const generatedPassword = document.getElementById("generatedPassword");
const copyBtn = document.getElementById("copyBtn");
const copyStatus = document.getElementById("copyStatus");

const commonPasswords = new Set([
  "password", "password123", "123456", "123456789", "12345678",
  "qwerty", "qwerty123", "abc123", "111111", "iloveyou",
  "admin", "welcome", "letmein", "monkey", "dragon"
]);

const rules = {
  length: p => p.length >= 12,
  upper: p => /[A-Z]/.test(p),
  lower: p => /[a-z]/.test(p),
  number: p => /[0-9]/.test(p),
  symbol: p => /[^A-Za-z0-9]/.test(p),
  unique: p => p.length > 0 && new Set(p).size >= p.length * 0.65,
  common: p => p.length > 0 && !commonPasswords.has(p.toLowerCase())
};

function analyzePassword() {
  const password = passwordInput.value;
  if (!password) {
    resetAnalyzer();
    return;
  }

  const results = {};
  let score = 0;
  for (const [key, test] of Object.entries(rules)) {
    results[key] = test(password);
    if (results[key]) score++;
    const item = document.querySelector(`[data-check="${key}"]`);
    item.classList.toggle("pass", results[key]);
    item.querySelector("span").textContent = results[key] ? "✓" : "○";
  }

  // Length contributes extra credit beyond the basic checklist.
  if (password.length >= 16) score = Math.min(7, score + 1);
  const percent = Math.round((score / 8) * 100);
  let label = "Weak";
  let color = "#e05252";
  if (percent >= 85) { label = "Very strong"; color = "#16845b"; }
  else if (percent >= 65) { label = "Strong"; color = "#25a36f"; }
  else if (percent >= 40) { label = "Medium"; color = "#e3a126"; }

  strengthLabel.textContent = label;
  strengthLabel.style.color = color;
  meterFill.style.width = `${percent}%`;
  meterFill.style.background = color;
  meter.setAttribute("aria-valuenow", String(percent));

  const missing = Object.entries(results).filter(([, passed]) => !passed).map(([key]) => ({
    length: "use at least 12 characters",
    upper: "add an uppercase letter",
    lower: "add a lowercase letter",
    number: "add a number",
    symbol: "add a special character",
    unique: "avoid repeating the same characters",
    common: "avoid common passwords"
  })[key]);

  feedback.textContent = missing.length
    ? `Improve it: ${missing.join("; ")}.`
    : "Great checklist result. Longer, unique passphrases are generally easier to remember and harder to guess.";
}

function resetAnalyzer() {
  strengthLabel.textContent = "Not tested";
  strengthLabel.style.color = "";
  meterFill.style.width = "0";
  meterFill.style.background = "#aeb6c5";
  meter.setAttribute("aria-valuenow", "0");
  document.querySelectorAll(".checks li").forEach(item => {
    item.classList.remove("pass");
    item.querySelector("span").textContent = "○";
  });
  feedback.textContent = "Your password is checked locally in this browser.";
}

passwordInput.addEventListener("input", analyzePassword);

togglePassword.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  togglePassword.textContent = isHidden ? "Hide" : "Show";
  togglePassword.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
});

function secureRandomIndex(max) {
  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  return values[0] % max;
}

function makePassword(length = 18) {
  const groups = ["ABCDEFGHJKLMNPQRSTUVWXYZ", "abcdefghijkmnopqrstuvwxyz", "23456789", "!@#$%^&*()-_=+"];
  const all = groups.join("");
  const chars = groups.map(group => group[secureRandomIndex(group.length)]);
  while (chars.length < length) chars.push(all[secureRandomIndex(all.length)]);
  // Secure Fisher-Yates shuffle.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

generateBtn.addEventListener("click", () => {
  const value = makePassword();
  generatedPassword.value = value;
  generatedWrap.classList.remove("hidden");
  copyStatus.textContent = "Generated locally with the browser's secure random generator.";
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(generatedPassword.value);
    copyStatus.textContent = "Copied to clipboard.";
  } catch {
    generatedPassword.select();
    copyStatus.textContent = "Clipboard access was blocked. Select the password and copy it manually.";
  }
});
