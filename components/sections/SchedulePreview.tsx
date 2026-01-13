import Section from '@/components/Section'

const schedule = [
  {
    day: 'Day 1',
    date: 'March 15',
    events: [
      { time: '09:00', title: 'Inauguration Ceremony' },
      { time: '10:30', title: 'Tech Hackathon Kickoff' },
      { time: '14:00', title: 'Business Plan Competition' },
      { time: '18:00', title: 'Literary Fest Begins' },
    ],
  },
  {
    day: 'Day 2',
    date: 'March 16',
    events: [
      { time: '10:00', title: 'Sports Championship' },
      { time: '14:00', title: 'Art & Design Expo Opens' },
      { time: '19:00', title: 'Cultural Night' },
    ],
  },
  {
    day: 'Day 3',
    date: 'March 17',
    events: [
      { time: '10:00', title: 'Hackathon Judging' },
      { time: '14:00', title: 'Final Competitions' },
      { time: '18:00', title: 'Valedictory & Awards' },
    ],
  },
]

export default function SchedulePreview() {
  return (
    <Section id="schedule" className="py-16 md:py-24 bg-rvu-navy">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-rvu-gold mb-4">
            Schedule
          </h2>
          <p className="text-rvu-muted-gray text-lg">
            Mark your calendar for the key events
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-8">
          {schedule.map((day, dayIndex) => (
            <div
              key={dayIndex}
              className="border border-rvu-gold/20 rounded-lg p-6 md:p-8 bg-rvu-black/30"
            >
              <div className="mb-6 pb-4 border-b border-rvu-gold/20">
                <h3 className="text-2xl font-display font-bold text-rvu-gold">
                  {day.day}
                </h3>
                <p className="text-rvu-muted-gold text-sm mt-1">{day.date}</p>
              </div>
              <div className="space-y-4">
                {day.events.map((event, eventIndex) => (
                  <div
                    key={eventIndex}
                    className="flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <div className="text-rvu-gold font-bold text-lg sm:w-24">
                      {event.time}
                    </div>
                    <div className="flex-1 text-rvu-muted-gray">
                      {event.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
