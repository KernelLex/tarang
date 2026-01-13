import Section from '@/components/Section'

const sponsors = [
  { name: 'Partner 1', tier: 'Gold' },
  { name: 'Partner 2', tier: 'Gold' },
  { name: 'Partner 3', tier: 'Silver' },
  { name: 'Partner 4', tier: 'Silver' },
  { name: 'Partner 5', tier: 'Silver' },
  { name: 'Partner 6', tier: 'Bronze' },
  { name: 'Partner 7', tier: 'Bronze' },
  { name: 'Partner 8', tier: 'Bronze' },
]

export default function Sponsors() {
  return (
    <Section id="sponsors" className="py-16 md:py-24 bg-rvu-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-rvu-gold mb-4">
            Our Sponsors
          </h2>
          <p className="text-rvu-muted-gray text-lg">
            Thank you to our amazing partners for making this event possible
          </p>
        </div>

        {/* Gold Sponsors */}
        <div className="mb-12">
          <h3 className="text-xl font-display font-semibold text-rvu-gold mb-6 text-center">
            Gold Partners
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {sponsors
              .filter((s) => s.tier === 'Gold')
              .map((sponsor, index) => (
                <div
                  key={index}
                  className="border border-rvu-gold/30 rounded-lg p-8 bg-rvu-navy/30 flex items-center justify-center min-h-[120px]"
                >
                  <span className="text-rvu-gold text-lg font-semibold">
                    {sponsor.name}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Silver & Bronze Sponsors */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {sponsors
            .filter((s) => s.tier !== 'Gold')
            .map((sponsor, index) => (
              <div
                key={index}
                className="border border-rvu-gold/20 rounded-lg p-6 bg-rvu-navy/20 flex items-center justify-center min-h-[100px] hover:border-rvu-gold/30 transition-colors"
              >
                <span className="text-rvu-muted-gold text-sm font-medium text-center">
                  {sponsor.name}
                </span>
              </div>
            ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-rvu-muted-gray text-sm mb-4">
            Interested in sponsoring RVU Fest?
          </p>
          <a
            href="#contact"
            className="text-rvu-gold font-semibold hover:underline"
          >
            Contact Us →
          </a>
        </div>
      </div>
    </Section>
  )
}
