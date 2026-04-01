# Loop 1: Enrichment Prompt Optimizer

## Target
File: scripts/pipeline/step-2-normalize.ts
Mutate: The system prompt string inside the normalizeWithLLM function call

## Off-limits
API call logic, error handling, file I/O, rate limiting code

## Scoring Function
1. Run step-2-normalize.ts against data/seed/exchanges.json (15 entries test set)
2. Count filled fields per entry: name, slug, description, url, chains, tags
3. field_fill_rate = total_filled / (entries × 6 fields)
4. score = field_fill_rate × 100

## Mutation Strategies
1. Add JSON schema example to prompt
2. Add chain name normalization examples
3. Reorder instructions (task first vs schema first)
4. Add negative examples
5. Be more/less verbose

## Stopping Criteria
50 iterations OR score >= 92

## Log Format (results.tsv)
iteration	score	mutation_description	timestamp
