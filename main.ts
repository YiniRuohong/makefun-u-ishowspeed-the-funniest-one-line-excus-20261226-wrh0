import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert';
import { SENTENCE } from './sentence.ts';

export function validateSentence(text: string): {
  ok: boolean;
  length: number;
  reason: string;
} {
  const length = text.length;
  if (length < 1) return { ok: false, length, reason: 'empty' };
  if (length > 199) return { ok: false, length, reason: 'too long' };
  if (text !== text.trimEnd()) {
    return { ok: false, length, reason: 'trailing whitespace' };
  }
  return { ok: true, length, reason: 'valid' };
}

function main(): void {
  const out = process.env.MAKEFUN_OUTPUT ?? '/output/entry.txt';
  assert.strictEqual(SENTENCE, SENTENCE.trimEnd(), 'no trailing whitespace');
  assert.ok(SENTENCE.length >= 1 && SENTENCE.length <= 199, 'length 1-199');
  const check = validateSentence(SENTENCE);
  if (!check.ok) {
    throw new Error(`entry invalid (${check.reason}), length ${check.length}`);
  }
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, SENTENCE, 'utf8');
  console.log(`wrote ${out} (${check.length} chars)`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
