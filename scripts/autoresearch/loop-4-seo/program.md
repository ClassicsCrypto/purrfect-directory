# Loop 4: SEO Description Generator

## Target
File: src/lib/seo.ts
Mutate: The system prompt in generateListingMetadata's description generation

## Test Set
10 entries from data/seed/exchanges.json

## Scoring Function (0-100)
1. keyword_density: primary keyword appears 2-3x in body description (0 or 25 pts)
2. meta_length: description is 150-160 chars (25 pts if exact, scaled down otherwise)
3. readability: estimate reading ease — shorter sentences and common words = higher (0-25)
4. specificity: contains specific numbers/facts from entry data (0-25)
score = sum of 4 components

## Stopping Criteria
30 iterations OR avg score across test set >= 85

## Log Format (results.tsv)
iteration	avg_score	keyword	meta_len	readability	specificity	timestamp
