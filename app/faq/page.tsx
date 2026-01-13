'use client'

import { useState } from 'react'
import PageShell from '@/components/PageShell'
import Section from '@/components/Section'

interface FAQ {
  question: string
  answer: string
}

const faqs: FAQ[] = [
  {
    question: 'When and where is RVU Fest 2024?',
    answer:
      'RVU Fest 2024 will be held from March 15-17, 2024 at the RV University Campus. The event spans three days with various activities and competitions.',
  },
  {
    question: 'How do I register for events?',
    answer:
      'You can register for events by creating an account and selecting the events you want to participate in. Registration opens soon - stay tuned for updates.',
  },
  {
    question: 'Is there a registration fee?',
    answer:
      'Registration fees vary depending on the events you choose to participate in. Some events may be free, while others may have a nominal fee. Please check individual event pages for detailed pricing information.',
  },
  {
    question: 'Can I participate in multiple events?',
    answer:
      'Yes, you can participate in multiple events as long as the timings don\'t conflict. During registration, the system will alert you if there are any scheduling conflicts.',
  },
  {
    question: 'What should I bring to the fest?',
    answer:
      'Please bring a valid ID card, your registration confirmation (digital or print), and any specific materials required for your registered events. More details will be communicated via email after registration.',
  },
  {
    question: 'Will food and accommodation be provided?',
    answer:
      'Food stalls and vendors will be available on campus throughout the event. Accommodation is not provided, so please make your own arrangements if you\'re traveling from outside the city.',
  },
  {
    question: 'How can I get my tickets?',
    answer:
      'After registering for events, you\'ll receive digital tickets via email. You can also access your tickets anytime from the "My Tickets" section after logging in.',
  },
  {
    question: 'Are there age restrictions for events?',
    answer:
      'Most events are open to all registered participants. However, some competitions may have specific age or qualification requirements. Please check individual event details for specific eligibility criteria.',
  },
  {
    question: 'Can I volunteer for RVU Fest?',
    answer:
      'Yes! We welcome volunteers. Please contact us through the contact page or reach out to the organizing committee at fest@rvu.edu.in for volunteer opportunities.',
  },
  {
    question: 'What COVID-19 safety measures are in place?',
    answer:
      'We are committed to ensuring a safe environment for all participants. Safety guidelines and requirements will be communicated closer to the event date based on current health advisories.',
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <PageShell
      title="Frequently Asked Questions"
      description="Find answers to common questions about RVU Fest 2024"
    >
      <Section className="py-8">
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-rvu-gold/20 rounded-lg overflow-hidden bg-rvu-navy/30"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-rvu-navy/50 transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-rvu-gold pr-4 text-sm md:text-base">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-rvu-gold flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 border-t border-rvu-gold/20">
                  <p className="text-rvu-muted-gray leading-relaxed text-sm md:text-base">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center border-t border-rvu-gold/20 pt-8">
          <p className="text-rvu-muted-gray mb-4">Still have questions?</p>
          <a
            href="/contact"
            className="text-rvu-gold font-semibold hover:underline"
          >
            Contact Us →
          </a>
        </div>
      </Section>
    </PageShell>
  )
}
