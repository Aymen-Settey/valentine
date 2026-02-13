'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'

interface RecaptchaProps {
    onComplete: () => void
}

export default function Recaptcha({ onComplete }: RecaptchaProps) {
    const [checked, setChecked] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleCheck = () => {
        if (!checked && !loading) {
            setLoading(true)
            setTimeout(() => {
                setLoading(false)
                setChecked(true)
                setTimeout(onComplete, 1000)
            }, 1500)
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-[#FFFDD0] border-2 border-[#D4AF37] rounded p-6 w-[320px] shadow-2xl relative overflow-hidden"
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    {loading ? (
                        <Loader2 className="text-[#5D0E11] w-8 h-8 animate-spin" />
                    ) : (
                        <div
                            onClick={handleCheck}
                            className={`w-8 h-8 border-2 border-[#D4AF37] rounded flex items-center justify-center cursor-pointer transition-colors ${checked ? 'bg-[#D4AF37]' : 'bg-white'}`}
                        >
                            {checked && <Check className="text-[#5D0E11] w-6 h-6" />}
                        </div>
                    )}
                    <span className="font-playfair text-[#5D0E11] font-bold text-lg">I'm not a robot</span>
                </div>
                <div className="flex flex-col items-center opacity-70">
                    <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" alt="reCAPTCHA" className="w-8 h-8 grayscale contrast-150 sepia" />
                    <span className="text-[10px] text-[#5D0E11]">reCAPTCHA</span>
                    <span className="text-[8px] text-[#5D0E11]">Privacy - Terms</span>
                </div>
            </div>

            {/* Decorative Shine Effect */}
            <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'linear', delay: 1 }}
                className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
            />
        </motion.div>
    )
}
