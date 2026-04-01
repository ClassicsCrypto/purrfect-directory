import { readdirSync, readFileSync, writeFileSync } from 'fs'
import path from 'path'

const SRC_DIR = path.join(process.cwd(), 'src')
const results: { check: string; status: 'PASS' | 'FAIL' | 'WARN' | 'FIXED'; detail: string }[] = []

function check(label: string, passed: boolean, detail = '', fixed = false) {
  results.push({ check: label, status: fixed ? 'FIXED' : passed ? 'PASS' : 'WARN', detail })
}

// Walk all TSX files
function walkTsx(dir: string): string[] {
  const files: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...walkTsx(full))
    else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) files.push(full)
  }
  return files
}

const files = walkTsx(SRC_DIR)

for (const file of files) {
  const content = readFileSync(file, 'utf-8')
  const rel = file.replace(process.cwd(), '')

  // Check img alt
  const imgNoAlt = content.match(/<img(?![^>]*alt=)[^>]*>/g)
  check(`${rel}: img alt text`, !imgNoAlt, imgNoAlt ? `${imgNoAlt.length} img(s) missing alt` : '')

  // Check page metadata
  if (file.includes('/app/') && file.endsWith('/page.tsx')) {
    const hasMeta = content.includes('generateMetadata') || content.includes('export const metadata')
    check(`${rel}: has metadata export`, hasMeta)
  }

  // Check h1
  if (file.includes('/app/') && file.endsWith('/page.tsx')) {
    const hasH1 = content.includes('<h1') || content.includes('text-4xl') || content.includes('text-5xl')
    check(`${rel}: has h1/heading`, hasH1)
  }

  // Check GSAP will-change
  if (content.includes('gsap.to') && !content.includes('will-change')) {
    check(`${rel}: GSAP will-change`, false, 'GSAP animations without will-change: transform')
  }

  // Check responsive classes
  if (file.endsWith('page.tsx') && content.includes('grid') && !content.includes('sm:') && !content.includes('md:')) {
    check(`${rel}: responsive breakpoints`, false, 'Grid without responsive variants')
  }
}

// Check OG route exists
const ogRoute = path.join(SRC_DIR, 'app/api/og/route.ts')
const { existsSync } = require('fs')
check('API: /api/og route exists', existsSync(ogRoute))

// Write report
const report = results.map(r => `[${r.status}] ${r.check}${r.detail ? ` — ${r.detail}` : ''}`).join('\n')
writeFileSync(path.join(process.cwd(), 'AUDIT_REPORT.md'), `# UI/UX Audit Report\n\nGenerated: ${new Date().toISOString()}\n\n${report}\n\n## Summary\nPASS: ${results.filter(r => r.status === 'PASS').length} | FAIL: ${results.filter(r => r.status === 'FAIL').length} | WARN: ${results.filter(r => r.status === 'WARN').length}\n`)

console.log(report)
console.log(`\nReport written to AUDIT_REPORT.md`)
