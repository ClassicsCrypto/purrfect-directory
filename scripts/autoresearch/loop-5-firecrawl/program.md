# Loop 5: FireCrawl Extraction Tuner

## Target
File: scripts/pipeline/step-4-enrich.ts
Mutate: The extraction prompt in the enrichWithLLM call

## Test Set (15 URLs with known ground truth)
uniswap.org: chains=[ethereum,arbitrum,optimism,polygon,base], audited=true, hasToken=true
opensea.io: chains=[ethereum,polygon,solana], hasToken=false
aave.com: chains=[ethereum,polygon,avalanche], audited=true, hasToken=true, tvl=~15B
compound.finance: chains=[ethereum], audited=true, hasToken=true
curve.fi: chains=[ethereum,polygon,avalanche,arbitrum], audited=true, hasToken=true
dune.com: chains=[], hasToken=false, openSource=false
nansen.ai: chains=[], hasToken=false
zapper.xyz: chains=[ethereum,polygon,arbitrum,optimism], hasToken=false
metamask.io: chains=[ethereum], hasToken=false, openSource=true
rainbow.me: chains=[ethereum], hasToken=false
hardhat.org: chains=[], openSource=true, hasToken=false
openzeppelin.com: chains=[], openSource=true, audited=false
chainlink.com: chains=[ethereum,polygon,bsc,avalanche], hasToken=true
thegraph.com: chains=[ethereum], hasToken=true, openSource=true
arbitrum.io: chains=[ethereum], hasToken=true

## Scoring Function
For each test entry: count correctly extracted fields / total verifiable fields
score = mean across all 15 entries × 100

## Stopping Criteria
30 iterations OR score >= 85

## Log Format (results.tsv)
iteration	score	worst_url	best_url	timestamp
