export type Watch = {
  id: string
  name: string
  collection: string
  category: 'Chronograph' | 'Skeleton' | 'Dress' | 'Diver' | 'Tourbillon'
  price: number
  image: string
  movement: string
  caseMaterial: string
  caseSize: string
  waterResistance: string
  powerReserve: string
  tagline: string
}

export const watches: Watch[] = [
  {
    id: 'aurum-chrono',
    name: 'Aurum Chronograph',
    collection: 'Aurum',
    category: 'Chronograph',
    price: 48500,
    image: '/watches/watch-gold-chrono.png',
    movement: 'Automatic Caliber CH-7',
    caseMaterial: '18K Yellow Gold',
    caseSize: '41 mm',
    waterResistance: '100 m',
    powerReserve: '72 hours',
    tagline: 'Precision measured in heartbeats.',
  },
  {
    id: 'spectre-skeleton',
    name: 'Spectre Skeleton',
    collection: 'Spectre',
    category: 'Skeleton',
    price: 62900,
    image: '/watches/watch-platinum-skeleton.png',
    movement: 'Manual Skeleton SK-9',
    caseMaterial: '950 Platinum',
    caseSize: '40 mm',
    waterResistance: '50 m',
    powerReserve: '90 hours',
    tagline: 'The soul of mechanics, unveiled.',
  },
  {
    id: 'luna-moonphase',
    name: 'Luna Moonphase',
    collection: 'Luna',
    category: 'Dress',
    price: 39800,
    image: '/watches/watch-rose-moon.png',
    movement: 'Automatic Caliber MP-4',
    caseMaterial: '18K Rose Gold',
    caseSize: '39 mm',
    waterResistance: '30 m',
    powerReserve: '65 hours',
    tagline: 'Celestial poetry on your wrist.',
  },
  {
    id: 'abyss-diver',
    name: 'Abyss Diver',
    collection: 'Abyss',
    category: 'Diver',
    price: 34200,
    image: '/watches/watch-diver.png',
    movement: 'Automatic Caliber DV-5',
    caseMaterial: 'Steel & Gold',
    caseSize: '43 mm',
    waterResistance: '600 m',
    powerReserve: '70 hours',
    tagline: 'Conquer the depths in style.',
  },
  {
    id: 'infinity-tourbillon',
    name: 'Infinity Tourbillon',
    collection: 'Infinity',
    category: 'Tourbillon',
    price: 289000,
    image: '/watches/watch-tourbillon.png',
    movement: 'Flying Tourbillon TB-1',
    caseMaterial: 'Rose Gold & Titanium',
    caseSize: '42 mm',
    waterResistance: '50 m',
    powerReserve: '100 hours',
    tagline: 'Gravity defied, time perfected.',
  },
  {
    id: 'heritage-classic',
    name: 'Heritage Classic',
    collection: 'Heritage',
    category: 'Dress',
    price: 27600,
    image: '/watches/watch-classic.png',
    movement: 'Manual Caliber CL-2',
    caseMaterial: '18K Yellow Gold',
    caseSize: '38 mm',
    waterResistance: '30 m',
    powerReserve: '48 hours',
    tagline: 'Timeless elegance, eternally refined.',
  },
]

export const categories = [
  'All',
  'Chronograph',
  'Skeleton',
  'Dress',
  'Diver',
  'Tourbillon',
] as const

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}
