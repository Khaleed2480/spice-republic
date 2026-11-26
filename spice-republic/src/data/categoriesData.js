import flameGrilledImg from '../assets/images/welcome/categories/flame-grilled.jpg'
import crispyFriedImg from '../assets/images/welcome/categories/crispy-fried.jpg'
import jollofBowlsImg from '../assets/images/welcome/categories/jollof-bowls.jpg'
import burgersWrapsImg from '../assets/images/welcome/categories/burgers-wraps.jpg'
import wingsSidesImg from '../assets/images/welcome/categories/wings-sides.jpg'
import drinksTreatsImg from '../assets/images/welcome/categories/drinks-treats.jpg'

export const FOOD_CATEGORIES = [
  {
    id: 'flame-grilled',
    number: '01',
    title: 'Flame-Grilled Chicken',
    countLabel: '6 demonstration dishes',
    description:
      'Marinated for 24 hours in warm West African herbs and char-grilled to order.',
    highlights: [
      'Quarter Flame-Grilled Cut',
      'Half Chicken Feast',
      'Herb & Pepper Glazed Cut',
    ],
    image: flameGrilledImg,
    alt: 'Flame-grilled spiced chicken pieces served with herb dipping sauce and lemon wedge',
  },
  {
    id: 'crispy-fried',
    number: '02',
    title: 'Crispy Fried Chicken',
    countLabel: '7 demonstration dishes',
    description:
      'Golden, crunchy seasoned chicken pieces and tenders cooked fresh in small batches.',
    highlights: [
      '2-Piece Golden Crunch',
      'Crispy Tenders Box',
      'Family Crispy Bucket',
    ],
    image: crispyFriedImg,
    alt: 'Golden crispy fried chicken pieces served in a ceramic bowl',
  },
  {
    id: 'jollof-bowls',
    number: '03',
    title: 'Jollof & Rice Bowls',
    countLabel: '5 demonstration dishes',
    description:
      'Smoky party jollof and seasoned fried rice paired with grilled or crispy chicken.',
    highlights: [
      'Smoky Party Jollof Bowl',
      'Herb Fried Rice & Grilled Quarter',
      'Combo Rice Platter',
    ],
    image: jollofBowlsImg,
    alt: 'Bowl of smoky jollof rice topped with grilled chicken and sweet fried plantains',
  },
  {
    id: 'burgers-wraps',
    number: '04',
    title: 'Burgers & Wraps',
    countLabel: '5 demonstration dishes',
    description:
      'Toasted sesame brioche chicken burgers and warm flatbread wraps with house sauce.',
    highlights: [
      'Brioche Crispy Burger',
      'Char-Grilled Chicken Wrap',
      'Double Crunch Burger Meal',
    ],
    image: burgersWrapsImg,
    alt: 'Toasted sesame brioche crispy chicken burger and glazed wings on a ceramic plate',
  },
  {
    id: 'wings-sides',
    number: '05',
    title: 'Wings & Sides',
    countLabel: '8 demonstration dishes',
    description:
      'Sticky pepper-glazed wings, seasoned potato fries, sweet plantain, and fresh slaw.',
    highlights: [
      '6pc Pepper-Glazed Wings',
      'Seasoned Potato Fries',
      'Sweet Golden Plantain',
    ],
    image: wingsSidesImg,
    alt: 'Sticky pepper-glazed wings served with seasoned fries and fresh slaw',
  },
  {
    id: 'drinks-treats',
    number: '06',
    title: 'Drinks & Treats',
    countLabel: '6 demonstration items',
    description:
      'Chilled spiced hibiscus coolers, sparkling citrus refreshers, and light treats.',
    highlights: [
      'Spiced Hibiscus Cooler',
      'Sparkling Citrus Refresher',
      'Chilled Pineapple Ginger',
    ],
    image: drinksTreatsImg,
    alt: 'Chilled spiced hibiscus cooler and sparkling citrus refresher garnished with lime and lemon',
  },
]