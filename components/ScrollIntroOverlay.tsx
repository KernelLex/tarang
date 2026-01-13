'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import IntroCinematicBg from './IntroCinematicBg'

const TRANSITION_DURATION = 700
const COOLDOWN_DURATION = 1200 // Time to wait before allowing next scroll

export default function ScrollIntroOverlay() {
    const [currentStep, setCurrentStep] = useState(0)
    const [isTransitioning, setIsTransitioning] = useState(false)
    const [shouldRender, setShouldRender] = useState(true)
    const [isDismissing, setIsDismissing] = useState(false)

    const lastScrollTime = useRef(0)
    const dismissedRef = useRef(false)

    // Step 3 is the dismissal state (Steps 0, 1, 2 show content)
    const TOTAL_STEPS = 3

    const handleAdvance = useCallback(() => {
        const now = Date.now()
        if (now - lastScrollTime.current < COOLDOWN_DURATION) return
        if (dismissedRef.current) return

        lastScrollTime.current = now

        setCurrentStep((prev) => {
            const next = prev + 1

            if (next >= TOTAL_STEPS) {
                // Dismiss
                dismissedRef.current = true
                setIsDismissing(true)
                sessionStorage.setItem('intro_ran', 'true')

                // Wait for exit animation then unmount
                setTimeout(() => {
                    setShouldRender(false)
                    document.documentElement.style.overflow = ''
                    document.body.style.overflow = ''
                }, 900) // Match exit animation duration

                return prev
            }

            return next
        })
    }, [])

    useEffect(() => {
        // 1. Check if we should run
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
                    e.preventDefault()
                    handleAdvance()
                }
                return
            }

            // For wheel/touch
            // Check delta to ensure it's a "forward/down" intention if needed?
            // User just said "Each user scroll advances", usually implies 'down' or 'any substantial scroll'.
            // Simple debounce is usually enough.

            handleAdvance()
        }

        window.addEventListener('wheel', handleInput, { passive: false })
        window.addEventListener('touchmove', handleInput, { passive: false })
        window.addEventListener('keydown', handleInput)

        return () => {
            window.removeEventListener('wheel', handleInput)
            window.removeEventListener('touchmove', handleInput)
            window.removeEventListener('keydown', handleInput)
            // Cleanup scroll lock
            document.documentElement.style.overflow = ''
            document.body.style.overflow = ''
        }
    }, [handleAdvance])

    if (!shouldRender) return null

    return (
        <div
            className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-all duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${isDismissing ? 'opacity-0 -translate-y-full' : 'opacity-100 translate-y-0'
                }`}
        >
            {/* Cinematic Background Layer */}
            <IntroCinematicBg />

            {/* Subtle Vignette Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none z-0" />

            <div className="relative w-full max-w-4xl px-6 text-center z-10">
                {/* Step 0 */}
                <div
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-out transform ${currentStep === 0
                        ? 'opacity-100 translate-y-0 scale-100'
                        : currentStep > 0
                            ? 'opacity-0 -translate-y-8 scale-95 pointer-events-none'
                            : 'opacity-0 translate-y-8 scale-105 pointer-events-none'
                        }`}
                >
                    <h1 className="text-4xl md:text-7xl font-display font-bold text-rvu-gold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                        The countdown ends right now.
                    </h1>
                </div>

                {/* Step 1 */}
                <div
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-out transform ${currentStep === 1
                        ? 'opacity-100 translate-y-0 scale-100'
                        : currentStep > 1
                            ? 'opacity-0 -translate-y-8 scale-95 pointer-events-none'
                            : currentStep < 1
                                ? 'opacity-0 translate-y-8 scale-105 pointer-events-none' // Waiting to enter
                                : ''
                        }`}
                >
                    <h2 className="text-3xl md:text-6xl font-display font-bold text-rvu-gold leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                        Everything you’ve been waiting for starts today.
                    </h2>
                </div>

                {/* Step 2 */}
                <div
                    className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-out transform ${currentStep === 2
                        ? 'opacity-100 translate-y-0 scale-100'
                        : currentStep < 2
                            ? 'opacity-0 translate-y-8 scale-105 pointer-events-none'
                            : ''
                        }`}
                >
                    <p className="text-rvu-gold font-sans text-xs sm:text-sm font-semibold tracking-[0.3em] mb-6 uppercase opacity-90 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                        RV UNIVERSITY PRESENTS
                    </p>
                    <h1 className="text-6xl md:text-9xl font-display font-bold text-rvu-gold drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
                        Tarang
                    </h1>
                </div>
            </div>

            {/* Scroll Hint (Persistent until dismiss) */}
            <div className={`absolute bottom-8 left-0 right-0 transition-opacity duration-500 z-10 ${isDismissing ? 'opacity-0' : 'opacity-60'}`}>
                <p className="text-rvu-muted-gold font-sans text-xs uppercase tracking-widest animate-bounce-subtle text-center drop-shadow-md">
                    {currentStep < 2 ? 'Scroll to continue' : 'Scroll to enter'}
                </p>
            </div>
        </div>
    )
}
