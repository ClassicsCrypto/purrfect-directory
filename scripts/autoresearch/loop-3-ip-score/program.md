# Loop 3: IP Score Metric Calibration

## Target
File: scripts/leaderboard/compute-ip-scores.ts
Mutate: The IP_METRIC_WEIGHTS object in src/lib/scoring.ts

## Reference Ranking (ground truth)
Top tier (must appear in top 15): CryptoPunks, BAYC, Azuki, Pudgy Penguins, Milady, Nouns, Art Blocks, DeGods
Low tier (must NOT appear in top 15): Any project with <50 active holders

## Scoring Function
1. Recompute ips.json
2. top_tier_in_top15 = count of reference top-tier projects in top 15 / 8
3. score = top_tier_in_top15 × 100

## Stopping Criteria
50 iterations OR score >= 80

## Log Format (results.tsv)
iteration	score	top_tier_count	weights_json	timestamp
