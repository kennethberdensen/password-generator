// Tiny test runner: open tests.html in a browser to see the results.

const lines = [];
let failures = 0;

function check(name, passed) {
  if (!passed) failures++;
  lines.push(`${passed ? "PASS" : "FAIL"}  ${name}`);
}

const all = { length: 16, uppercase: true, lowercase: true, numbers: true, symbols: true, excludeSimilar: false };
const none = { ...all, uppercase: false, lowercase: false, numbers: false, symbols: false };

function repeat(options, test, times = 2000) {
  for (let i = 0; i < times; i++) {
    if (!test(generatePassword(options))) return false;
  }
  return true;
}

check("password has the requested length", [8, 16, 128].every((length) =>
  generatePassword({ ...all, length }).length === length));

check("contains every selected set, even at minimum length", repeat({ ...all, length: 8 }, (p) =>
  /[A-Z]/.test(p) && /[a-z]/.test(p) && /[0-9]/.test(p) && /[^A-Za-z0-9]/.test(p)));

check("uses only the selected set", repeat({ ...none, numbers: true }, (p) => /^[0-9]+$/.test(p)));

check("excludes similar-looking characters", repeat({ ...all, length: 64, excludeSimilar: true }, (p) =>
  !/[Il1|Oo0]/.test(p)));

check("rejects no character type", validateOptions(none) !== "");

check("rejects invalid lengths", [0, 7, 129, -1, 12.5, NaN].every((length) =>
  validateOptions({ ...all, length }) !== ""));

check("accepts the length limits", [8, 128].every((length) => validateOptions({ ...all, length }) === ""));

let threw = false;
try { generatePassword(none); } catch { threw = true; }
check("generatePassword throws on invalid options", threw);

// Each of 10 values should appear about 10,000 times
const counts = new Array(10).fill(0);
for (let i = 0; i < 100000; i++) counts[randomInt(10)]++;
check("randomInt is evenly spread", counts.every((n) => n > 9500 && n < 10500));

check("strength levels", [
  [{ ...none, numbers: true, length: 8 }, "Weak"],
  [{ ...all, length: 8 }, "Fair"],
  [{ ...all, length: 12 }, "Strong"],
  [{ ...all, length: 16 }, "Very strong"],
].every(([options, label]) => getStrength(options).label === label));

lines.push("", failures === 0 ? "All tests passed." : `${failures} test(s) failed.`);
document.getElementById("results").textContent = lines.join("\n");
