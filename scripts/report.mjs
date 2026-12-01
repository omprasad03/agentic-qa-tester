import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const input = process.argv[2] ?? 'reports/results.json';
const output = process.argv[3] ?? 'reports/latest.md';
const strip = (s) => s.replace(/\u001b\[[0-9;]*m/g, '');
const data = JSON.parse(readFileSync(input, 'utf8'));

const rows = [];
function walk(suite) {
  for (const spec of suite.specs ?? []) {
    for (const t of spec.tests ?? []) {
      const last = t.results[t.results.length - 1] ?? {};
      rows.push({
        file: spec.file,
        title: spec.title,
        project: t.projectName,
        status: { expected: 'PASS', unexpected: 'FAIL', flaky: 'FLAKY', skipped: 'SKIPPED' }[t.status] ?? t.status,
        seconds: ((last.duration ?? 0) / 1000).toFixed(1),
        error: strip(last.error?.message ?? last.errors?.[0]?.message ?? '').split('\n')[0],
      });
    }
  }
  for (const child of suite.suites ?? []) walk(child);
}
data.suites.forEach(walk);

const count = (s) => rows.filter((r) => r.status === s).length;
const lines = [
  '# Test run report',
  '',
  `Run: ${new Date().toISOString()}`,
  `Total: ${rows.length} | Passed: ${count('PASS')} | Failed: ${count('FAIL')} | Flaky: ${count('FLAKY')} | Skipped: ${count('SKIPPED')}`,
  '',
  '| Test | File | Browser | Result | Seconds |',
  '|---|---|---|---|---|',
  ...rows.map((r) => `| ${r.title} | ${r.file} | ${r.project} | ${r.status} | ${r.seconds} |`),
];
const failures = rows.filter((r) => r.status === 'FAIL');
if (failures.length) {
  lines.push('', '## Failures', '');
  failures.forEach((r) => lines.push(`- **${r.title}**: ${r.error}`));
}
mkdirSync('reports', { recursive: true });
writeFileSync(output, lines.join('\n') + '\n');
console.log(`Report written to ${output}`);