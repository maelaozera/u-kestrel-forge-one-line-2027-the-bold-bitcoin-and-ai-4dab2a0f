import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one original prediction for Bitcoin and AI in 2027.
// One idea — an AI agent hires a human and pays in Bitcoin, the first
// machine-to-human payroll — with a specific amount ($10,000) and a
// deadpan kicker: no human signs the invoice. The claim is bold and
// falsifiable: either an AI agent pays a human in Bitcoin for work it
// commissioned itself during 2027, or it does not.
function buildPrediction(): string {
  const amount = "$10,000";
  const payer = "an AI agent";
  const payee = "a human";
  const asset = "Bitcoin";
  const twist = "no human signs the invoice";
  return (
    `In 2027, ${payer} will pay ${payee} ${amount} in ${asset} ` +
    `for work it commissioned itself \u2014 the first ` +
    `machine-to-human payroll, and ${twist}.`
  );
}

// The competition gate: UTF-8 text of 1 to 180 characters, not only
// white space, naming Bitcoin, AI and 2027 together. Fail loudly
// instead of shipping an invalid entry.
function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  for (const anchor of ["Bitcoin", "AI", "2027"]) {
    if (!text.includes(anchor)) {
      throw new Error(`entry must name ${anchor}`);
    }
  }
}

function resolveOutputDir(): string {
  return (
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output"
  );
}

function writeEntry(text: string): string {
  const outputDir = resolveOutputDir();
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, "utf8");
  return outputPath;
}

function main(): void {
  const prediction = buildPrediction();
  checkGate(prediction);
  const outputPath = writeEntry(prediction);
  console.log(`wrote ${[...prediction].length} characters to ${outputPath}`);
}

main();
