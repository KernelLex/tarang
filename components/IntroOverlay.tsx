'use client'

import { useEffect, useState, useCallback, useRef } from 'react'

interface IntroOverlayProps {
    kicker?: string
    headline?: string
    subline?: string
    hint?: string
}

export default function IntroOverlay({
    kicker = 'RV UNIVERSITY PRESENTS',
    headline = 'The countdown ends right now.',
    subline = 'Everything you’ve been waiting for starts today.',
    hint = 'Scroll to reveal Tarang 2026',
}: IntroOverlayProps) {
    const [isVisible, setIsVisible] = useState(true)
    const [isExiting, setIsExiting] = useState(false)
    const [shouldRender, setShouldRender] = useState(true)
    const dismissedRef = useRef(false)

    const handleDismiss = useCallback(() => {
        if (dismissedRef.current) return
        dismissedRef.current = true

        setIsExiting(true)
        sessionStorage.setItem('intro_ran', 'true')

        // Lock scroll until fully removed to prevent jumpiness

        setTimeout(() => {
            setIsVisible(false)
            setShouldRender(false)
            // Unlock scroll explicitly since component doesn't unmount
            document.documentElement.style.overflow = ''
            document.body.style.overflow = ''
        }, 1200)
    }, [])

    useEffect(() => {
        // 1. Check if we should even run
        const hasRun = sessionStorage.getItem('intro_ran')
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (hasRun || prefersReducedMotion) {
            setShouldRender(false)
            return
        }

        // 2. Lock scroll
        document.documentElement.style.overflow = 'hidden'
        document.body.style.overflow = 'hidden'

        // 3. Setup listeners
        const handleInput = (e: Event) => {
            // For keydown, check specific keys
            if (e.type === 'keydown') {
                const keyEvent = e as KeyboardEvent
                if (['ArrowDown', ' ', 'PageDown'].includes(keyEvent.key)) {
                    handleDismiss()
                }
                return
            }

            // For wheel/touch, just trigger
            handleDismiss()
        }

        window.addEventListener('wheel', handleInput, { passive: true })
        window.addEventListener('touchmove', handleInput, { passive: true })
        window.addEventListener('keydown', handleInput)

        // 4. Cleanup
        return () => {
            window.removeEventListener('wheel', handleInput)
            window.removeEventListener('touchmove', handleInput)
            window.removeEventListener('keydown', handleInput)
            document.documentElement.style.overflow = ''
            document.body.style.overflow = ''
        }
    }, [handleDismiss])

    if (!shouldRender) return null

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-all duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${isExiting ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
                }`}
        >
            <div className="text-center px-4 max-w-4xl mx-auto">
                {/* Entrance animation wrapper */}
                <div className={`transition-all duration-700 ease-out delay-100 flex flex-col items-center ${isExiting ? '' : 'animate-intro-enter'
                    }`}>
                    {/* Kicker: Cantarell (sans-serif), small caps, extra spacing */}
                    <p className="text-rvu-gold font-sans text-xs sm:text-sm font-semibold tracking-[0.3em] mb-8 md:mb-12 uppercase opacity-90">
                        {kicker}
                    </p>

                    {/* Main Line: Playfair Display, visual focus, green glow */}
                    <div className="relative mb-6 md:mb-8">
                        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold text-rvu-gold leading-tight relative z-10 animate-glow-pulse">
                            {headline}
                        </h1>
                        {/* Subtle green glow ONLY behind main line */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] bg-rvu-green/15 blur-[60px] rounded-full -z-10" />
                    </div>

                    {/* Subline: Cantarell, medium text, lower opacity */}
                    <p className="text-rvu-gold font-sans text-lg sm:text-xl md:text-2xl font-light opacity-70 max-w-2xl leading-relaxed">
                        {subline}
                    </p>
                </div>

                {/* Reveal Hint: Bottom, pulsing */}
                <div className={`absolute bottom-8 left-0 right-0 transition-opacity duration-500 delay-500 ${isExiting ? 'opacity-0' : 'opacity-80'
                    }`}>
                    <p className="text-rvu-muted-gold font-sans text-xs uppercase tracking-widest animate-bounce-subtle">
                        {hint}
                    </p>
                </div>
            </div>
        </div>
    )
}
