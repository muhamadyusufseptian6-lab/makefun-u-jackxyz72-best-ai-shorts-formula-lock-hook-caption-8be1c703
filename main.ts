import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "HOOK 0-2s:alarm 06:00,$12>$47;'My AI farmed while I slept.'Loop:what broke?CAP:word-by-word,72pt bold white centre,yellow $+times=proof.B:2-8 balance;8-20 agent 02:00/03:30/05:00,1 line ea;20-25 fail=hook2;25-30 balance+next Q.TOOLS:CapCut,TTS 1.1x,cut 2s.NEXT:same alarm,new Q.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check (kit: entry.txt must be UTF-8, 1-280 chars, not only whitespace).
if (FORMULA.length < 1 || FORMULA.length > 280) {
  throw new Error(`formula is ${FORMULA.length} chars, gate needs 1-280`);
}
if (FORMULA.includes("\n") || FORMULA.trim().length === 0) {
  throw new Error("formula must be a single non-blank line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
