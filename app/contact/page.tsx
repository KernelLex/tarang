'use client'

import PageShell from '@/components/PageShell'
import Section from '@/components/Section'
import Footer from '@/components/Footer'

export default function ContactPage() {
  // TODO: Implement form submission with Firebase or email service
  // This will handle form state and submission to backend
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Placeholder - implement actual form submission
    alert('Form submission will be implemented with backend integration')
  }

  return (
    <>
      <PageShell
        title="Get In Touch"
        description="Have questions? We'd love to hear from you. Reach out through any of the channels below."
      >
        <Section className="py-8">
          <div className="max-w-4xl mx-auto">
            {/* Contact Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="text-center md:text-left">
                <h3 className="text-xl font-display font-semibold text-rvu-gold mb-4">
                  Email
                </h3>
                <p className="text-rvu-muted-gray mb-2 text-sm">General Inquiries</p>
                <a
                  href="mailto:fest@rvu.edu.in"
                  className="text-rvu-gold hover:underline text-sm md:text-base"
                >
                  fest@rvu.edu.in
                </a>
              </div>

              <div className="text-center md:text-left">
                <h3 className="text-xl font-display font-semibold text-rvu-gold mb-4">
                  Phone
                </h3>
                <p className="text-rvu-muted-gray mb-2 text-sm">Event Coordination</p>
                <a
                  href="tel:+911234567890"
                  className="text-rvu-gold hover:underline text-sm md:text-base"
                >
                  +91 123 456 7890
                </a>
              </div>

              <div className="text-center md:text-left">
                <h3 className="text-xl font-display font-semibold text-rvu-gold mb-4">
                  Location
                </h3>
                <p className="text-rvu-muted-gray text-sm md:text-base">
                  RV University Campus
                  <br />
                  Bengaluru, Karnataka
                </p>
              </div>

              <div className="text-center md:text-left">
                <h3 className="text-xl font-display font-semibold text-rvu-gold mb-4">
                  Social Media
                </h3>
                <div className="flex gap-4 justify-center md:justify-start">
                  <a
                    href="#"
                    className="text-rvu-muted-gray hover:text-rvu-gold transition-colors text-sm"
                    aria-label="Facebook"
                  >
                    Facebook
                  </a>
                  <a
                    href="#"
                    className="text-rvu-muted-gray hover:text-rvu-gold transition-colors text-sm"
                    aria-label="Instagram"
                  >
                    Instagram
                  </a>
                  <a
                    href="#"
                    className="text-rvu-muted-gray hover:text-rvu-gold transition-colors text-sm"
                    aria-label="Twitter"
                  >
                    Twitter
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="border border-rvu-gold/20 rounded-lg p-6 md:p-8 bg-rvu-navy/30">
              <h3 className="text-2xl font-display font-semibold text-rvu-gold mb-6 text-center">
                Send us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-rvu-gold mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-rvu-black border border-rvu-gold/20 rounded-lg text-rvu-gold placeholder-rvu-muted-gray focus:outline-none focus:border-rvu-gold transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-rvu-gold mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-rvu-black border border-rvu-gold/20 rounded-lg text-rvu-gold placeholder-rvu-muted-gray focus:outline-none focus:border-rvu-gold transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-rvu-gold mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 bg-rvu-black border border-rvu-gold/20 rounded-lg text-rvu-gold placeholder-rvu-muted-gray focus:outline-none focus:border-rvu-gold transition-colors"
                    placeholder="What is this regarding?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-rvu-gold mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="w-full px-4 py-3 bg-rvu-black border border-rvu-gold/20 rounded-lg text-rvu-gold placeholder-rvu-muted-gray focus:outline-none focus:border-rvu-gold transition-colors resize-none"
                    placeholder="Your message..."
                  ></textarea>
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-rvu-gold text-rvu-black font-bold rounded-lg hover:bg-rvu-muted-gold transition-colors"
                  >
                    Send Message
                  </button>
                  <p className="text-xs text-rvu-muted-gray mt-4">
                    {/* TODO: Form submission will be handled via Firebase Functions or email service */}
                    Form submission will be integrated with backend service
                  </p>
                </div>
              </form>
            </div>
          </div>
        </Section>
      </PageShell>
      <Footer />
    </>
  )
}
