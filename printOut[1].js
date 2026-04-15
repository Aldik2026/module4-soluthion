/**
 * Library 2: printOut
 *
 * Provides a single function: printOut(message)
 * Prints `message` to the browser console.
 *
 * Exposed on the global `window` object as: window.printOut
 *
 * BUG THAT WAS FIXED: The IIFE was wrapping the wrong expression — the
 * closing parenthesis of the function expression was misplaced, so the
 * function was never immediately invoked and `window.printOut` stayed
 * undefined.
 * Fix: moved the invoking `()` to the correct position so the IIFE
 * executes and registers `window.printOut` properly.
 */
(function (global) {
  "use strict";

  function print(message) {
    if (typeof console !== "undefined" && console.log) {
      console.log(message);
    }
  }

  // Expose the function to the outside world
  global.printOut = print;

})(window);
