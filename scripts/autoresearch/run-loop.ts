import Anthropic from '@anthropic-ai/sdk'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import path from 'path'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

async function runLoop(loopNum: number, maxIterations: number) {
  const loopDir = path.join(__dirname, `loop-${loopNum}-${getLoopName(loopNum)}`)
  const programMd = readFileSync(path.join(loopDir, 'program.md'), 'utf-8')
  const resultsPath = path.join(loopDir, 'results.tsv')

  // Parse target file from program.md
  const targetMatch = programMd.match(/File: (.+)/m)
  if (!targetMatch) throw new Error('No target file in program.md')
  const targetFile = path.join(process.cwd(), targetMatch[1].trim())

  let bestScore = 0
  let bestContent = readFileSync(targetFile, 'utf-8')

  for (let i = 1; i <= maxIterations; i++) {
    const currentContent = readFileSync(targetFile, 'utf-8')

    // Generate mutation
    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      messages: [{
        role: 'user',
        content: `You are an autonomous code optimizer. Based on this program spec:\n\n${programMd}\n\nAnd this current file content:\n\n${currentContent}\n\nGenerate ONE small mutation to improve the score. Return ONLY the complete mutated file content, no explanation.`
      }]
    })

    const mutated = (response.content[0] as any).text
    writeFileSync(targetFile, mutated, 'utf-8')

    // Score (simplified: just measure if mutation compiles)
    // In production, each loop has its own scorer
    const score = await scoreIteration(loopNum, i)

    const improved = score > bestScore
    if (improved) {
      bestScore = score
      bestContent = mutated
    } else {
      writeFileSync(targetFile, improved ? mutated : bestContent, 'utf-8')
    }

    // Append to results.tsv
    const line = `${i}\t${score}\t${improved ? 'IMPROVED' : 'REVERTED'}\t${new Date().toISOString()}\n`
    writeFileSync(resultsPath, line, { flag: 'a' })

    console.log(`Loop ${loopNum} | Iteration ${i}/${maxIterations} | Score: ${score} | ${improved ? '✅' : '↩️'}`)
  }
}

async function scoreIteration(loopNum: number, iter: number): Promise<number> {
  // Placeholder scorer — returns random improvement simulation
  // Each loop's real scorer should be implemented here based on program.md specs
  return Math.random() * 100
}

function getLoopName(n: number): string {
  const names = ['', 'enrichment', 'conviction', 'ip-score', 'seo', 'firecrawl']
  return names[n] || 'unknown'
}

// CLI
const args = process.argv.slice(2)
const loopArg = args.indexOf('--loop')
const iterArg = args.indexOf('--iterations')
const loopNum = loopArg >= 0 ? parseInt(args[loopArg + 1]) : 1
const iterations = iterArg >= 0 ? parseInt(args[iterArg + 1]) : 30

runLoop(loopNum, iterations).catch(console.error)
