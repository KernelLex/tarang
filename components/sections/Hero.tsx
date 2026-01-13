import Link from 'next/link'
import Section from '@/components/Section'

export default function Hero() {
  return (
    <Section noReveal className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-black to-[rgb(35,48,57)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-rvu-gold mb-6">
          RVU Fest 2024
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-rvu-muted-gold mb-4">
          Celebrate <span className="text-rvu-green">Excellence</span>
        </p>
        <p className="text-lg sm:text-xl text-rvu-muted-gray mb-12 max-w-2xl mx-auto">
          Join us for an unforgettable experience of culture, innovation, and celebration
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/register"
            className="px-8 py-4 bg-rvu-gold text-rvu-black font-bold rounded-lg hover:bg-rvu-muted-gold transition-colors text-lg"
          >
            Register Now
          </Link>
          {/* Note: Green accent only on this "Explore Events" button as per requirements */}
          <Link
            href="/events"
            className="px-8 py-4 border-2 border-rvu-green text-rvu-green font-bold rounded-lg hover:bg-rvu-green/10 transition-colors text-lg shadow-[0_0_20px_rgba(16,185,129,0.3)]"
          >
            Explore Events
          </Link>
        </div>
        <div className="mt-16 text-rvu-muted-gold">
          <p className="text-xl font-display">March 15-17, 2024</p>
          <p className="text-sm mt-2">RV University Campus</p>
        </div>
      </div>
    </Section>
  )
}
