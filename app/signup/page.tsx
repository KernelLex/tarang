'use client'

import { useState } from 'react'
import PageShell from '@/components/PageShell'
import Section from '@/components/Section'
import Link from 'next/link'

export default function SignupPage() {
  const [passwordMatch, setPasswordMatch] = useState(true)

  // TODO: Integrate with Firebase Auth
  // This will use firebase.auth().createUserWithEmailAndPassword() or similar
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword') as string

    if (password !== confirmPassword) {
      setPasswordMatch(false)
      return
    }

    setPasswordMatch(true)

    // Placeholder - implement Firebase Auth signup
    console.log('Signup attempt:', { name, email, password })
    alert('Signup functionality will be implemented with Firebase Auth')
  }

  return (
    <PageShell title="Sign Up" description="Create your RVU Fest account">
      <Section className="py-8">
        <div className="max-w-md mx-auto">
          <div className="border border-rvu-gold/20 rounded-lg p-8 bg-rvu-navy/30">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-rvu-gold mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-rvu-black border border-rvu-gold/20 rounded-lg text-rvu-gold placeholder-rvu-muted-gray focus:outline-none focus:border-rvu-gold transition-colors"
                  placeholder="John Doe"
                />
              </div>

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
                  minLength={6}
                  className="w-full px-4 py-3 bg-rvu-black border border-rvu-gold/20 rounded-lg text-rvu-gold placeholder-rvu-muted-gray focus:outline-none focus:border-rvu-gold transition-colors"
                  placeholder="Minimum 6 characters"
                />
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-rvu-gold mb-2"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  required
                  minLength={6}
                  className={`w-full px-4 py-3 bg-rvu-black border rounded-lg text-rvu-gold placeholder-rvu-muted-gray focus:outline-none transition-colors ${
                    passwordMatch
                      ? 'border-rvu-gold/20 focus:border-rvu-gold'
                      : 'border-red-500 focus:border-red-500'
                  }`}
                  placeholder="Re-enter your password"
                  onChange={() => setPasswordMatch(true)}
                />
                {!passwordMatch && (
                  <p className="mt-1 text-sm text-red-400">Passwords do not match</p>
                )}
              </div>

              <div className="flex items-start text-sm">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="mt-1 mr-2 accent-rvu-gold"
                />
                <label htmlFor="terms" className="text-rvu-muted-gray">
                  I agree to the{' '}
                  <Link href="#" className="text-rvu-gold hover:underline">
                    Terms and Conditions
                  </Link>{' '}
                  and{' '}
                  <Link href="#" className="text-rvu-gold hover:underline">
                    Privacy Policy
                  </Link>
                </label>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-rvu-gold text-rvu-black font-bold rounded-lg hover:bg-rvu-muted-gold transition-colors"
              >
                Create Account
              </button>

              <div className="text-center text-sm text-rvu-muted-gray">
                Already have an account?{' '}
                <Link href="/login" className="text-rvu-gold hover:underline font-medium">
                  Sign in
                </Link>
              </div>
            </form>

            <div className="mt-6 pt-6 border-t border-rvu-gold/20">
              <p className="text-xs text-rvu-muted-gray text-center">
                {/* TODO: Firebase Auth integration
                    - Use firebase.auth().createUserWithEmailAndPassword(email, password)
                    - Create user profile document in Firestore with name and additional details
                    - Send email verification if required
                    - Handle auth state changes with onAuthStateChanged
                    - Redirect to dashboard/home on successful signup
                    - Display error messages for existing accounts or validation errors
                */}
                Authentication will be handled via Firebase Auth. User profiles will be stored in Firestore.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  )
}
