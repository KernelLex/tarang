import PageShell from '@/components/PageShell'
import Section from '@/components/Section'

const schedule = [
  {
    day: 'Day 1',
    date: 'March 15',
    events: [
      { time: '09:00', title: 'Inauguration Ceremony', venue: 'Main Auditorium' },
      { time: '10:30', title: 'Tech Hackathon Kickoff', venue: 'Lab Complex' },
      { time: '11:00', title: 'Robotics Workshop', venue: 'Lab 101' },
      { time: '14:00', title: 'Business Plan Competition - Round 1', venue: 'Conference Hall' },
      { time: '14:00', title: 'Sports Championship Begins', venue: 'Sports Complex' },
      { time: '16:00', title: 'Literary Fest - Poetry Slam', venue: 'Library Hall' },
      { time: '18:00', title: 'Literary Fest - Debate Competition', venue: 'Library Hall' },
    ],
  },
  {
    day: 'Day 2',
    date: 'March 16',
    events: [
      { time: '09:00', title: 'Tech Hackathon Continues', venue: 'Lab Complex' },
      { time: '10:00', title: 'Sports Championship', venue: 'Sports Complex' },
      { time: '11:00', title: 'Entrepreneurship Summit', venue: 'Conference Hall' },
      { time: '14:00', title: 'Art & Design Expo Opens', venue: 'Art Gallery' },
      { time: '15:00', title: 'Business Plan Competition - Finals', venue: 'Conference Hall' },
      { time: '19:00', title: 'Cultural Night', venue: 'Open Air Theater' },
    ],
  },
  {
    day: 'Day 3',
    date: 'March 17',
    events: [
      { time: '09:00', title: 'Hackathon Final Presentations', venue: 'Main Auditorium' },
      { time: '10:00', title: 'Sports Championship Finals', venue: 'Sports Complex' },
      { time: '14:00', title: 'Art & Design Expo - Awards', venue: 'Art Gallery' },
      { time: '16:00', title: 'Music Concert', venue: 'Open Air Theater' },
      { time: '18:00', title: 'Valedictory Ceremony & Awards', venue: 'Main Auditorium' },
    ],
  },
]

export default function SchedulePage() {
  return (
    <PageShell
      title="Schedule"
      description="Mark your calendar for the key events during RVU Fest 2024"
    >
      <Section className="py-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {schedule.map((day, dayIndex) => (
            <div
              key={dayIndex}
              className="border border-rvu-gold/20 rounded-lg p-6 md:p-8 bg-rvu-navy/30"
            >
              <div className="mb-6 pb-4 border-b border-rvu-gold/20">
                <h3 className="text-2xl md:text-3xl font-display font-bold text-rvu-gold">
                  {day.day}
                </h3>
                <p className="text-rvu-muted-gold text-sm md:text-base mt-1">{day.date}</p>
              </div>
              <div className="space-y-4">
                {day.events.map((event, eventIndex) => (
                  <div
                    key={eventIndex}
                    className="flex flex-col sm:flex-row sm:items-start gap-4 p-4 bg-rvu-black/30 rounded-lg border border-rvu-gold/10 hover:border-rvu-gold/20 transition-colors"
                  >
                    <div className="text-rvu-gold font-bold text-lg sm:w-24 flex-shrink-0">
                      {event.time}
                    </div>
                    <div className="flex-1">
                      <div className="text-rvu-gold font-semibold mb-1">{event.title}</div>
                      <div className="text-rvu-muted-gray text-sm">{event.venue}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </PageShell>
  )
}
