import Navbar from '@/components/Navbar'
import Section from '@/components/Section'
import Link from 'next/link'

export default function TicketsPage() {
  // Mock ticket data - will be replaced with real data from Firebase
  const mockTicket = {
    name: 'John Doe',
    event: 'Tech Hackathon',
    date: 'March 15-16, 2024',
    ticketId: 'TKT-2024-001234',
    venue: 'Main Auditorium',
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <Section className="py-16 md:py-24 bg-rvu-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-rvu-gold mb-6 text-center">
              My Tickets
            </h1>

            {/* Ticket Card */}
            <div className="border-2 border-rvu-gold rounded-lg p-8 bg-gradient-to-br from-rvu-navy/50 to-rvu-black mb-8">
              <div className="mb-6">
                <h2 className="text-2xl font-display font-bold text-rvu-gold mb-2">
                  {mockTicket.event}
                </h2>
                <p className="text-rvu-muted-gold text-sm">{mockTicket.date}</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center py-2 border-b border-rvu-gold/20">
                  <span className="text-rvu-muted-gray">Name:</span>
                  <span className="text-rvu-gold font-medium">{mockTicket.name}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-rvu-gold/20">
                  <span className="text-rvu-muted-gray">Venue:</span>
                  <span className="text-rvu-gold font-medium">{mockTicket.venue}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-rvu-gold/20">
                  <span className="text-rvu-muted-gray">Ticket ID:</span>
                  <span className="text-rvu-gold font-mono text-sm">{mockTicket.ticketId}</span>
                </div>
              </div>

              {/* QR Code Placeholder */}
              <div className="mt-8 pt-8 border-t border-rvu-gold/20">
                <p className="text-center text-rvu-muted-gold text-sm mb-4">
                  Scan this QR code at the venue
                </p>
                <div className="w-48 h-48 mx-auto bg-white rounded-lg p-4 flex items-center justify-center border-2 border-rvu-gold/30">
                  {/* Placeholder QR Code - will be replaced with real QR code generation */}
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gray-200 rounded mx-auto mb-2 flex items-center justify-center">
                      <span className="text-gray-400 text-xs">QR Code</span>
                    </div>
                    <p className="text-xs text-gray-500">Placeholder</p>
                  </div>
                </div>
                <p className="text-center text-rvu-muted-gray text-xs mt-4">
                  {/* In production, this will display the actual QR code generated using
                      the ticket payload signed with Firebase functions */}
                  Real QR code will be generated here using ticket verification system
                </p>
              </div>
            </div>

            <div className="text-center space-y-4">
              <p className="text-rvu-muted-gray text-sm">
                {/* Future: This will show actual tickets from Firebase */}
                Mock ticket display. Real ticket data will be loaded from Firebase.
              </p>
              <Link
                href="/"
                className="inline-block px-8 py-4 bg-rvu-gold text-rvu-black font-bold rounded-lg hover:bg-rvu-muted-gold transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </main>
  )
}
