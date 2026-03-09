/**
 * Converts a duration string (mm:ss) to total seconds.
 * @param {string} durationStr - Example: "03:45"
 * @returns {number} - Total seconds
 */
function parseDurationToSeconds(durationStr) {
  const [minutes, seconds] = durationStr.split(':').map(Number);
  return minutes * 60 + seconds;
}

module.exports = { parseDurationToSeconds };