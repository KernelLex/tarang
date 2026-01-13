import Navbar from '@/components/Navbar'
import Section from '@/components/Section'
import Link from 'next/link'

export default function RegisterPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Section className="py-16 md:py-24 bg-rvu-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-rvu-gold mb-6">
              Register for RVU Fest
            </h1>
            <p className="text-lg text-rvu-muted-gray mb-8">
              Registration form coming soon. Stay tuned for updates!
            </p>
            <div className="bg-rvu-navy/30 border border-rvu-gold/20 rounded-lg p-8 mb-8">
              <p className="text-rvu-muted-gold text-sm">
                Registration will open soon. You&apos;ll be able to select events, provide your
                details, and complete payment all in one place.
              </p>
            </div>
            <Link
              href="/"
              className="inline-block px-8 py-4 bg-rvu-gold text-rvu-black font-bold rounded-lg hover:bg-rvu-muted-gold transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </Section>
    </main>
  )
}
