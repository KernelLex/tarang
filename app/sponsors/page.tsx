import PageShell from '@/components/PageShell'
import Section from '@/components/Section'
import Link from 'next/link'

const sponsors = [
  { name: 'Gold Partner 1', tier: 'Gold', logo: 'GP1' },
  { name: 'Gold Partner 2', tier: 'Gold', logo: 'GP2' },
  { name: 'Silver Partner 1', tier: 'Silver', logo: 'SP1' },
  { name: 'Silver Partner 2', tier: 'Silver', logo: 'SP2' },
  { name: 'Silver Partner 3', tier: 'Silver', logo: 'SP3' },
  { name: 'Silver Partner 4', tier: 'Silver', logo: 'SP4' },
  { name: 'Bronze Partner 1', tier: 'Bronze', logo: 'BP1' },
  { name: 'Bronze Partner 2', tier: 'Bronze', logo: 'BP2' },
  { name: 'Bronze Partner 3', tier: 'Bronze', logo: 'BP3' },
  { name: 'Bronze Partner 4', tier: 'Bronze', logo: 'BP4' },
  { name: 'Bronze Partner 5', tier: 'Bronze', logo: 'BP5' },
  { name: 'Bronze Partner 6', tier: 'Bronze', logo: 'BP6' },
]

export default function SponsorsPage() {
  const goldSponsors = sponsors.filter((s) => s.tier === 'Gold')
  const silverSponsors = sponsors.filter((s) => s.tier === 'Silver')
  const bronzeSponsors = sponsors.filter((s) => s.tier === 'Bronze')

  return (
    <PageShell
      title="Our Sponsors"
      description="Thank you to our amazing partners for making RVU Fest 2024 possible"
    >
      <Section className="py-8">
        {/* Gold Sponsors */}
        {goldSponsors.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-rvu-gold mb-6 text-center">
              Gold Partners
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {goldSponsors.map((sponsor, index) => (
                <div
                  key={index}
                  className="border border-rvu-gold/40 rounded-lg p-8 bg-rvu-navy/40 flex items-center justify-center min-h-[160px] hover:border-rvu-gold/60 transition-colors"
                >
                  <div className="text-center">
                    <div className="w-32 h-20 bg-rvu-gold/20 rounded mb-3 mx-auto flex items-center justify-center">
                      <span className="text-rvu-gold text-xs font-semibold">{sponsor.logo}</span>
                    </div>
                    <span className="text-rvu-gold text-lg font-semibold">{sponsor.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Silver Sponsors */}
        {silverSponsors.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-rvu-gold mb-6 text-center">
              Silver Partners
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {silverSponsors.map((sponsor, index) => (
                <div
                  key={index}
                  className="border border-rvu-gold/30 rounded-lg p-6 bg-rvu-navy/30 flex items-center justify-center min-h-[140px] hover:border-rvu-gold/50 transition-colors"
                >
                  <div className="text-center">
                    <div className="w-24 h-16 bg-rvu-gold/15 rounded mb-2 mx-auto flex items-center justify-center">
                      <span className="text-rvu-gold text-xs font-semibold">{sponsor.logo}</span>
                    </div>
                    <span className="text-rvu-muted-gold text-sm font-medium">{sponsor.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bronze Sponsors */}
        {bronzeSponsors.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-rvu-gold mb-6 text-center">
              Bronze Partners
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {bronzeSponsors.map((sponsor, index) => (
                <div
                  key={index}
                  className="border border-rvu-gold/20 rounded-lg p-4 bg-rvu-navy/20 flex items-center justify-center min-h-[120px] hover:border-rvu-gold/30 transition-colors"
                >
                  <div className="text-center">
                    <div className="w-16 h-12 bg-rvu-gold/10 rounded mb-2 mx-auto flex items-center justify-center">
                      <span className="text-rvu-muted-gold text-xs">{sponsor.logo}</span>
                    </div>
                    <span className="text-rvu-muted-gold text-xs font-medium break-words">
                      {sponsor.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sponsorship CTA */}
        <div className="mt-12 text-center border-t border-rvu-gold/20 pt-8">
          <p className="text-rvu-muted-gray mb-4">Interested in sponsoring RVU Fest?</p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-rvu-gold text-rvu-black font-semibold rounded-lg hover:bg-rvu-muted-gold transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </Section>
    </PageShell>
  )
}
