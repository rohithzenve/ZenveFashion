import HeroSection from '../components/home/HeroSection'
import CollectionSection from '../components/home/CollectionSection'
import FeaturedSection from '../components/home/FeaturedSection'
import ShowroomBanner from '../components/home/ShowroomBanner'
import JournalSection from '../components/home/JournalSection'
import AppSection from '../components/home/AppSection'
import VisitSection from '../components/home/VisitSection'

function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <HeroSection />
      <CollectionSection />
      <FeaturedSection />
      <ShowroomBanner />
      <JournalSection />
      <AppSection />
      <VisitSection />
    </main>
  )
}

export default HomePage