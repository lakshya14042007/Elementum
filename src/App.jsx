import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Philosophy from './sections/Philosophy'
import Approach from './sections/Approach'
import Offerings from './sections/Offerings'
import Testimonial from './sections/Testimonial'

export default function App() {
  return (
    <div className="bg-paper text-ink font-body">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Approach />
        <Offerings />
        <Testimonial />
      </main>
      <Footer />
    </div>
  )
}
