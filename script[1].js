/**
 * Module 4 Assignment — script.js
 *
 * Goal: Loop over an array of names and print either:
 *   "Hello <name>"   — if the name does NOT start with 'j' or 'J'
 *   "Goodbye <name>" — if the name DOES start with 'j' or 'J'
 *
 * We use two external utility libraries (loaded before this script in index.html):
 *   window.startsWith(str, letter) → true/false
 *   window.printOut(message)       → logs message to the console
 */

(function () {
  "use strict";

  // ---- Step 1 -------------------------------------------------------
  // Define the array of names to loop over.
  // -------------------------------------------------------------------
  var names = [
    "Yaakov",
    "John",
    "Jen",
    "Jason",
    "Paul",
    "Frank",
    "Larry",
    "Paula",
    "Jackie",
    "Louis"
  ];

  // ---- Step 2 -------------------------------------------------------
  // Define a helper function `makeGreeting` that takes a single name
  // and returns the correct greeting string.
  // -------------------------------------------------------------------
  function makeGreeting(name) {
    if (startsWith(name, "j")) {
      // Name starts with 'j' or 'J'
      return "Goodbye " + name;
    } else {
      // Name starts with any other letter
      return "Hello " + name;
    }
  }

  // ---- Step 3 -------------------------------------------------------
  // Loop over the `names` array, build a greeting for each name using
  // `makeGreeting`, and print it with `printOut`.
  // -------------------------------------------------------------------
  for (var i = 0; i < names.length; i++) {
    var greeting = makeGreeting(names[i]);
    printOut(greeting);
  }

})();

/*
 Expected console output:
 Hello Yaakov
 Goodbye John
 Goodbye Jen
 Goodbye Jason
 Hello Paul
 Hello Frank
 Hello Larry
 Hello Paula
 Goodbye Jackie
 Hello Louis
*/
