'use client'

import { useEffect, useRef } from 'react'

export default function IntroCinematicBg() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let animationFrameId: number
        let particles: Particle[] = []
        let streaks: Streak[] = []
        let width = 0
        let height = 0
        let dpr = 1
        let isRunning = true

        // Configuration
        const cfg = {
            particleColorRGB: '215, 172, 84',
            particleRadMin: 1.5,
            particleRadMax: 3.5, // Increased slightly for visibility
            particleAlphaMin: 0.4,
            particleAlphaMax: 0.9,
            particleSpeed: 0.4,
            lineDist: 150,
            lineWidth: 1.0,
            glowBlur: 15,
            glowColor: 'rgba(215, 172, 84, 0.5)',
            streakCount: 5
        }

        class Particle {
            x: number
            y: number
            vx: number
            vy: number
            radius: number
            alpha: number

            constructor() {
                this.x = Math.random() * width
                this.y = Math.random() * height
                this.vx = (Math.random() - 0.5) * cfg.particleSpeed
                this.vy = (Math.random() - 0.5) * cfg.particleSpeed
                this.radius = Math.random() * (cfg.particleRadMax - cfg.particleRadMin) + cfg.particleRadMin
                this.alpha = Math.random() * (cfg.particleAlphaMax - cfg.particleAlphaMin) + cfg.particleAlphaMin
            }

            update() {
                this.x += this.vx
                this.y += this.vy

                if (this.x < 0) this.x = width
                if (this.x > width) this.x = 0
                if (this.y < 0) this.y = height
                if (this.y > height) this.y = 0
            }

            draw() {
                if (!ctx) return
                ctx.beginPath()
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(${cfg.particleColorRGB}, ${this.alpha})`
                ctx.fill()
            }
        }

        class Streak {
            x: number
            y: number
            length: number
            angle: number
            speed: number
            alpha: number

            constructor() {
                this.x = Math.random() * width
                this.y = Math.random() * height
                this.length = Math.random() * (300 - 100) + 100
                this.angle = Math.PI / 4 // 45 deg
                this.speed = Math.random() * 0.8 + 0.2
                this.alpha = Math.random() * 0.15 + 0.05
            }

            update() {
                this.x += Math.cos(this.angle) * this.speed
                this.y += Math.sin(this.angle) * this.speed
                if (this.x > width + this.length || this.y > height + this.length) {
                    this.x = -this.length
                    this.y = Math.random() * height
                }
            }

            draw() {
                if (!ctx) return
                ctx.beginPath()
                const ex = this.x + Math.cos(this.angle) * this.length
                const ey = this.y + Math.sin(this.angle) * this.length
                const g = ctx.createLinearGradient(this.x, this.y, ex, ey)
                g.addColorStop(0, `rgba(${cfg.particleColorRGB}, 0)`)
                g.addColorStop(0.5, `rgba(${cfg.particleColorRGB}, ${this.alpha})`)
                g.addColorStop(1, `rgba(${cfg.particleColorRGB}, 0)`)
                ctx.strokeStyle = g
                ctx.lineWidth = 1
                ctx.moveTo(this.x, this.y)
                ctx.lineTo(ex, ey)
                ctx.stroke()
            }
        }

        const handleResize = () => {
            const rect = canvas.getBoundingClientRect()
            if (rect.width === 0 || rect.height === 0) return

            width = rect.width
            height = rect.height
            dpr = window.devicePixelRatio || 1

            canvas.width = width * dpr
            canvas.height = height * dpr

            // Critical: Reset transform before scaling again to avoid compounding
            ctx.setTransform(1, 0, 0, 1, 0, 0)
            ctx.scale(dpr, dpr)

            // Re-init particles
            const area = width * height
            const count = Math.min(Math.max(Math.floor(area / 15000), 70), 160)

            particles = []
            for (let i = 0; i < count; i++) particles.push(new Particle())

            streaks = []
            for (let i = 0; i < cfg.streakCount; i++) streaks.push(new Streak())
        }

        const render = () => {
            if (!isRunning || !ctx) return

            // Clear uses width/height which are logical pixels
            ctx.clearRect(0, 0, width, height)

            // Draw Streaks
            streaks.forEach(s => { s.update(); s.draw() })

            // Draw Particles (with simple shadow for glow)
            ctx.shadowColor = cfg.glowColor
            ctx.shadowBlur = cfg.glowBlur
            particles.forEach(p => { p.update(); p.draw() })
            ctx.shadowBlur = 0 // Reset

            // Draw Connections
            ctx.lineWidth = cfg.lineWidth
            ctx.strokeStyle = `rgb(${cfg.particleColorRGB})`

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x
                    const dy = particles[i].y - particles[j].y
                    const dist = Math.sqrt(dx * dx + dy * dy)

                    if (dist < cfg.lineDist) {
                        const alpha = Math.max((1 - dist / cfg.lineDist) * 0.6, 0.1)
                        ctx.beginPath()
                        ctx.strokeStyle = `rgba(${cfg.particleColorRGB}, ${alpha})`
                        ctx.moveTo(particles[i].x, particles[i].y)
                        ctx.lineTo(particles[j].x, particles[j].y)
                        ctx.stroke()
                    }
                }
            }

            animationFrameId = requestAnimationFrame(render)
        }

        // Init sequence
        handleResize()

        // Reduced motion check
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            render() // Draw once
            isRunning = false
        } else {
            render()
        }

        window.addEventListener('resize', handleResize)

        return () => {
            isRunning = false
            window.removeEventListener('resize', handleResize)
            cancelAnimationFrame(animationFrameId)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="introBgCanvas pointer-events-none"
            style={{ opacity: 0.8 }}
        />
    )
}
