// Password logic only. This file never touches the page, so it is easy to test.

const MIN_LENGTH = 8;
const MAX_LENGTH = 128;

const CHARACTER_SETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?/|",
};

const SIMILAR_CHARACTERS = "Il1|Oo0";

// Returns a random whole number from 0 up to (but not including) max.
// A plain "random % max" would make some numbers slightly more likely than
// others (modulo bias), so values above the last full multiple of max are
// thrown away and drawn again.
function randomInt(max) {
  const range = 2 ** 32;
  const limit = range - (range % max);
  const buffer = new Uint32Array(1);

  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);

  return buffer[0] % max;
}

// Returns one string of allowed characters for each selected set.
function getSelectedSets(options) {
  return Object.keys(CHARACTER_SETS)
    .filter((name) => options[name])
    .map((name) => {
      const characters = CHARACTER_SETS[name];
      if (!options.excludeSimilar) {
        return characters;
      }
      return [...characters].filter((c) => !SIMILAR_CHARACTERS.includes(c)).join("");
    });
}

// Returns an error message, or an empty string if the options are valid.
function validateOptions(options) {
  const { length } = options;

  if (!Number.isInteger(length) || length < MIN_LENGTH || length > MAX_LENGTH) {
    return `Length must be a whole number from ${MIN_LENGTH} to ${MAX_LENGTH}.`;
  }
  if (getSelectedSets(options).length === 0) {
    return "Select at least one character type.";
  }
  return "";
}

// Creates a password containing at least one character from every selected set.
function generatePassword(options) {
  const error = validateOptions(options);
  if (error) {
    throw new Error(error);
  }

  const sets = getSelectedSets(options);
  const pool = sets.join("");
  let password;

  // If a set is missing, start again with a completely new password. This keeps
  // every valid password equally likely, unlike forcing characters into place.
  do {
    password = "";
    for (let i = 0; i < options.length; i++) {
      password += pool[randomInt(pool.length)];
    }
  } while (!sets.every((set) => [...set].some((c) => password.includes(c))));

  return password;
}

// Estimates strength from entropy: length x log2(number of possible characters).
function getStrength(options) {
  const poolSize = getSelectedSets(options).join("").length;
  const bits = Math.floor(options.length * Math.log2(poolSize));

  if (bits < 50) return { bits, level: 1, label: "Weak" };
  if (bits < 70) return { bits, level: 2, label: "Fair" };
  if (bits < 100) return { bits, level: 3, label: "Strong" };
  return { bits, level: 4, label: "Very strong" };
}
