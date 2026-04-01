# Loop 2: Conviction Score Weight Tuner

## Target
File: src/lib/scoring.ts
Mutate: The COLLECTOR_WEIGHTS object values

## Constraints
- All weights must sum to exactly 1.0
- Each weight: 0.05 to 0.40
- Mutate one weight ±0.05 per iteration, redistribute remainder proportionally

## Scoring Function
1. Recompute conviction scores for all wallets in data/leaderboard/collectors.json
2. rank_stability: Spearman correlation vs current ordering
3. legend_cluster: % of (never_sold=true AND has ENS AND has Twitter) wallets in top 500
4. score = (rank_stability × 0.6 + legend_cluster × 0.4) × 100

## Stopping Criteria
50 iterations OR score >= 85

## Log Format (results.tsv)
iteration	score	rank_stability	legend_cluster	weights_json	timestamp
