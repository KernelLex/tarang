import Section from '@/components/Section'

const stats = [
  { number: '50+', label: 'Events' },
  { number: '5000+', label: 'Participants' },
  { number: '3', label: 'Days' },
  { number: '100+', label: 'Competitions' },
]

export default function Highlights() {
  return (
    <Section className="py-16 md:py-24 bg-rvu-navy">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-rvu-gold mb-12 text-center">
          Fest Highlights
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 border border-rvu-gold/20 rounded-lg bg-rvu-black/30 hover:border-rvu-gold/40 transition-colors"
            >
              <div className="text-4xl md:text-5xl font-display font-bold text-rvu-gold mb-2">
                {stat.number}
              </div>
              <div className="text-rvu-muted-gold text-sm md:text-base font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
