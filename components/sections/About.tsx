import Section from '@/components/Section'

export default function About() {
  return (
    <Section className="py-16 md:py-24 bg-rvu-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-rvu-gold mb-8">
            About RVU Fest
          </h2>
          <div className="space-y-6 text-rvu-muted-gray text-lg leading-relaxed">
            <p>
              RVU Fest is the annual flagship event of RV University, bringing together students,
              faculty, alumni, and industry leaders for three days of celebration, competition, and
              cultural exchange.
            </p>
            <p>
              From technical competitions to cultural performances, from hackathons to art
              exhibitions, RVU Fest showcases the diverse talents and achievements of our vibrant
              community.
            </p>
            <p>
              This year, we&apos;re back with an even bigger celebration featuring cutting-edge
              events, inspiring speakers, and unforgettable experiences that will leave you
              inspired and energized.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
