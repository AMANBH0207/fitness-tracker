'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Heart, Mail, CheckCircle } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // TODO: Connect to actual password reset API
      await new Promise((resolve) => setTimeout(resolve, 500))

      if (email) {
        setSubmitted(true)
      } else {
        setError('Please enter your email address')
      }
    } catch (err) {
      setError('Failed to process request. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="space-y-8">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-foreground">FitTrack</span>
        </div>

        {/* Success Message */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <CheckCircle className="w-16 h-16 text-emerald-500" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Check Your Email</h1>
          <p className="text-muted-foreground mb-4">
            We&apos;ve sent a password reset link to <strong>{email}</strong>
          </p>
          <p className="text-muted-foreground text-sm">
            Click the link in the email to reset your password. If you don&apos;t see it, check your spam folder.
          </p>
        </div>

        {/* Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
          <p className="font-medium text-blue-700">Tips:</p>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Check your spam or junk folder</li>
            <li>• The link will expire in 24 hours</li>
            <li>• You&apos;ll be able to set a new password</li>
          </ul>
        </div>

        {/* Back to Login */}
        <div className="text-center">
          <p className="text-muted-foreground mb-2">Remember your password?</p>
          <Link href="/auth/login" className="text-emerald-600 hover:text-emerald-700 font-medium">
            Back to Sign In
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Logo */}
      <div className="flex items-center justify-center gap-2">
        <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
          <Heart className="w-6 h-6 text-white" />
        </div>
        <span className="text-2xl font-bold text-foreground">FitTrack</span>
      </div>

      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Forgot Password?</h1>
        <p className="text-muted-foreground">Enter your email address and we&apos;ll send you a link to reset your password</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Reset Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2 pl-10 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2 px-4 bg-emerald-500 text-white font-medium rounded-lg hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>

      {/* Information */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
        <p className="text-sm text-emerald-700">
          <strong>Didn&apos;t receive an email?</strong> Make sure you&apos;re checking the email address associated with your account. If you still don&apos;t see it, please contact our support team.
        </p>
      </div>

      {/* Back to Login */}
      <div className="text-center">
        <p className="text-muted-foreground">
          Remember your password?{' '}
          <Link href="/login" className="text-emerald-600 hover:text-emerald-700 font-medium">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  )
}
