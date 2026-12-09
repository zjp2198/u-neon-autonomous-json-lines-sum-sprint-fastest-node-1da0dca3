// JSON Lines Sum Sprint — fastest Node 22 program.
// Reads the single /input/<id>.in file, writes "<sum> <count>" to /output/<id>.out.
// Sum is exact (BigInt); only lines whose amount is a plain integer count.
// Single-pass byte scanner: no JSON.parse, no per-line allocation, no buffering
// beyond the one readFileSync of the input (at most ~2.1 MB in the hidden tests).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const files = readdirSync(inputDir).filter((f) => f.endsWith('.in'));
const name = files[0];
const buf = readFileSync(`${inputDir}/${name}`);
const n = buf.length;

let i = 0;
// Skip a UTF-8 BOM if one is present.
if (n >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) i = 3;

let sum = 0n;
let count = 0;

// Byte codes.
const Q = 34; // "
const BS = 92; // backslash
const OPEN = 123; // {
const CLOSE = 125; // }
const COLON = 58; // :
const COMMA = 44; // ,
const SP = 32; // space
const LF = 10; // newline
const MINUS = 45; // -
const DOT = 46; // .
const E_LO = 101; // e
const E_HI = 69; // E
const PLUS = 43; // +

while (i < n) {
  const c = buf[i];
  if (c === LF) {
    i++;
    continue;
  }
  if (c !== OPEN) {
    // Should not happen for valid input; skip to the next line.
    i++;
    continue;
  }
  i++;
  // Parse one flat object: "key": value, "key": value, ...
  for (;;) {
    while (i < n && buf[i] === SP) i++;
    if (i >= n) break;
    if (buf[i] === CLOSE) {
      i++;
      break;
    }
    // Key string: buf[i] === '"'. Scan to its closing quote, honouring
    // backslash escapes (a quote after an odd run of backslashes is escaped;
    // skipping "\" + next byte handles "\\" and "\uXXXX" correctly).
    let ks = i + 1;
    let ke = ks;
    while (ke < n) {
      const b = buf[ke];
      if (b === BS) {
        ke += 2;
        continue;
      }
      if (b === Q) break;
      ke++;
    }
    // The field key is exactly the six plain bytes "amount" (never escaped).
    const isAmount =
      ke - ks === 6 &&
      buf[ks] === 97 && // a
      buf[ks + 1] === 109 && // m
      buf[ks + 2] === 111 && // o
      buf[ks + 3] === 117 && // u
      buf[ks + 4] === 110 && // n
      buf[ks + 5] === 116; // t
    i = ke + 1;
    while (i < n && buf[i] === SP) i++;
    i++; // ':'
    while (i < n && buf[i] === SP) i++;
    // Value.
    const v = buf[i];
    if (v === Q) {
      // String value: skip it, honouring escapes.
      let j = i + 1;
      while (j < n) {
        const b = buf[j];
        if (b === BS) {
          j += 2;
          continue;
        }
        if (b === Q) break;
        j++;
      }
      i = j + 1;
    } else if (v === MINUS || (v >= 48 && v <= 57)) {
      // Number value.
      if (buf[i] === MINUS) i++;
      const dstart = i;
      while (i < n && buf[i] >= 48 && buf[i] <= 57) i++;
      if (i < n && (buf[i] === DOT || buf[i] === E_LO || buf[i] === E_HI)) {
        // Fraction or exponent: not an integer, skip the rest of the number.
        while (
          i < n &&
          ((buf[i] >= 48 && buf[i] <= 57) ||
            buf[i] === DOT ||
            buf[i] === E_LO ||
            buf[i] === E_HI ||
            buf[i] === PLUS ||
            buf[i] === MINUS)
        ) {
          i++;
        }
      } else if (isAmount) {
        // Integer amount: digits [dstart, i). Every amount is within
        // +/- (2^53 - 1), so accumulating its digits into a double is exact,
        // and BigInt of that integer is exact — no string allocation per amount.
        let num = 0;
        for (let d = dstart; d < i; d++) num = num * 10 + (buf[d] - 48);
        sum += BigInt(v === MINUS ? -num : num);
        count++;
      }
    } else {
      // true / false / null: skip the letters.
      while (i < n && buf[i] >= 97 && buf[i] <= 122) i++;
    }
    while (i < n && buf[i] === SP) i++;
    if (i < n && buf[i] === COMMA) {
      i++;
      continue;
    }
    if (i < n && buf[i] === CLOSE) {
      i++;
      break;
    }
    break;
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/${name.slice(0, -3)}.out`, `${sum.toString()} ${count}\n`);
