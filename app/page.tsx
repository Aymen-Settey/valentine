'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Recaptcha from '@/components/Recaptcha'
import VerificationGrid from '@/components/VerificationGrid'
import Envelope from '@/components/Envelope'

export default function Home() {
  const [step, setStep] = useState<'recaptcha' | 'verification' | 'envelope'>('recaptcha')

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 overflow-hidden relative">
      <AnimatePresence mode="wait">
        {step === 'recaptcha' && (
          <Recaptcha key="recaptcha" onComplete={() => setStep('verification')} />
        )}

        {step === 'verification' && (
          <VerificationGrid key="verification" onVerify={() => setStep('envelope')} />
        )}

        {step === 'envelope' && (
          <Envelope key="envelope" />
        )}
      </AnimatePresence>
    </main>
  )
}
