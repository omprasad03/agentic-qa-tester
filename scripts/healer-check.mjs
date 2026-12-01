import { execSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';

const base = process.argv[2] ?? 'HEAD';
const diff = execSync(`git diff -U0 ${base} -- tests`, { encoding: 'utf8' });

const files = {};
let current = null;
for (const line of diff.split('\n')) {
  if (line.startsWith('+++ b/')) {
    current = line.slice(6);
    files[current] = { removed: [], added: [] };
  } else if (current && line.startsWith('-') && !line.startsWith('---')) {
    files[current].removed.push(line.slice(1));
  } else if (current && line.startsWith('+') && !line.startsWith('+++')) {
    files[current].added.push(line.slice(1));
  }
}

const matchers = (lines) =>
  lines
    .flatMap((l) => [...l.matchAll(/(\.not)?\.(to[A-Z]\w*)\(([^)]*)\)/g)].map((m) => `${m[1] ?? ''}.${m[2]}(${m[3].trim()})`))
    .sort()
    .join(' | ');
const expects = (lines) => lines.filter((l) => l.includes('expect(')).length;
const risky = [
  [/test\.(fixme|skip)/, 'test marked fixme/skip'],
  [/force:\s*true/, 'force: true added'],
  [/\.(first|last|nth)\(/, 'first/last/nth selector added'],
  [/timeout/i, 'timeout changed'],
];

const out = ['# Healer change review', '', `Compared against: ${base}`, ''];
const names = Object.keys(files);
if (names.length === 0) out.push('No changes in tests/.');

for (const f of names) {
  const { removed, added } = files[f];
  const reasons = [];
  if (matchers(removed) !== matchers(added)) reasons.push('expected values or matchers changed');
  if (expects(added) < expects(removed)) reasons.push('assertions removed');
  for (const [re, label] of risky) {
    if (added.some((l) => re.test(l)) && !removed.some((l) => re.test(l))) reasons.push(label);
  }
  const verdict = reasons.length ? 'NEEDS HUMAN REVIEW' : 'SELECTOR REPAIR';
  out.push(`## ${f}`, '', `**${verdict}**${reasons.length ? ': ' + reasons.join('; ') : ' (locators or waits changed, assertions identical)'}`, '');
  out.push('```diff', ...removed.map((l) => '-' + l), ...added.map((l) => '+' + l), '```', '');
}

mkdirSync('reports', { recursive: true });
writeFileSync('reports/healer-review.md', out.join('\n'));
console.log(out.join('\n'));