// BotArena bidding strategy note:
// Bid the lowest valid price, one point above the cost of 3 points per
// capacity unit, whenever the order fits the capacity left and that bid
// does not exceed the price ceiling. The lowest valid bid wins a duel, so
// bidding the minimum valid price is the strongest deterministic move.
// Pass whenever no valid bid exists: the order is larger than the capacity
// left, or the ceiling is not above the cost. Seat and order number never
// change the answer, and nothing here uses randomness or the clock, so two
// runs on the same input always write the same bytes.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function answerFor(size: number, ceiling: number, capacity: number): string {
  if (!Number.isInteger(size) || !Number.isInteger(ceiling)) {
    return "pass";
  }
  if (!Number.isInteger(capacity) || size < 1) {
    return "pass";
  }
  const lowestValidBid = 3 * size + 1;
  if (size > capacity) {
    return "pass";
  }
  if (lowestValidBid > ceiling) {
    return "pass";
  }
  return String(lowestValidBid);
}

function parseMoments(text: string): string[] {
  const clean = text.replace(/^\uFEFF/, "");
  const lines = clean.split(/\r\n|\r|\n/);
  const rows: string[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.length > 0) {
      rows.push(trimmed);
    }
  }
  if (rows.length === 0) {
    return [];
  }
  const firstTokens = rows[0].split(/\s+/);
  let momentRows = rows;
  let expected = rows.length;
  if (firstTokens.length === 1) {
    const declared = Number(firstTokens[0]);
    if (Number.isInteger(declared) && declared >= 0) {
      expected = declared;
      momentRows = rows.slice(1);
    }
  }
  const answers: string[] = [];
  for (let index = 0; index < expected; index += 1) {
    const row = momentRows[index];
    if (row === undefined) {
      answers.push("pass");
      continue;
    }
    const fields = row.split(/\s+/).map((field) => Number(field));
    if (fields.length < 5 || fields.some((field) => !Number.isInteger(field))) {
      answers.push("pass");
      continue;
    }
    answers.push(answerFor(fields[1], fields[2], fields[3]));
  }
  return answers;
}

function main(): void {
  const inputDir: string = process.env["MAKEFUN_INPUT_DIR"] ?? "/input";
  const outputDir: string = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  let names: string[] = [];
  try {
    names = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  } catch {
    names = [];
  }
  names.sort();
  if (names.length === 0) {
    return;
  }
  const inputName = names[0];
  const text = readFileSync(join(inputDir, inputName), "utf8");
  const answers = parseMoments(text);
  const outputName = inputName.slice(0, -3) + ".out";
  mkdirSync(outputDir, { recursive: true });
  const body = answers.length === 0 ? "" : answers.join("\n") + "\n";
  writeFileSync(join(outputDir, outputName), body, "utf8");
}

main();
