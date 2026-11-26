import flameGrilledImg from '../assets/images/welcome/categories/flame-grilled.jpg'
import crispyFriedImg from '../assets/images/welcome/categories/crispy-fried.jpg'
import jollofBowlsImg from '../assets/images/welcome/categories/jollof-bowls.jpg'
import burgersWrapsImg from '../assets/images/welcome/categories/burgers-wraps.jpg'
import wingsSidesImg from '../assets/images/welcome/categories/wings-sides.jpg'
import drinksTreatsImg from '../assets/images/welcome/categories/drinks-treats.jpg'
import signaturePlatterImg from '../assets/images/welcome/signature-platter.jpg'
import briocheBurgerWingsImg from '../assets/images/welcome/brioche-burger-wings.jpg'

export const MEAL_FILTERS = [
  { id: 'all', label: 'All Popular' },
  { id: 'flame-grilled', label: 'Flame-Grilled' },
  { id: 'crispy-fried', label: 'Crispy Chicken' },
  { id: 'jollof-bowls', label: 'Jollof & Bowls' },
  { id: 'burgers-wraps', label: 'Burgers & Wraps' },
  { id: 'wings-sides', label: 'Wings & Sides' },
  { id: 'drinks-treats', label: 'Drinks & Treats' },
]

export const POPULAR_MEALS = [
  {
    id: 'quarter-flame-jollof',
    name: 'Quarter Flame-Grilled & Jollof',
    categoryId: 'flame-grilled',
    categoryLabel: 'Flame-Grilled',
    prepTime: '18 mins',
    portionMeta: 'Quarter Cut + Jollof + Plantain',
    price: 5200,
    description:
      '24-hour herb-marinated quarter chicken leg grilled over open flame, served with smoky jollof rice, sweet plantains, and fresh slaw.',
    image: signaturePlatterImg,
    alt: 'Flame-grilled quarter chicken with smoky jollof rice and sweet plantains',
    customisable: true,
  },
  {
    id: 'crispy-spiced-tenders',
    name: 'Crispy Spiced Tenders & Wedges',
    categoryId: 'crispy-fried',
    categoryLabel: 'Crispy Chicken',
    prepTime: '15 mins',
    portionMeta: '5 Tenders + Wedges + 2 Dips',
    price: 4800,
    description:
      'Hand-breaded golden chicken tenders with crispy potato wedges, smoky pepper dip, and house honey mustard.',
    image: crispyFriedImg,
    alt: 'Crispy spiced chicken tenders served with wedges and dipping sauces',
    customisable: true,
  },
  {
    id: 'smoky-jollof-bowl',
    name: 'Smoky Jollof & Grilled Chicken Bowl',
    categoryId: 'jollof-bowls',
    categoryLabel: 'Jollof & Bowls',
    prepTime: '15 mins',
    portionMeta: 'Full Bowl + Sweet Plantain',
    price: 4500,
    description:
      'Signature party jollof rice layered with sliced char-grilled chicken breast, caramelised sweet plantains, and pepper relish.',
    image: jollofBowlsImg,
    alt: 'Smoky jollof rice bowl topped with grilled chicken and sweet plantains',
    customisable: true,
  },
  {
    id: 'brioche-crispy-burger',
    name: 'Brioche Crispy Chicken Burger',
    categoryId: 'burgers-wraps',
    categoryLabel: 'Burgers & Wraps',
    prepTime: '14 mins',
    portionMeta: 'Burger + Glazed Wings',
    price: 5400,
    description:
      'Crunchy spiced chicken fillet stacked with crisp lettuce, ripe tomato, cheddar, and house sauce in a toasted sesame brioche bun.',
    image: briocheBurgerWingsImg,
    alt: 'Brioche crispy chicken burger served with glazed chicken wings',
    customisable: true,
  },
  {
    id: 'char-grilled-wrap',
    name: 'Char-Grilled Chicken Flatbread Wrap',
    categoryId: 'burgers-wraps',
    categoryLabel: 'Burgers & Wraps',
    prepTime: '12 mins',
    portionMeta: 'Full Toasted Wrap + Herb Dip',
    price: 3900,
    description:
      'Warm fire-toasted flatbread rolled with sliced flame-grilled chicken, crisp romaine, diced tomatoes, and cool garlic-herb sauce.',
    image: burgersWrapsImg,
    alt: 'Char-grilled chicken flatbread wrap with garlic-herb dip',
    customisable: true,
  },
  {
    id: 'pepper-glazed-wings',
    name: 'Pepper-Glazed Wings & Fries',
    categoryId: 'wings-sides',
    categoryLabel: 'Wings & Sides',
    prepTime: '16 mins',
    portionMeta: '6 Wings + Fries + Slaw',
    price: 4600,
    description:
      'Six glossy pepper-glazed wings tossed with scallions and sesame, paired with seasoned potato fries and chilled creamy coleslaw.',
    image: wingsSidesImg,
    alt: 'Six pepper-glazed wings with seasoned fries and fresh coleslaw',
    customisable: true,
  },
  {
    id: 'crispy-4pc-share-box',
    name: 'Crispy Classic 4-Piece Share Box',
    categoryId: 'crispy-fried',
    categoryLabel: 'Crispy Chicken',
    prepTime: '18 mins',
    portionMeta: '4 Crispy Pieces + Herb Dip',
    price: 6200,
    description:
      'Four freshly fried, crunchy drumsticks and thighs seasoned with our 24-hour signature spice blend and served with creamy dip.',
    image: crispyFriedImg,
    alt: 'Four-piece crispy fried chicken share box in a ceramic bowl',
    customisable: true,
  },
  {
    id: 'half-flame-herb-cut',
    name: 'Half Flame-Grilled Herb Cut',
    categoryId: 'flame-grilled',
    categoryLabel: 'Flame-Grilled',
    prepTime: '20 mins',
    portionMeta: 'Half Chicken + Chimichurri & Lemon',
    price: 6800,
    description:
      'Succulent flame-grilled half chicken finished with charred lemon and fresh chopped herb sauce.',
    image: flameGrilledImg,
    alt: 'Half flame-grilled chicken with herb chimichurri sauce and charred lemon',
    customisable: true,
  },
  {
    id: 'hibiscus-citrus-coolers',
    name: 'Spiced Hibiscus & Citrus Coolers',
    categoryId: 'drinks-treats',
    categoryLabel: 'Drinks & Treats',
    prepTime: '5 mins',
    portionMeta: 'Chilled 400ml Refreshers',
    price: 1800,
    description:
      'House-brewed spiced hibiscus zobo or sparkling lemon-mint cooler poured cold over ice with fresh citrus.',
    image: drinksTreatsImg,
    alt: 'Chilled spiced hibiscus zobo and sparkling lemon-mint coolers',
    customisable: false,
  },
]

export const SPICE_LEVELS = [
  { id: 'mild', label: 'Mild Herb' },
  { id: 'classic', label: 'Classic Republic' },
  { id: 'hot', label: 'Extra Pepper' },
]

export const PAIRING_OPTIONS = [
  { id: 'herb-dip', label: 'Garlic Herb Dip', extraPrice: 0 },
  { id: 'fries', label: 'Seasoned Fries', extraPrice: 800 },
  { id: 'coleslaw', label: 'Fresh Coleslaw', extraPrice: 600 },
]

export function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString('en-NG')}`
}