import Navbar from '@/components/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import ScrollIntroOverlay from '@/components/ScrollIntroOverlay'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <ScrollIntroOverlay />
      <Navbar />
      <Hero />
      <About />
    </main>
  )
}
