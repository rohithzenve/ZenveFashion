import HeroSection from '../components/home/HeroSection'
import CollectionSection from '../components/home/CollectionSection'
import TwinBand from '../components/home/TwinBand'
import TrendingSection from '../components/home/TrendingSection'
import StoreSection from '../components/home/StoreSection'

function HomePage() {
  return (
    <main>
      <HeroSection />
      <CollectionSection />
      <TwinBand />
      <TrendingSection />
      <StoreSection />
    </main>
  )
}

export default HomePage