// Connects the page to the functions in generator.js.
// The password only lives in the text box: no localStorage, cookies or requests.

const passwordOutput = document.getElementById("password");
const lengthNumber = document.getElementById("length-number");
const lengthRange = document.getElementById("length-range");
const optionsForm = document.getElementById("options-form");
const errorMessage = document.getElementById("error-message");
const generateButton = document.getElementById("generate-button");
const copyButton = document.getElementById("copy-button");
const copyStatus = document.getElementById("copy-status");
const strengthMeter = document.getElementById("strength-meter");
const strengthLabel = document.getElementById("strength-label");
const strengthEntropy = document.getElementById("strength-entropy");

function readOptions() {
  return {
    // An empty box becomes 0, which fails validation
    length: Number(lengthNumber.value),
    uppercase: document.getElementById("uppercase").checked,
    lowercase: document.getElementById("lowercase").checked,
    numbers: document.getElementById("numbers").checked,
    symbols: document.getElementById("symbols").checked,
    excludeSimilar: document.getElementById("exclude-similar").checked,
  };
}

// Makes the text box tall enough to show the whole password
function resizeOutput() {
  passwordOutput.style.height = "auto";
  passwordOutput.style.height = `${passwordOutput.scrollHeight + 2}px`;
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.toggle("d-none", !message);
}

function showStrength(strength) {
  strengthMeter.dataset.level = strength ? strength.level : 0;
  strengthLabel.textContent = strength ? strength.label : "-";
  strengthEntropy.textContent = strength ? `about ${strength.bits} bits of entropy` : "";
}

function showCopyStatus(message, isSuccess) {
  copyStatus.textContent = message;
  copyStatus.className = `small text-center mt-2 mb-0 ${isSuccess ? "text-success" : "text-danger"}`;
}

function update() {
  const options = readOptions();
  let password = "";
  let error = validateOptions(options);

  if (!error) {
    try {
      password = generatePassword(options);
    } catch {
      error = "Could not generate a password. Please use an up-to-date browser.";
    }
  }

  passwordOutput.value = password;
  copyButton.disabled = !password;
  showError(error);
  showStrength(password ? getStrength(options) : null);
  showCopyStatus("", true);
  resizeOutput();
}

// Fallback for browsers or pages where the Clipboard API is not available
function copyWithSelection() {
  passwordOutput.focus();
  passwordOutput.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  }
}

async function copyPassword() {
  let copied = false;

  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(passwordOutput.value);
      copied = true;
    } catch {
      // Permission denied or page not focused: try the fallback below
    }
  }

  if (!copied) {
    copied = copyWithSelection();
  }

  if (copied) {
    showCopyStatus("Copied to clipboard!", true);
  } else {
    // Leave the password selected so it can be copied by hand
    showCopyStatus("Could not copy automatically. Press Ctrl+C (Cmd+C on Mac) to copy.", false);
  }
}

lengthRange.addEventListener("input", () => {
  lengthNumber.value = lengthRange.value;
});

lengthNumber.addEventListener("input", () => {
  lengthRange.value = lengthNumber.value;
});

// Any change to an option creates a new password
optionsForm.addEventListener("input", update);
// Stop the Enter key from reloading the page
optionsForm.addEventListener("submit", (event) => event.preventDefault());

generateButton.addEventListener("click", update);
copyButton.addEventListener("click", copyPassword);
window.addEventListener("resize", resizeOutput);
// Bootstrap or fonts can finish loading after this script has run
window.addEventListener("load", resizeOutput);

update();
