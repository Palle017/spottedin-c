export type ListingMeasurement = {
  label: string
  value: string
}

export type ListingDetails = {
  imageAlt: string
  description: string
  condition: string
  includedPieces: string[]
  measurements: ListingMeasurement[]
  fabric: string
  lining?: string
  closure?: string
  alterations: string
  shipsFrom: string
  occasion: string[]
  region?: string
  technique: string[]
  provenance: string
  flaws: string
}

export type Listing = {
  id: string
  brand: string
  size: string
  price: number
  originalPrice?: number
  priceUsd?: number
  originalPriceUsd?: number
  category?: string
  likes: number
  img: string
  details?: ListingDetails
  sellerId?: string
  sellerHandle?: string
  sellerName?: string
  sellerBio?: string
  sellerRating?: number | null
  sellerSales?: number | null
  status?: 'live' | 'sold'
  sample?: boolean
}

export const user = { name: 'Manasa', handle: 'manasa', initials: 'MP' }

export const listings: Listing[] = [
  {
    id: 'sample-kanjeevaram-ruby',
    sample: true,
    brand: 'Ruby Kanjeevaram silk saree',
    size: 'One size',
    price: 16900,
    originalPrice: 30000,
    priceUsd: 195,
    originalPriceUsd: 345,
    likes: 42,
    img: '/images/catalog/kanjeevaram-ruby.webp',
    category: 'sarees',
    sellerHandle: 'heritagecloset',
    sellerName: 'Heritage Closet',
    sellerBio: 'Regional sarees and handloom pieces from a family wardrobe in New Jersey.',
    sellerRating: 4.9,
    sellerSales: 18,
    details: {
      imageAlt: 'Ruby red Kanjeevaram-style silk saree with broad gold zari border and green blouse piece',
      description:
        'Ruby silk saree with a broad antique-gold temple border and contrasting emerald blouse piece. A polished wedding or temple-occasion piece with the full pallu shown in the listing photo.',
      condition: 'Excellent — worn twice',
      includedPieces: ['6.2 yd saree', 'Uncut emerald blouse piece'],
      measurements: [
        { label: 'Saree length', value: '6.2 yd / 5.7 m' },
        { label: 'Saree width', value: '45 in / 114 cm' },
        { label: 'Blouse piece', value: '31 in / 79 cm, uncut' },
      ],
      fabric: 'Silk with zari border (seller-described)',
      closure: 'Unstitched saree and blouse piece',
      alterations: 'None; blouse piece remains uncut',
      shipsFrom: 'Edison, New Jersey, United States',
      occasion: ['Wedding guest', 'Temple ceremony', 'Festive'],
      region: 'Tamil Nadu',
      technique: ['Kanjeevaram-style weave', 'Zari border'],
      provenance: 'Seller-described; no Silk Mark or original invoice supplied',
      flaws: 'Light storage creasing; no stains, pulls or visible zari damage reported',
    },
  },
  {
    id: 'sample-banarasi-lehenga-navy',
    sample: true,
    brand: 'Navy Banarasi brocade lehenga set',
    size: 'M',
    price: 22900,
    originalPrice: 43000,
    priceUsd: 265,
    originalPriceUsd: 495,
    likes: 67,
    img: '/images/catalog/banarasi-lehenga-navy.webp',
    category: 'lehengas',
    sellerHandle: 'shaadirewear',
    sellerName: 'Shaadi Rewear',
    sellerBio: 'Wedding outfits worn once, measured carefully and ready to ship from Texas.',
    sellerRating: 4.8,
    sellerSales: 24,
    details: {
      imageAlt: 'Midnight navy lehenga, cropped blouse and sheer dupatta with antique-gold brocade motifs',
      description:
        'Three-piece midnight-blue lehenga set with dense antique-gold floral brocade and a sheer bordered dupatta. The skirt has enough seam allowance for a small waist adjustment.',
      condition: 'Like new — worn once for a sangeet',
      includedPieces: ['Brocade lehenga skirt', 'Short-sleeve choli', 'Sheer bordered dupatta'],
      measurements: [
        { label: 'Blouse bust', value: '38 in / 97 cm' },
        { label: 'Blouse waist', value: '32 in / 81 cm' },
        { label: 'Skirt waist', value: '30–34 in / 76–86 cm' },
        { label: 'Skirt length', value: '42 in / 107 cm' },
      ],
      fabric: 'Banarasi-style silk brocade and soft net dupatta (seller-described)',
      lining: 'Full cotton-blend skirt lining',
      closure: 'Side zip and drawstring skirt; back zip blouse',
      alterations: 'Blouse sides taken in 1 in; approximately 1.5 in seam allowance remains',
      shipsFrom: 'Plano, Texas, United States',
      occasion: ['Sangeet', 'Wedding guest', 'Reception'],
      region: 'North Indian occasionwear',
      technique: ['Brocade weave', 'Zari-style motifs'],
      provenance: 'Seller-described; designer and weaving origin not authenticated',
      flaws: 'One faint makeup mark inside the blouse collar; not visible when worn',
    },
  },
  {
    id: 'sample-chikankari-kurta-ivory',
    sample: true,
    brand: 'Ivory chikankari cotton kurta set',
    size: 'M',
    price: 4900,
    originalPrice: 8900,
    priceUsd: 56,
    originalPriceUsd: 102,
    likes: 31,
    img: '/images/catalog/chikankari-kurta-ivory.webp',
    category: 'kurtas',
    sellerHandle: 'everydaydesi',
    sellerName: 'Everyday Desi',
    sellerBio: 'Lightweight Indian clothes for work, puja and low-key celebrations.',
    sellerRating: 5,
    sellerSales: 11,
    details: {
      imageAlt: 'Ivory cotton kurta, tapered pants and dupatta with white tonal chikankari-style embroidery',
      description:
        'Breathable ivory three-piece kurta set with tonal floral embroidery. Easy to repeat for summer gatherings, puja or work rather than saving it for one formal event.',
      condition: 'Excellent — worn three times',
      includedPieces: ['Long kurta', 'Tapered pants', 'Lightweight dupatta'],
      measurements: [
        { label: 'Kurta bust', value: '38 in / 97 cm' },
        { label: 'Kurta length', value: '44 in / 112 cm' },
        { label: 'Pant waist', value: '28–34 in / 71–86 cm, elastic' },
        { label: 'Sleeve', value: '18 in / 46 cm' },
      ],
      fabric: 'Cotton blend with tonal embroidery',
      lining: 'Kurta body lined; sleeves unlined',
      closure: 'Pull-on kurta; elastic-waist pants',
      alterations: 'None',
      shipsFrom: 'Fremont, California, United States',
      occasion: ['Everyday', 'Puja', 'Summer gathering'],
      region: 'Lucknow-inspired',
      technique: ['Chikankari-style embroidery'],
      provenance: 'Machine versus hand embroidery has not been authenticated',
      flaws: 'No stains or holes; minor wash softening consistent with light wear',
    },
  },
  {
    id: 'sample-sherwani-forest',
    sample: true,
    brand: 'Forest green raw-silk sherwani set',
    size: '40R',
    price: 15900,
    originalPrice: 36000,
    priceUsd: 183,
    originalPriceUsd: 414,
    likes: 38,
    img: '/images/catalog/sherwani-forest.webp',
    category: 'sherwanis',
    sellerHandle: 'menswearagain',
    sellerName: 'Menswear Again',
    sellerBio: 'Measured Indian menswear for weddings, Diwali and family events.',
    sellerRating: 4.7,
    sellerSales: 15,
    details: {
      imageAlt: 'Deep forest green raw-silk sherwani with tonal embroidery, brass buttons and ivory churidar',
      description:
        'Structured forest-green sherwani with understated tonal embroidery and antique-brass buttons. Sold with the original ivory churidar so the outfit is event-ready.',
      condition: 'Like new — worn once',
      includedPieces: ['Sherwani coat', 'Ivory churidar trousers'],
      measurements: [
        { label: 'Garment chest', value: '42 in / 107 cm' },
        { label: 'Shoulder', value: '18.5 in / 47 cm' },
        { label: 'Sleeve', value: '25.5 in / 65 cm' },
        { label: 'Coat length', value: '43 in / 109 cm' },
        { label: 'Trouser waist', value: '32–36 in / 81–91 cm' },
      ],
      fabric: 'Raw-silk blend with tonal thread embroidery',
      lining: 'Fully lined sherwani',
      closure: 'Front button coat; drawstring churidar',
      alterations: 'Sleeves shortened 0.5 in; 1 in can be let back out',
      shipsFrom: 'Jersey City, New Jersey, United States',
      occasion: ['Groom', 'Groomsman', 'Wedding guest'],
      region: 'North Indian formalwear',
      technique: ['Tonal thread embroidery'],
      provenance: 'Seller-described fabric; no original receipt supplied',
      flaws: 'Small loose thread near the lowest button; no stains or tears',
    },
  },
  {
    id: 'sample-prestitched-saree-teal',
    sample: true,
    brand: 'Teal ready-to-wear pre-draped saree',
    size: 'US 16 / XXL',
    price: 7500,
    originalPrice: 14000,
    priceUsd: 86,
    originalPriceUsd: 161,
    likes: 54,
    img: '/images/catalog/prestitched-saree-teal.webp',
    category: 'sarees',
    sellerHandle: 'everydaydesi',
    sellerName: 'Everyday Desi',
    sellerBio: 'Lightweight Indian clothes for work, puja and low-key celebrations.',
    sellerRating: 5,
    sellerSales: 11,
    details: {
      imageAlt: 'Teal pre-draped georgette saree with sewn pleats and matching short-sleeve blouse on a curvy dress form',
      description:
        'Ready-to-wear teal saree with sewn pleats and a lightly shaped pallu. A practical option for a first-time saree wearer or anyone who wants a five-minute drape.',
      condition: 'Excellent — worn once',
      includedPieces: ['Pre-draped saree', 'Stitched short-sleeve blouse'],
      measurements: [
        { label: 'Saree waist', value: '38–42 in / 97–107 cm' },
        { label: 'Blouse bust', value: '46 in / 117 cm' },
        { label: 'Blouse waist', value: '40 in / 102 cm' },
        { label: 'Skirt length', value: '41 in / 104 cm' },
      ],
      fabric: 'Georgette with narrow metallic edge',
      lining: 'Saree skirt lined to knee',
      closure: 'Hooked waistband with hidden side zip',
      alterations: 'Blouse darts adjusted; 1 in total seam allowance remains',
      shipsFrom: 'Fremont, California, United States',
      occasion: ['Wedding guest', 'Cocktail', 'First-time saree'],
      region: 'Contemporary ready-to-wear',
      technique: ['Pre-stitched pleats', 'Sized waistband'],
      provenance: 'Construction and fabric are seller-described',
      flaws: 'No visible flaws reported',
    },
  },
  {
    id: 'sample-sharara-marigold',
    sample: true,
    brand: 'Marigold mirror-work sharara set',
    size: 'L',
    price: 9900,
    originalPrice: 18000,
    priceUsd: 114,
    originalPriceUsd: 207,
    likes: 46,
    img: '/images/catalog/sharara-marigold.webp',
    category: 'salwar-and-anarkali',
    sellerHandle: 'shaadirewear',
    sellerName: 'Shaadi Rewear',
    sellerBio: 'Wedding outfits worn once, measured carefully and ready to ship from Texas.',
    sellerRating: 4.8,
    sellerSales: 24,
    details: {
      imageAlt: 'Marigold yellow mirror-work kurti and flared sharara pants with hot-pink bandhani dupatta',
      description:
        'Bright marigold sharara set with small mirror accents and a contrasting hot-pink bandhani dupatta. The wide flared trousers move well for mehndi or sangeet dancing.',
      condition: 'Like new — worn once',
      includedPieces: ['Mirror-work kurti', 'Flared sharara pants', 'Bandhani-style dupatta'],
      measurements: [
        { label: 'Kurti bust', value: '40 in / 102 cm' },
        { label: 'Kurti waist', value: '36 in / 91 cm' },
        { label: 'Pant waist', value: '32–38 in / 81–97 cm, elastic back' },
        { label: 'Pant inseam', value: '29 in / 74 cm' },
      ],
      fabric: 'Silk-blend kurti and pants; lightweight georgette dupatta',
      lining: 'Kurti and pants fully lined',
      closure: 'Side zip kurti; elastic-back pants',
      alterations: 'Pant hem shortened 1 in; original hem fabric retained',
      shipsFrom: 'Plano, Texas, United States',
      occasion: ['Mehndi', 'Sangeet', 'Eid'],
      region: 'North Indian festive wear',
      technique: ['Mirror-style embellishment', 'Bandhani-style resist pattern'],
      provenance: 'Technique names are seller-described and not independently authenticated',
      flaws: 'One missing mirror at the lower side seam; shown in the flaw photo',
    },
  },
  {
    id: 'sample-ajrak-kurta-indigo',
    sample: true,
    brand: 'Indigo Ajrakh kurta with Nehru vest',
    size: 'XL / 42',
    price: 6900,
    originalPrice: 13500,
    priceUsd: 79,
    originalPriceUsd: 155,
    likes: 29,
    img: '/images/catalog/ajrak-kurta-indigo.webp',
    category: 'kurtas',
    sellerHandle: 'menswearagain',
    sellerName: 'Menswear Again',
    sellerBio: 'Measured Indian menswear for weddings, Diwali and family events.',
    sellerRating: 4.7,
    sellerSales: 15,
    details: {
      imageAlt: 'Rust and indigo Ajrakh-print cotton kurta with solid indigo Nehru vest and ivory trousers',
      description:
        'Three-piece cotton kurta set with a rust-and-indigo geometric print, solid Nehru vest and ivory pajama trousers. Formal enough for Diwali, comfortable enough to repeat.',
      condition: 'Excellent — worn twice',
      includedPieces: ['Printed kurta', 'Indigo Nehru vest', 'Ivory pajama trousers'],
      measurements: [
        { label: 'Kurta chest', value: '46 in / 117 cm' },
        { label: 'Shoulder', value: '19 in / 48 cm' },
        { label: 'Kurta length', value: '40 in / 102 cm' },
        { label: 'Trouser waist', value: '34–40 in / 86–102 cm' },
      ],
      fabric: 'Cotton kurta and trousers; cotton-linen vest',
      lining: 'Vest fully lined; kurta unlined',
      closure: 'Button vest; pull-on kurta; drawstring trousers',
      alterations: 'None',
      shipsFrom: 'Jersey City, New Jersey, United States',
      occasion: ['Diwali', 'Puja', 'Engagement', 'Smart casual'],
      region: 'Kutch-inspired',
      technique: ['Ajrakh-style block print'],
      provenance: 'Print is seller-described; artisan and natural-dye origin not authenticated',
      flaws: 'Slight natural print variation; no stains, holes or missing buttons',
    },
  },
  {
    id: 'sample-paithani-purple',
    sample: true,
    brand: 'Purple Paithani silk saree',
    size: 'One size',
    price: 18900,
    originalPrice: 34000,
    priceUsd: 217,
    originalPriceUsd: 391,
    likes: 61,
    img: '/images/catalog/paithani-purple.webp',
    category: 'sarees',
    sellerHandle: 'heritagecloset',
    sellerName: 'Heritage Closet',
    sellerBio: 'Regional sarees and handloom pieces from a family wardrobe in New Jersey.',
    sellerRating: 4.9,
    sellerSales: 18,
    details: {
      imageAlt: 'Jewel-purple Paithani-style silk saree with magenta zari border, peacock pallu and blouse piece',
      description:
        'Jewel-purple silk saree with a vivid magenta border and peacock-and-lotus pallu. The statement pallu is shown in full so buyers can inspect the motif placement before purchasing.',
      condition: 'Very good — worn three times',
      includedPieces: ['6.2 yd saree', 'Cut but unstitched magenta blouse piece'],
      measurements: [
        { label: 'Saree length', value: '6.2 yd / 5.7 m' },
        { label: 'Saree width', value: '44 in / 112 cm' },
        { label: 'Blouse piece', value: '30 in / 76 cm, cut but unstitched' },
      ],
      fabric: 'Silk with zari-style woven pallu (seller-described)',
      closure: 'Unstitched saree; blouse piece requires tailoring',
      alterations: 'Fall and pico edging added; blouse piece separated but not stitched',
      shipsFrom: 'Edison, New Jersey, United States',
      occasion: ['Wedding', 'Gudi Padwa', 'Festive'],
      region: 'Maharashtra',
      technique: ['Paithani-style weave', 'Peacock pallu'],
      provenance: 'Seller-described; no weaving certificate or invoice supplied',
      flaws: 'Two small pulls near the inner pleat area; not visible when draped',
    },
  },
]

export const myListings: Listing[] = [
  { ...listings[2], id: 'my-1', sellerHandle: user.handle, sellerName: user.name, likes: 18 },
  { ...listings[4], id: 'my-2', sellerHandle: user.handle, sellerName: user.name, likes: 6 },
  { ...listings[5], id: 'my-3', sellerHandle: user.handle, sellerName: user.name, likes: 23 },
]

export const mySold: Listing[] = [
  { ...listings[0], id: 'sold-1', sellerHandle: user.handle, sellerName: user.name, likes: 31, status: 'sold' },
  { ...listings[6], id: 'sold-2', sellerHandle: user.handle, sellerName: user.name, likes: 19, status: 'sold' },
]
