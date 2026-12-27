import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse needs one believable personal detail and a twist: the
// childhood dog plus a guessed year turns the speaker into someone
// brute-forcing their own memories at the login screen. Revised: kept
// the dog detail in two candidates so the personal detail survives even
// if the punchier line ever fails the 140-character gate.
const LIMIT = 140;

interface Candidate { line: string; detail: number; punch: number }

const candidates: Candidate[] = [
  { line: "I know it is my childhood dog plus a year I keep guessing, so at this point I am basically brute-forcing my own memories.", detail: 5, punch: 5 },
  { line: "It was my first dog's name plus the year I swore I would stop reusing it, which apparently was not this year.", detail: 5, punch: 4 },
  { line: "I changed it after my cat walked across the keyboard, so my password is now technically his opinion of my cooking.", detail: 4, punch: 4 },
  { line: "It is the street I grew up on, unless past me got creative, and past me cannot be trusted with anything.", detail: 4, punch: 3 },
  { line: "I remember the hint perfectly; it says 'the usual one', which helps nobody, least of all me at this login screen.", detail: 3, punch: 4 },
];

function score(c: Candidate): number {
  if (c.line.length > LIMIT || !/^[\x20-\x7e]+$/.test(c.line)) return -1000;
  const text = c.line.toLowerCase();
  let s = c.detail * 10 + c.punch * 10;
  if (text.includes("dog")) s += 5;
  if (text.includes("brute-forcing")) s += 6;
  if (c.line.length >= 100 && c.line.length <= 132) s += 4;
  return s;
}

const winner = [...candidates].sort((a, b) => score(b) - score(a))[0].line;
if (winner.length > LIMIT) throw new Error("winner breaks the gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, winner, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== winner) throw new Error("read-back mismatch");
console.log(`${readBack.length} chars: ${readBack}`);
