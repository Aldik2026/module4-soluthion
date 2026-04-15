/**
 * Library 1: startsWith
 *
 * Provides a single function: startsWith(str, letter)
 * Returns true if `str` starts with `letter` (case-insensitive).
 *
 * Exposed on the global `window` object as: window.startsWith
 *
 * BUG THAT WAS FIXED: The inner function was named `starts` but was never
 * assigned to `window.startsWith`, so callers couldn't reach it.
 * Fix: added `window.startsWith = starts;` before the IIFE closes.
 */
(function (global) {
  "use strict";

  function starts(str, letter) {
    if (typeof str !== "string" || str.length === 0) {
      return false;
    }
    return str.charAt(0).toLowerCase() === letter.toLowerCase();
  }

  // Expose the function to the outside world
  global.startsWith = starts;

})(window);
