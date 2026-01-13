'use client'

import { ReactNode } from 'react'
import Navbar from '@/components/Navbar'
import Section from '@/components/Section'

interface PageShellProps {
  children: ReactNode
  title: string
  description?: string
}

export default function PageShell({ children, title, description }: PageShellProps) {
  return (
    <main className="min-h-screen bg-rvu-black">
      <Navbar />
      <Section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 md:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-rvu-gold mb-4">
              {title}
            </h1>
            {description && (
              <p className="text-lg text-rvu-muted-gray max-w-3xl">
                {description}
              </p>
            )}
          </div>
          {children}
        </div>
      </Section>
    </main>
  )
}
