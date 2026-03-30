import WhimsicalNav from './components/WhimsicalNav'
import GardenHero from './components/GardenHero'
import TrustStrip from './components/TrustStrip'
import LearningPaths from './components/LearningPaths'
import GardenLife from './components/GardenLife'
import Testimonials from './components/Testimonials'
import PlaydateForm from './components/PlaydateForm'
import BlossomFooter from './components/BlossomFooter'

export default function App() {
  return (
    <>
      <WhimsicalNav />
      <main>
        <GardenHero />
        <TrustStrip />
        <LearningPaths />
        <GardenLife />
        <Testimonials />
        <PlaydateForm />
      </main>
      <BlossomFooter />
    </>
  )
}
