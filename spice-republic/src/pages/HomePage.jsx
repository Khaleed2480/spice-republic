import MainNavbar from '../components/layout/MainNavbar'
import HeroCarousel from '../components/home/HeroCarousel'
import FoodCategoriesSection from '../components/home/FoodCategoriesSection'
import PopularMealsSection from '../components/home/PopularMealsSection'
import SpecialOffersSection from '../components/home/SpecialOffersSection'
import BudgetMealFinderSection from '../components/home/BudgetMealFinderSection'
import RewardsSection from '../components/home/RewardsSection'
import AboutSection from '../components/home/AboutSection'
import MainFooter from '../components/layout/MainFooter'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <MainNavbar />
      <main className="flex-1">
        <HeroCarousel />
        <FoodCategoriesSection />
        <PopularMealsSection />
        <SpecialOffersSection />
        <BudgetMealFinderSection />
        <RewardsSection />
        <AboutSection />
      </main>
      <MainFooter />
    </div>
  )
}