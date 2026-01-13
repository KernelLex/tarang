'use client'

import { ReactNode } from 'react'
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll'

interface SectionProps {
  children: ReactNode
  id?: string
  className?: string
  noReveal?: boolean
}

export default function Section({
  children,
  id,
  className = '',
  noReveal = false,
}: SectionProps) {
  // Always call the hook, but disable its effect when noReveal is true
  const { elementRef, isRevealed } = useRevealOnScroll()

  if (noReveal) {
    return (
      <section id={id} className={className}>
        {children}
      </section>
    )
  }

  return (
    <section
      id={id}
      ref={elementRef}
      className={`reveal-section ${isRevealed ? 'revealed' : ''} ${className}`}
    >
      {children}
    </section>
  )
}
