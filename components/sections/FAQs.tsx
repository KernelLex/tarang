'use client'

import { useState } from 'react'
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
      'You can register for events by clicking the "Register Now" button in the navigation bar or hero section. You\'ll be able to select specific events you want to participate in during the registration process.',
  },
  {
    question: 'Is there a registration fee?',
    answer:
      'Registration fees vary depending on the events you choose to participate in. Some events may be free, while others may have a nominal fee. Please check the registration page for detailed pricing information.',
  },
  {
    question: 'Can I participate in multiple events?',
    answer:
      'Yes, you can participate in multiple events as long as the timings don\'t conflict. During registration, the system will alert you if there are any scheduling conflicts.',
  },
  {
    question: 'What should I bring to the fest?',
    answer:
      'Please bring a valid ID card, your registration confirmation, and any specific materials required for your registered events. More details will be communicated via email after registration.',
  },
  {
    question: 'Will food and accommodation be provided?',
    answer:
      'Food stalls and vendors will be available on campus throughout the event. Accommodation is not provided, so please make your own arrangements if you\'re traveling from outside the city.',
  },
]

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <Section id="faqs" className="py-16 md:py-24 bg-rvu-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-rvu-gold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-rvu-muted-gray text-lg">
            Find answers to common questions about RVU Fest
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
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
                <span className="font-semibold text-rvu-gold pr-4">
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
                  <p className="text-rvu-muted-gray leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
