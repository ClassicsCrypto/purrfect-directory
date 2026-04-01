import { Metadata } from 'next'

export function generateListingMetadata(entry: any, category: string): Metadata {
  const categoryName = category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  const title = `${entry.name} Review 2026 — Fees, Features & ${categoryName} Comparison | purrfect.directory`
  const description = entry.description || entry.enriched_description || `Comprehensive review of ${entry.name} including fees, features, supported chains, and comparisons with other ${categoryName.toLowerCase()}.`

  return {
    title,
    description: description.slice(0, 160),
    openGraph: {
      title,
      description: description.slice(0, 160),
      url: `https://purrfect.directory/directory/${category}/${entry.slug}`,
      siteName: 'purrfect.directory',
      images: [
        {
          url: `/api/og?listing=${entry.slug}`,
          width: 1200,
          height: 630,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: description.slice(0, 160),
      images: [`/api/og?listing=${entry.slug}`],
    },
  }
}

export function generateComparisonMetadata(a: any, b: any): Metadata {
  const title = `${a.name} vs ${b.name} (2026): Comparison | purrfect.directory`
  const description = `Compare ${a.name} and ${b.name} side-by-side: fees, features, supported chains, and more.`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://purrfect.directory/compare/${a.slug}-vs-${b.slug}`,
      siteName: 'purrfect.directory',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export function generateListingJsonLd(entry: any, category: string): object {
  const baseSchema = {
    '@context': 'https://schema.org',
    name: entry.name,
    description: entry.description || entry.enriched_description,
    url: entry.url,
  }

  // Category-specific schemas
  switch (category) {
    case 'exchanges':
      return {
        ...baseSchema,
        '@type': 'FinancialService',
        serviceType: entry.type === 'DEX' ? 'Decentralized Exchange' : 'Cryptocurrency Exchange',
      }

    case 'games':
      return {
        ...baseSchema,
        '@type': 'VideoGame',
        genre: entry.type || 'Blockchain Game',
      }

    case 'events':
      return {
        ...baseSchema,
        '@type': 'Event',
        location: entry.location,
        startDate: entry.date,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      }

    default:
      return {
        ...baseSchema,
        '@type': 'SoftwareApplication',
        applicationCategory: category,
      }
  }
}
