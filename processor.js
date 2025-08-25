// processor.js
const { logEvent } = require("./logger");

// Function to process user input
function processInput(input) {
  try {
    logEvent("INFO", "Processing input", { input });

    // Example validation: input must be a non-empty string with only letters
    if (typeof input !== "string" || !/^[a-zA-Z]+$/.test(input)) {
      throw new Error("Invalid input: must be a non-empty string with only letters.");
    }

    // Processed output
    const result = input.toUpperCase();

    logEvent("INFO", "Successfully processed input", { input, result });
    return result;
  } catch (err) {
    logEvent("ERROR", "Error while processing input", {
      input,
      error: err.message,
      stack: err.stack,
    });
    console.log("⚠️ Friendly message: Please enter a valid word (letters only).");
    return null;
  }
}

module.exports = { processInput };
