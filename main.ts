// Whitespace Squeezer: collapse every run of spaces/tabs to one space,
// trim blanks at line starts/ends, keep every LF and every other byte.
// One pass over the raw bytes: UTF-8 continuation/lead bytes are all
// >= 0x80, so they can never be mistaken for space, tab or LF, and
// characters like U+00A0 or U+FEFF pass through untouched.
const fs = require("fs");

let inputPath = null;
let outputPath = null;
try {
  const name = fs.readdirSync("/input")[0];
  inputPath = "/input/" + name;
  outputPath = "/output/" + name.replace(/\.in$/, ".out");
} catch (error) {
  inputPath = 0; // local fallback: stdin -> stdout
}

const input = fs.readFileSync(inputPath);
const output = Buffer.allocUnsafe(input.length);
let written = 0;
let pendingSpace = 0; // a blank run after content on this line
let lineHasContent = 0;

const length = input.length;
for (let i = 0; i < length; i++) {
  const byte = input[i];
  if (byte > 32) {
    // Ordinary character byte (the common case).
    if (pendingSpace) {
      output[written++] = 32;
      pendingSpace = 0;
    }
    output[written++] = byte;
    lineHasContent = 1;
  } else if (byte === 10) {
    // LF: line structure is preserved exactly; trailing blanks die here.
    output[written++] = 10;
    pendingSpace = 0;
    lineHasContent = 0;
  } else if (byte === 32 || byte === 9) {
    // Space or tab: remember it only if the line already has content,
    // so leading runs vanish and inner runs become one pending space.
    if (lineHasContent) pendingSpace = 1;
  } else {
    // Any other control byte (VT, FF, ...) is ordinary content.
    if (pendingSpace) {
      output[written++] = 32;
      pendingSpace = 0;
    }
    output[written++] = byte;
    lineHasContent = 1;
  }
}

const result = output.subarray(0, written);
if (outputPath === null) {
  fs.writeSync(1, result);
} else {
  fs.writeFileSync(outputPath, result);
}
