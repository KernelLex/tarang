'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Hook for revealing elements on scroll using IntersectionObserver
 * Respects prefers-reduced-motion for accessibility
 */
export function useRevealOnScroll(options?: IntersectionObserverInit) {
  const [isRevealed, setIsRevealed] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    // If reduced motion is preferred, reveal immediately
    if (prefersReducedMotion) {
      setIsRevealed(true)
      return
    }

    // Check if element is already in viewport on mount
    const rect = element.getBoundingClientRect()
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0

    if (isVisible) {
      setIsRevealed(true)
    }

    // Default options
    const defaultOptions: IntersectionObserverInit = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
      ...options,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsRevealed(true)
          // Optionally disconnect after revealing
          observer.unobserve(entry.target)
        }
      })
    }, defaultOptions)

    observer.observe(element)

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [options])

  return { elementRef, isRevealed }
}
