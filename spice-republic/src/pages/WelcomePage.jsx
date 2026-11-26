import WelcomeHeader from '../components/welcome/WelcomeHeader'
import WelcomeHero from '../components/welcome/WelcomeHero'
import HowItWorksSection from '../components/welcome/HowItWorksSection'
import LocationsSection from '../components/welcome/LocationsSection'
import WelcomeFooter from '../components/welcome/WelcomeFooter'

export default function WelcomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <WelcomeHeader />
      <main className="flex-1">
        <WelcomeHero />
        <HowItWorksSection />
        <LocationsSection />
      </main>
      <WelcomeFooter />
    </div>
  )
}