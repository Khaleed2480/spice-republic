import familyFeastImg from '../assets/images/offers/family-feast.jpg'
import midweekLunchImg from '../assets/images/offers/midweek-lunch.jpg'
import duoBurgersWingsImg from '../assets/images/offers/duo-burgers-wings.jpg'

export const FEATURED_OFFER = {
  id: 'offer-weekend-platter',
  eyebrow: 'Demonstration Bundle · Serves 4',
  title: 'Family & Squad Grill Platter Bundle',
  description:
    'Built for group dinners and weekend gatherings. One whole split flame-grilled chicken, large smoky party jollof rice, 6 pepper-glazed wings, seasoned wedges, and two hibiscus coolers.',
  includes:
    'Whole Grilled Chicken · Large Jollof · 6 Glazed Wings · Wedges · 2 Coolers',
  price: 16500,
  originalPrice: 18300,
  promoCode: 'REPUBLICWKND',
  image: familyFeastImg,
  alt: 'Generous platter of flame-grilled and crispy chicken with smoky jollof rice, seasoned wedges, and dipping sauces',
}

export const SECONDARY_OFFERS = [
  {
    id: 'offer-midweek-duo',
    eyebrow: 'Demonstration Offer · Mon–Thu',
    title: 'Midweek Lunch Duo',
    description:
      'Two quarter flame-grilled cuts paired with smoky jollof bowls, sweet fried plantains, and house pepper sauce.',
    includes: '2 Quarter Grilled Cuts · 2 Jollof Bowls · Sweet Plantain · Pepper Dip',
    price: 9600,
    originalPrice: 10800,
    promoCode: 'DEMO-LUNCH',
    image: midweekLunchImg,
    alt: 'Crispy spiced chicken with smoky jollof rice bowl, sweet fried plantains, and chilled hibiscus drink',
  },
  {
    id: 'offer-crunch-wings',
    eyebrow: 'Demonstration Offer · Duo Night',
    title: 'Brioche Burger & Wings Box',
    description:
      'Toasted sesame brioche crispy chicken burger paired with glazed spiced wings, seasoned fries, and garlic herb dip.',
    includes: 'Brioche Crispy Burger · 4 Glazed Wings · Seasoned Fries · Garlic Dip',
    price: 7900,
    originalPrice: 8900,
    promoCode: 'DEMO-DUO',
    image: duoBurgersWingsImg,
    alt: 'Two sesame brioche crispy chicken burgers with glazed chicken wings, fries, and dipping sauces',
  },
]