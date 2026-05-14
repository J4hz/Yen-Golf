import { Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Cohorts from '@/pages/Cohorts'
import CohortDetail from '@/pages/CohortDetail'
import Events from '@/pages/Events'
import CohortSignup from '@/pages/CohortSignup'
import GolfPark from '@/pages/GolfPark'
import Handicap from '@/pages/Handicap'
import Corporate from '@/pages/Corporate'
import PartnerPromo from '@/pages/PartnerPromo'
import Testimonials from '@/pages/Testimonials'
import Newsletters from '@/pages/Newsletters'
import Partnerships from '@/pages/Partnerships'
import Contact from '@/pages/Contact'
import Tours from '@/pages/Tours'
import FAQ from '@/pages/FAQ'
import Terms from '@/pages/legal/Terms'
import Privacy from '@/pages/legal/Privacy'
import Disclaimer from '@/pages/legal/Disclaimer'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/cohorts" element={<Cohorts />} />
          <Route path="/cohorts/:id" element={<CohortDetail />} />
          <Route path="/events" element={<Events />} />
          <Route path="/cohort-signup" element={<CohortSignup />} />
          <Route path="/packages/golf-park" element={<GolfPark />} />
          <Route path="/packages/handicap" element={<Handicap />} />
          <Route path="/packages/corporate" element={<Corporate />} />
          <Route path="/packages/partner-promo" element={<PartnerPromo />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/newsletters" element={<Newsletters />} />
          <Route path="/partnerships" element={<Partnerships />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
