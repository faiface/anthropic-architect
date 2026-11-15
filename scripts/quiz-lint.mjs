#!/usr/bin/env node
// Quiz quality lint: detects answer-giveaway patterns in lesson quizzes (MDX)
// and the practice-exam bank (TS).
//
//   node scripts/quiz-lint.mjs                 # all lessons + bank
//   node scripts/quiz-lint.mjs path/to/file…   # specific files
//
// Reports, for single-answer items: how often the correct option is the
// strictly longest, the average correct/distractor length ratio, and the
// distribution of correct positions. Lists the worst items per file.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.(mdx|ts)$/.test(p)) out.push(p)
  }
  return out
}

const files = process.argv.length > 2 ? process.argv.slice(2) : [...walk('src/lessons'), ...walk('src/exam/bank')]

/** Split a file into question chunks, then into option chunks. */
function questionsOf(src, file) {
  const chunks = file.endsWith('.mdx')
    ? src.split(/<Quiz\b/).slice(1).map((c) => c.split(/\/>\s*\n/)[0])
    : src.split(/\bid:\s*['"`]/).slice(1)
  const qs = []
  for (const chunk of chunks) {
    const label = file.endsWith('.ts') ? chunk.slice(0, chunk.search(/['"`]/)) : (chunk.match(/question=\s*"([^"]{0,60})/)?.[1] ?? '?')
    const parts = chunk.split(/\btext:\s*/).slice(1)
    const opts = parts.map((p) => {
      const q = p[0]
      let i = 1
      while (i < p.length && !(p[i] === q && p[i - 1] !== '\\')) i++
      return { text: p.slice(1, i), correct: /correct:\s*true/.test(p.slice(i)) }
    })
    if (opts.length >= 2) qs.push({ label, opts })
  }
  return qs
}

let total = 0, longest = 0, ratioSum = 0
const pos = {}
const report = []
for (const f of files) {
  const qs = questionsOf(readFileSync(f, 'utf8'), f)
  let fTotal = 0, fLongest = 0
  const worst = []
  for (const q of qs) {
    const correct = q.opts.filter((o) => o.correct)
    if (correct.length !== 1) continue
    const c = correct[0].text.length
    const others = q.opts.filter((o) => !o.correct).map((o) => o.text.length)
    const avg = others.reduce((a, b) => a + b, 0) / others.length
    const isLongest = c > Math.max(...others)
    const ratio = c / avg
    total++, fTotal++
    ratioSum += ratio
    if (isLongest) longest++, fLongest++
    const p = String.fromCharCode(65 + q.opts.findIndex((o) => o.correct))
    pos[p] = (pos[p] ?? 0) + 1
    if (ratio > 1.4) worst.push(`${q.label.trim()} (×${ratio.toFixed(1)})`)
  }
  if (fTotal) report.push({ f, fTotal, fLongest, worst })
}

for (const r of report) {
  const flag = r.fLongest / r.fTotal > 0.4 ? '✗' : '✓'
  console.log(`${flag} ${r.f}: correct is longest in ${r.fLongest}/${r.fTotal}`)
  for (const w of r.worst.slice(0, 8)) console.log(`    long correct: ${w}`)
}
console.log('\nSingle-answer items:', total)
console.log(`Correct option strictly longest: ${longest} (${Math.round((100 * longest) / Math.max(total, 1))}%; target ≤ 30%)`)
console.log(`Avg correct/distractor length ratio: ${(ratioSum / Math.max(total, 1)).toFixed(2)} (target ≈ 1.0)`)
console.log('Correct positions:', pos)
