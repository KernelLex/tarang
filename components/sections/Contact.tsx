import Section from '@/components/Section'

export default function Contact() {
  return (
    <Section id="contact" className="py-16 md:py-24 bg-rvu-navy">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-rvu-gold mb-4">
              Get In Touch
            </h2>
            <p className="text-rvu-muted-gray text-lg">
              Have questions? We&apos;d love to hear from you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-display font-semibold text-rvu-gold mb-4">
                Email
              </h3>
              <p className="text-rvu-muted-gray mb-2">General Inquiries</p>
              <a
                href="mailto:fest@rvu.edu.in"
                className="text-rvu-gold hover:underline"
              >
                fest@rvu.edu.in
              </a>
            </div>

            <div className="text-center md:text-left">
              <h3 className="text-xl font-display font-semibold text-rvu-gold mb-4">
                Phone
              </h3>
              <p className="text-rvu-muted-gray mb-2">Event Coordination</p>
              <a href="tel:+911234567890" className="text-rvu-gold hover:underline">
                +91 123 456 7890
              </a>
            </div>

            <div className="text-center md:text-left">
              <h3 className="text-xl font-display font-semibold text-rvu-gold mb-4">
                Location
              </h3>
              <p className="text-rvu-muted-gray">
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
                  className="text-rvu-muted-gray hover:text-rvu-gold transition-colors"
                  aria-label="Facebook"
                >
                  Facebook
                </a>
                <a
                  href="#"
                  className="text-rvu-muted-gray hover:text-rvu-gold transition-colors"
                  aria-label="Instagram"
                >
                  Instagram
                </a>
                <a
                  href="#"
                  className="text-rvu-muted-gray hover:text-rvu-gold transition-colors"
                  aria-label="Twitter"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>

          {/* Simple contact form placeholder */}
          <div className="border border-rvu-gold/20 rounded-lg p-8 bg-rvu-black/30">
            <h3 className="text-xl font-display font-semibold text-rvu-gold mb-4 text-center">
              Send us a Message
            </h3>
            <p className="text-rvu-muted-gray text-sm text-center mb-6">
              Contact form integration coming soon. For now, please reach out via email or phone.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
