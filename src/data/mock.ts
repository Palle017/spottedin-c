export type Listing = {
  id: string
  brand: string
  size: string
  price: number
  originalPrice?: number
  category?: string
  likes: number
  img: string
  sellerId?: string
  sellerHandle?: string
  sellerName?: string
  sellerBio?: string
  sellerRating?: number | null
  sellerSales?: number | null
  status?: 'live' | 'sold'
}

export const user = { name: 'Manasa', handle: 'manasa', initials: 'MP' }

export const listings: Listing[] = [
  {
    id: '1',
    brand: "Levi's",
    size: 'M',
    price: 1299,
    likes: 42,
    img: 'https://picsum.photos/seed/spotted-1/600/600',
    category: 'sarees',
  },
  {
    id: '2',
    brand: 'Nike',
    size: 'L',
    price: 2499,
    originalPrice: 3499,
    likes: 67,
    img: 'https://picsum.photos/seed/spotted-2/600/600',
    category: 'wedding-wear',
  },
  {
    id: '3',
    brand: 'Zara',
    size: 'S',
    price: 899,
    likes: 12,
    img: 'https://picsum.photos/seed/spotted-3/600/600',
    category: 'designer-fashion',
  },
  {
    id: '4',
    brand: 'H&M',
    size: 'XL',
    price: 599,
    likes: 8,
    img: 'https://picsum.photos/seed/spotted-4/600/600',
    category: 'lehengas',
  },
  {
    id: '5',
    brand: 'Carhartt',
    size: 'M',
    price: 3299,
    likes: 55,
    img: 'https://picsum.photos/seed/spotted-5/600/600',
    category: 'kurtas',
  },
  {
    id: '6',
    brand: 'Polo Ralph Lauren',
    size: 'L',
    price: 2199,
    originalPrice: 3999,
    likes: 80,
    img: 'https://picsum.photos/seed/spotted-6/600/600',
    category: 'bridal-clothing',
  },
  {
    id: '7',
    brand: 'FabIndia',
    size: 'S',
    price: 799,
    likes: 15,
    img: 'https://picsum.photos/seed/spotted-7/600/600',
    category: 'sherwanis',
  },
  {
    id: '8',
    brand: 'Adidas',
    size: 'M',
    price: 1899,
    likes: 34,
    img: 'https://picsum.photos/seed/spotted-8/600/600',
    category: 'salwar-and-anarkali',
  },
  {
    id: '9',
    brand: "Levi's",
    size: 'XL',
    price: 1599,
    likes: 21,
    img: 'https://picsum.photos/seed/spotted-9/600/600',
    category: 'wedding-wear',
  },
  {
    id: '10',
    brand: 'Nike',
    size: 'S',
    price: 4999,
    originalPrice: 6499,
    likes: 74,
    img: 'https://picsum.photos/seed/spotted-10/600/600',
    category: 'designer-fashion',
  },
  {
    id: '11',
    brand: 'Zara',
    size: 'M',
    price: 1099,
    likes: 9,
    img: 'https://picsum.photos/seed/spotted-11/600/600',
    category: 'lehengas',
  },
  {
    id: '12',
    brand: 'H&M',
    size: 'L',
    price: 449,
    likes: 5,
    img: 'https://picsum.photos/seed/spotted-12/600/600',
    category: 'sarees',
  },
  {
    id: '13',
    brand: 'Carhartt',
    size: 'XL',
    price: 2899,
    likes: 47,
    img: 'https://picsum.photos/seed/spotted-13/600/600',
    category: 'sherwanis',
  },
  {
    id: '14',
    brand: 'Polo Ralph Lauren',
    size: 'S',
    price: 1799,
    likes: 29,
    img: 'https://picsum.photos/seed/spotted-14/600/600',
    category: 'bridal-clothing',
  },
  {
    id: '15',
    brand: 'FabIndia',
    size: 'M',
    price: 399,
    likes: 6,
    img: 'https://picsum.photos/seed/spotted-15/600/600',
    category: 'kurtas',
  },
  {
    id: '16',
    brand: 'Adidas',
    size: 'XL',
    price: 2299,
    originalPrice: 2999,
    likes: 38,
    img: 'https://picsum.photos/seed/spotted-16/600/600',
    category: 'designer-fashion',
  },
]

export const myListings: Listing[] = [
  {
    id: 'my-1',
    brand: "Levi's",
    size: 'M',
    price: 1499,
    likes: 18,
    img: 'https://picsum.photos/seed/spotted-my-1/600/600',
    category: 'sarees',
  },
  {
    id: 'my-2',
    brand: 'Zara',
    size: 'S',
    price: 999,
    likes: 6,
    img: 'https://picsum.photos/seed/spotted-my-2/600/600',
    category: 'kurtas',
  },
  {
    id: 'my-3',
    brand: 'Adidas',
    size: 'L',
    price: 1799,
    originalPrice: 2499,
    likes: 23,
    img: 'https://picsum.photos/seed/spotted-my-3/600/600',
    category: 'wedding-wear',
  },
  {
    id: 'my-4',
    brand: 'FabIndia',
    size: 'M',
    price: 699,
    likes: 4,
    img: 'https://picsum.photos/seed/spotted-my-4/600/600',
    category: 'salwar-and-anarkali',
  },
]

export const mySold: Listing[] = [
  {
    id: 'sold-1',
    brand: 'Nike',
    size: 'L',
    price: 2199,
    likes: 31,
    img: 'https://picsum.photos/seed/spotted-sold-1/600/600',
    category: 'designer-fashion',
  },
  {
    id: 'sold-2',
    brand: 'Carhartt',
    size: 'XL',
    price: 2799,
    likes: 19,
    img: 'https://picsum.photos/seed/spotted-sold-2/600/600',
    category: 'sherwanis',
  },
]
