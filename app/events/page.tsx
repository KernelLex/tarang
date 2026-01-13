'use client'

import { useState } from 'react'
import PageShell from '@/components/PageShell'
import Section from '@/components/Section'

const allEvents = [
  {
    id: 1,
    title: 'Tech Hackathon',
    category: 'Technical',
    description: '48-hour coding challenge with exciting prizes and mentorship opportunities',
    date: 'Day 1-2',
    venue: 'Main Auditorium',
  },
  {
    id: 2,
    title: 'Cultural Night',
    category: 'Cultural',
    description: 'An evening of music, dance, and performances showcasing diverse talents',
    date: 'Day 2',
    venue: 'Open Air Theater',
  },
  {
    id: 3,
    title: 'Business Plan Competition',
    category: 'Business',
    description: 'Pitch your startup ideas to industry experts and win seed funding',
    date: 'Day 1',
    venue: 'Conference Hall',
  },
  {
    id: 4,
    title: 'Sports Championship',
    category: 'Sports',
    description: 'Competitive sports events across multiple disciplines',
    date: 'Day 1-3',
    venue: 'Sports Complex',
  },
  {
    id: 5,
    title: 'Art & Design Expo',
    category: 'Arts',
    description: 'Showcase of creative works from students and professional artists',
    date: 'Day 2-3',
    venue: 'Art Gallery',
  },
  {
    id: 6,
    title: 'Literary Fest',
    category: 'Literary',
    description: 'Poetry, debates, and literary competitions',
    date: 'Day 1',
    venue: 'Library Hall',
  },
  {
    id: 7,
    title: 'Robotics Workshop',
    category: 'Technical',
    description: 'Hands-on robotics workshop with industry experts',
    date: 'Day 1',
    venue: 'Lab 101',
  },
  {
    id: 8,
    title: 'Music Concert',
    category: 'Cultural',
    description: 'Live music performances by renowned artists',
    date: 'Day 3',
    venue: 'Open Air Theater',
  },
  {
    id: 9,
    title: 'Entrepreneurship Summit',
    category: 'Business',
    description: 'Keynote talks and networking with successful entrepreneurs',
    date: 'Day 2',
    venue: 'Conference Hall',
  },
]

const categories = ['All', 'Technical', 'Cultural', 'Business', 'Sports', 'Arts', 'Literary']

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredEvents =
    selectedCategory === 'All'
      ? allEvents
      : allEvents.filter((event) => event.category === selectedCategory)

  return (
    <PageShell
      title="Events"
      description="Explore our diverse range of events spanning technology, culture, arts, and more"
    >
      <Section className="py-8">
        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-medium text-sm transition-colors ${
                  selectedCategory === category
                    ? 'bg-rvu-gold text-rvu-black'
                    : 'bg-rvu-navy/30 text-rvu-muted-gold border border-rvu-gold/20 hover:border-rvu-gold/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="border border-rvu-gold/20 rounded-lg p-6 bg-rvu-navy/30 hover:border-rvu-gold/40 hover:bg-rvu-navy/50 transition-all"
            >
              <div className="mb-3">
                <span className="text-xs font-semibold text-rvu-muted-gold uppercase tracking-wide">
                  {event.category}
                </span>
              </div>
              <h3 className="text-xl font-display font-bold text-rvu-gold mb-3">
                {event.title}
              </h3>
              <p className="text-rvu-muted-gray text-sm mb-4 leading-relaxed">
                {event.description}
              </p>
              <div className="space-y-2 pt-4 border-t border-rvu-gold/20">
                <div className="flex items-center text-xs text-rvu-muted-gold">
                  <span className="mr-2">📅</span>
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center text-xs text-rvu-muted-gold">
                  <span className="mr-2">📍</span>
                  <span>{event.venue}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-rvu-muted-gray">No events found in this category.</p>
          </div>
        )}
      </Section>
    </PageShell>
  )
}
