'use client'

import { useState } from 'react'
import PageShell from '@/components/PageShell'
import Section from '@/components/Section'
import Link from 'next/link'

export default function LoginPage() {
  // TODO: Integrate with Firebase Auth
  // This will use firebase.auth().signInWithEmailAndPassword() or similar
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    // Placeholder - implement Firebase Auth login
    console.log('Login attempt:', { email, password })
    alert('Login functionality will be implemented with Firebase Auth')
  }

  return (
    <PageShell title="Login" description="Sign in to your RVU Fest account">
      <Section className="py-8">
        <div className="max-w-md mx-auto">
          <div className="border border-rvu-gold/20 rounded-lg p-8 bg-rvu-navy/30">
            <form onSubmit={handleSubmit} className="space-y-6">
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
                  htmlFor="password"
                  className="block text-sm font-medium text-rvu-gold mb-2"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  required
                  className="w-full px-4 py-3 bg-rvu-black border border-rvu-gold/20 rounded-lg text-rvu-gold placeholder-rvu-muted-gray focus:outline-none focus:border-rvu-gold transition-colors"
                  placeholder="Enter your password"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="mr-2 accent-rvu-gold"
                  />
                  <span className="text-rvu-muted-gray">Remember me</span>
                </label>
                <Link
                  href="#"
                  className="text-rvu-gold hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-rvu-gold text-rvu-black font-bold rounded-lg hover:bg-rvu-muted-gold transition-colors"
              >
                Sign In
              </button>

              <div className="text-center text-sm text-rvu-muted-gray">
                Don&apos;t have an account?{' '}
                <Link href="/signup" className="text-rvu-gold hover:underline font-medium">
                  Sign up
                </Link>
              </div>
            </form>

            <div className="mt-6 pt-6 border-t border-rvu-gold/20">
              <p className="text-xs text-rvu-muted-gray text-center">
                {/* TODO: Firebase Auth integration
                    - Use firebase.auth().signInWithEmailAndPassword(email, password)
                    - Handle auth state changes with onAuthStateChanged
                    - Redirect to dashboard/home on successful login
                    - Display error messages for invalid credentials
                */}
                Authentication will be handled via Firebase Auth
              </p>
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  )
}
