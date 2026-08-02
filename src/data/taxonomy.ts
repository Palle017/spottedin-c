export type Category = {
  slug: string
  label: string
  queryHint: string
  description: string
}

export const INDIAN_CATEGORIES: Category[] = [
  {
    slug: 'sarees',
    label: 'Sarees',
    queryHint: 'saree,anarkali,saree',
    description: 'Classic sari and occasion saree listings.',
  },
  {
    slug: 'lehengas',
    label: 'Lehengas',
    queryHint: 'lehenga,ghagra,lehengah',
    description: 'Festive lehenga sets and wedding-ready silhouettes.',
  },
  {
    slug: 'salwar-and-anarkali',
    label: 'Sharara, Salwar & Anarkali',
    queryHint: 'sharara,gharara,salwar,anarkali,kurtis',
    description: 'Festive sharara and gharara sets alongside day and event-ready salwar and Anarkali styles.',
  },
  {
    slug: 'kurtas',
    label: 'Kurtas',
    queryHint: 'kurta,kurtas',
    description: 'Casual and formal kurtas, with regular and festive silhouettes.',
  },
  {
    slug: 'sherwanis',
    label: 'Sherwanis',
    queryHint: 'sherwani',
    description: 'Sherwani and traditional menswear occasion pieces.',
  },
  {
    slug: 'designer-fashion',
    label: 'Designer Fashion',
    queryHint: 'designer',
    description: 'Designer labels, editorial pieces, and limited edits.',
  },
  {
    slug: 'bridal-clothing',
    label: 'Bridal Clothing',
    queryHint: 'bridal,bride',
    description: 'Bridal and pre-wedding looks for reuse and resale.',
  },
  {
    slug: 'wedding-wear',
    label: 'Wedding Wear',
    queryHint: 'wedding,party',
    description: 'Party and wedding-ready looks for formal events.',
  },
]

export function normalizeCategory(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

export function categoryLabelFor(value: string): string {
  const key = normalizeCategory(value)
  const match = INDIAN_CATEGORIES.find((c) => c.slug === key)
  return match?.label ?? 'Category'
}

export function isKnownCategory(value: string): boolean {
  if (!value) return false
  return INDIAN_CATEGORIES.some((category) => category.slug === normalizeCategory(value))
}
