/* ============================================================
   app.js — Shared JavaScript utilities used by all 4 pages
   ============================================================

   WHAT IS localStorage?
   ─────────────────────
   localStorage is the web equivalent of Android's SharedPreferences.
   It stores key-value pairs in the browser that persist across sessions
   (even after closing the tab or browser).

   Basic API:
     localStorage.setItem("key", "value")   // Save  (values are always strings)
     localStorage.getItem("key")            // Read  (returns null if not found)

   Since numbers get stored as strings, we use parseInt() / parseFloat()
   to convert them back when reading.
*/

// ─────────────────────────────────────────────────────────────
// getTodayKey()
// Returns today's date as "YYYY-MM-DD", e.g. "2026-04-24"
// Used as part of every storage key so each day has its own data.
// ─────────────────────────────────────────────────────────────
function getTodayKey() {
  const today = new Date();
  const year  = today.getFullYear();
  // padStart(2, '0') ensures single-digit months/days get a leading zero
  // e.g. April → "04", not "4"
  const month = String(today.getMonth() + 1).padStart(2, '0'); // getMonth() is 0-based
  const day   = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;  // e.g. "2026-04-24"
}

// ─────────────────────────────────────────────────────────────
// saveData(metric, value)
// Saves a number to localStorage under today's date key.
//
// Examples:
//   saveData("water", 6)    → key: "water_2026-04-24", value: "6"
//   saveData("steps", 5000) → key: "steps_2026-04-24", value: "5000"
//   saveData("sleep", 7.5)  → key: "sleep_2026-04-24", value: "7.5"
// ─────────────────────────────────────────────────────────────
function saveData(metric, value) {
  const key = `${metric}_${getTodayKey()}`;       // e.g. "water_2026-04-24"
  localStorage.setItem(key, String(value));       // Store as string
}

// ─────────────────────────────────────────────────────────────
// loadData(metric, defaultValue)
// Reads a number from localStorage for today.
// If nothing was saved yet, returns defaultValue.
//
// Examples:
//   loadData("water", 0)   → returns 6  (if previously saved)
//   loadData("steps", 0)   → returns 0  (if nothing saved today)
// ─────────────────────────────────────────────────────────────
function loadData(metric, defaultValue) {
  const key   = `${metric}_${getTodayKey()}`;
  const saved = localStorage.getItem(key);      // Returns null if not found

  // If nothing was saved, return the default
  if (saved === null) return defaultValue;

  // Convert the stored string back to a number
  // Number("7.5") → 7.5  |  Number("5000") → 5000
  return Number(saved);
}

// ─────────────────────────────────────────────────────────────
// showToast(message)
// Shows a small popup at the bottom of the screen for 2 seconds.
// Equivalent to Android's Toast.makeText(...).show()
// ─────────────────────────────────────────────────────────────
function showToast(message) {
  // Find the toast element in the current HTML page
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;    // Set the message text
  toast.classList.add('show');    // CSS transition fades it in

  // After 2 seconds, remove the 'show' class → CSS fades it out
  setTimeout(() => toast.classList.remove('show'), 2000);
}

// ─────────────────────────────────────────────────────────────
// formatDate()
// Returns today's date as a readable string,
// e.g. "Thursday, April 24, 2026"
// ─────────────────────────────────────────────────────────────
function formatDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year:    'numeric',
    month:   'long',
    day:     'numeric'
  });
}
