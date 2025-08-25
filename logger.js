// logger.js
function logEvent(level, message, details = {}) {
  const log = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...details,
  };
  console.log(JSON.stringify(log, null, 2));
}

module.exports = { logEvent };
