import drinksTreatsImg from '../assets/images/welcome/categories/drinks-treats.jpg'
import wingsSidesImg from '../assets/images/welcome/categories/wings-sides.jpg'
import signaturePlatterImg from '../assets/images/welcome/signature-platter.jpg'

export const REWARD_GOAL_POINTS = 900

export const REWARD_STEPS = [
  {
    number: '01.',
    title: 'Earn on Every Order',
    description:
      'Collect 1 demonstration point for every ₦100 ordered online or in store.',
  },
  {
    number: '02.',
    title: 'Track Progress Clearly',
    description:
      'See your current point balance and pending points from your active order bag.',
  },
  {
    number: '03.',
    title: 'Redeem in One Click',
    description:
      'Turn points into drinks, sides, or full chicken meals with zero minimum spend.',
  },
]

export const REWARD_ITEMS = [
  {
    id: 'reward-cooler',
    title: 'Chilled Hibiscus or Citrus Cooler',
    subtitle: '400ml house refresher over ice',
    points: 250,
    image: drinksTreatsImg,
    alt: 'Chilled spiced hibiscus zobo and citrus coolers',
  },
  {
    id: 'reward-wings-fries',
    title: '3-Piece Glazed Wings & Fries',
    subtitle: 'Pepper-glazed wings with seasoned fries',
    points: 400,
    image: wingsSidesImg,
    alt: 'Three pepper-glazed chicken wings with seasoned fries',
  },
  {
    id: 'reward-quarter-jollof',
    title: 'Quarter Flame-Grilled & Jollof',
    subtitle: 'Full quarter chicken plate with jollof & plantain',
    points: 900,
    image: signaturePlatterImg,
    alt: 'Quarter flame-grilled chicken with smoky jollof rice and sweet plantain',
  },
]