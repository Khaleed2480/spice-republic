import signaturePlatterImg from '../assets/images/welcome/signature-platter.jpg'
import briocheBurgerWingsImg from '../assets/images/welcome/brioche-burger-wings.jpg'

export const FEATURED_SHOWCASE = [
  {
    id: 'signature-platter',
    title: 'Signature Flame & Crispy Platter',
    description: 'Served with smoky jollof rice, seasoned fries & house pepper sauce',
    tag: 'House Favourite',
    highlightTag: true,
    image: signaturePlatterImg,
    alt: 'Crispy fried and flame-grilled chicken platter with smoky jollof rice, seasoned fries, and pepper sauce',
  },
  {
    id: 'brioche-burger-wings',
    title: 'Brioche Crispy Burger & Glazed Wings',
    description: 'Toasted sesame brioche, crisp lettuce & signature spiced glaze',
    tag: 'Made to Order',
    highlightTag: false,
    image: briocheBurgerWingsImg,
    alt: 'Crispy chicken brioche burger served alongside glazed chicken wings and dipping sauce',
  },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01.',
    title: 'Choose Delivery or Pickup',
    description:
      'Set your preferred dining mode and nearest kitchen right on the welcome page.',
  },
  {
    step: '02.',
    title: 'Create Account or Sign In',
    description:
      'Save delivery addresses, track orders, and collect points — or continue quickly.',
  },
  {
    step: '03.',
    title: 'Explore the Menu & Order',
    description:
      'Customize flame-grilled or crispy chicken meals, sides, and drinks to your taste.',
  },
]