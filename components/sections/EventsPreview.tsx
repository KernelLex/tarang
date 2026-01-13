import Link from 'next/link'
import Section from '@/components/Section'

const events = [
  {
    id: 1,
    title: 'Tech Hackathon',
    category: 'Technical',
    description: '48-hour coding challenge with exciting prizes',
    date: 'Day 1-2',
  },
  {
    id: 2,
    title: 'Cultural Night',
    category: 'Cultural',
    description: 'An evening of music, dance, and performances',
    date: 'Day 2',
  },
  {
    id: 3,
    title: 'Business Plan Competition',
    category: 'Business',
    description: 'Pitch your startup ideas to industry experts',
    date: 'Day 1',
  },
  {
    id: 4,
    title: 'Sports Championship',
    category: 'Sports',
    description: 'Competitive sports events across multiple disciplines',
    date: 'Day 1-3',
  },
  {
    id: 5,
    title: 'Art & Design Expo',
    category: 'Arts',
    description: 'Showcase of creative works from students and artists',
    date: 'Day 2-3',
  },
  {
    id: 6,
    title: 'Literary Fest',
    category: 'Literary',
    description: 'Poetry, debates, and literary competitions',
    date: 'Day 1',
  },
]

export default function EventsPreview() {
  return (
    <Section id="events" className="py-16 md:py-24 bg-rvu-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-rvu-gold mb-4">
            Featured Events
          </h2>
          <p className="text-rvu-muted-gray text-lg max-w-2xl mx-auto">
            Explore our diverse range of events spanning technology, culture, arts, and more
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {events.map((event) => (
            <div
              key={event.id}
              className="border border-rvu-gold/20 rounded-lg p-6 bg-rvu-navy/30 hover:border-rvu-gold/40 hover:bg-rvu-navy/50 transition-all"
            >
              <div className="mb-3">
                <span className="text-xs font-semibold text-rvu-muted-gold uppercase tracking-wide">
                  {event.category}
                </span>
              </div>
              <h3 className="text-xl font-display font-bold text-rvu-gold mb-2">
                {event.title}
              </h3>
              <p className="text-rvu-muted-gray text-sm mb-4 line-clamp-2">
                {event.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-rvu-muted-gold">{event.date}</span>
                <Link
                  href="/events"
                  className="text-sm font-medium text-rvu-gold hover:underline"
                >
                  Learn more →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/events"
            className="inline-block px-8 py-4 bg-rvu-gold text-rvu-black font-bold rounded-lg hover:bg-rvu-muted-gold transition-colors"
          >
            View All Events
          </Link>
        </div>
      </div>
    </Section>
  )
}
