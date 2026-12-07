export type DishKey =
  | 'hummus' | 'baba' | 'fattoush'
  | 'kebab' | 'kofta' | 'tawook'
  | 'mandi' | 'kabsa' | 'molokhia'
  | 'manakish' | 'bread'
  | 'kunafa' | 'baklava' | 'ummali'
  | 'coffee' | 'jallab' | 'juice'

export interface MenuSection {
  id: 'mezze' | 'grill' | 'traditional' | 'oven' | 'desserts' | 'drinks'
  items: DishKey[]
}

export const MENU: MenuSection[] = [
  { id: 'mezze', items: ['hummus', 'baba', 'fattoush'] },
  { id: 'grill', items: ['kebab', 'kofta', 'tawook'] },
  { id: 'traditional', items: ['mandi', 'kabsa', 'molokhia'] },
  { id: 'oven', items: ['manakish', 'bread'] },
  { id: 'desserts', items: ['kunafa', 'baklava', 'ummali'] },
  { id: 'drinks', items: ['coffee', 'jallab', 'juice'] },
]

export const DISH_IMG: Record<DishKey, string> = {
  hummus: 'images/hummus.webp',
  baba: 'images/baba.webp',
  fattoush: 'images/fattoush.webp',
  kebab: 'images/kebab.webp',
  kofta: 'images/kofta.webp',
  tawook: 'images/tawook.webp',
  mandi: 'images/mandi.webp',
  kabsa: 'images/kabsa.webp',
  molokhia: 'images/molokhia.webp',
  manakish: 'images/manakish.webp',
  bread: 'images/pita.webp',
  kunafa: 'images/kunafa.webp',
  baklava: 'images/baklava.webp',
  ummali: 'images/ummali.webp',
  coffee: 'images/coffee.webp',
  jallab: 'images/jallab.webp',
  juice: 'images/juice.webp',
}

export const WHATSAPP_NUMBER = '201000000000' // placeholder demo line, swap for the real one

export const SIGNATURE: { img: string; }[] = [
  { img: 'images/kunafa2.webp' },
  { img: 'images/mandi.webp' },
  { img: 'images/kebab.webp' },
  { img: 'images/tawook.webp' },
]

export interface TableSpot {
  key: DishKey | 'dates' | 'bread'
  dishKey?: DishKey
  x: number
  y: number
}

export const TABLE_SPOTS: TableSpot[] = [
  { key: 'hummus', dishKey: 'hummus', x: 30, y: 30 },
  { key: 'kebab', dishKey: 'kebab', x: 63, y: 22 },
  { key: 'fattoush', dishKey: 'fattoush', x: 78, y: 48 },
  { key: 'mandi', dishKey: 'mandi', x: 50, y: 52 },
  { key: 'kunafa', dishKey: 'kunafa', x: 24, y: 62 },
  { key: 'coffee', dishKey: 'coffee', x: 68, y: 74 },
]

export const GALLERY = [
  'images/table.webp',
  'images/restaurant.webp',
  'images/oven.webp',
  'images/tea.webp',
  'images/sweets.webp',
  'images/spices.webp',
  'images/lantern.webp',
  'images/dates.webp',
  'images/platter.webp',
  'images/mezze.webp',
]
