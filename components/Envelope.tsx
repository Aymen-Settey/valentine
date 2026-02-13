'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Heart } from 'lucide-react'

export default function Envelope() {
    const [isOpen, setIsOpen] = useState(false)

    const handleOpen = () => {
        if (!isOpen) {
            setIsOpen(true)
            // Trigger confetti
            const duration = 5 * 1000
            const animationEnd = Date.now() + duration
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

            const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min

            const interval: any = setInterval(function () {
                const timeLeft = animationEnd - Date.now()

                if (timeLeft <= 0) {
                    return clearInterval(interval)
                }

                const particleCount = 50 * (timeLeft / duration)
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } })
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } })
            }, 250)
        }
    }

    // Floating Balloons/Hearts/Bears Animation - Infinite Loop
    const floatingItems = Array.from({ length: 40 }).map((_, i) => {
        const types = ['balloon', 'heart', 'bear']
        const type = types[Math.floor(Math.random() * 3)]
        return {
            id: i,
            left: `${Math.random() * 100}%`,
            delay: Math.random() * 20,
            duration: 15 + Math.random() * 10,
            scale: 0.5 + Math.random() * 0.5,
            sway: 30 + Math.random() * 50,
            type: type,
            color: ['#D4AF37', '#8B1E22', '#F9E27E', '#C21807'][Math.floor(Math.random() * 4)],
            bearColor: Math.random() > 0.5 ? '#8B4513' : '#F5F5F5' // Brown or White
        }
    })

    return (
        <div className="relative flex items-center justify-center min-h-[900px] perspective-1000 overflow-hidden w-full">
            {/* Background Floating Animation */}
            <AnimatePresence>
                {isOpen && floatingItems.map((item) => (
                    <motion.div
                        key={item.id}
                        initial={{ y: '110vh', opacity: 0 }}
                        animate={{
                            y: '-120vh',
                            opacity: [0, 1, 1, 0],
                            x: [0, item.sway, -item.sway, 0, item.sway]
                        }}
                        transition={{
                            duration: item.duration,
                            delay: item.delay,
                            ease: "linear",
                            repeat: Infinity,
                            repeatType: "loop"
                        }}
                        style={{
                            position: 'absolute',
                            left: item.left,
                            scale: item.scale,
                            zIndex: 0
                        }}
                    >
                        {item.type === 'heart' ? (
                            <Heart
                                className="w-12 h-12 drop-shadow-lg"
                                fill={item.color}
                                stroke="none"
                            />
                        ) : item.type === 'bear' ? (
                            <svg width="60" height="70" viewBox="0 0 50 60" className="drop-shadow-xl overflow-visible">
                                <g fill={item.bearColor}>
                                    {/* Ears */}
                                    <circle cx="10" cy="15" r="8" />
                                    <circle cx="40" cy="15" r="8" />
                                    {/* Body */}
                                    <ellipse cx="25" cy="45" rx="18" ry="14" />
                                    {/* Head */}
                                    <circle cx="25" cy="25" r="16" />
                                    {/* Inner Ears */}
                                    <circle cx="10" cy="15" r="4" fill="#E6C2C2" opacity="0.8" />
                                    <circle cx="40" cy="15" r="4" fill="#E6C2C2" opacity="0.8" />
                                </g>
                                {/* Face Details */}
                                <g fill="#333">
                                    <circle cx="18" cy="22" r="2" />
                                    <circle cx="32" cy="22" r="2" />
                                    <ellipse cx="25" cy="28" rx="5" ry="3" fill="#FFFDD0" />
                                    <circle cx="25" cy="27" r="1.5" />
                                </g>
                                {/* Bow Tie */}
                                <path d="M20 38 L30 38 L30 46 L20 46 Z" fill="#D4AF37" transform="rotate(45 25 42)" />
                                <circle cx="25" cy="42" r="2" fill="#8B1E22" />
                            </svg>
                        ) : (
                            <svg width="60" height="150" viewBox="0 0 60 150" className="drop-shadow-xl overflow-visible">
                                <defs>
                                    <radialGradient id={`grad-${item.id}`} cx="30%" cy="30%" r="70%">
                                        <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                                        <stop offset="100%" stopColor={item.color} />
                                    </radialGradient>
                                </defs>
                                {/* String */}
                                <motion.path
                                    d="M30 70 Q 30 110 50 150"
                                    stroke="rgba(255,255,255,0.6)"
                                    strokeWidth="1"
                                    fill="none"
                                    animate={{ d: ["M30 70 Q 30 110 50 150", "M30 70 Q 30 110 10 150", "M30 70 Q 30 110 50 150"] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                />
                                {/* Balloon Body */}
                                <ellipse cx="30" cy="35" rx="28" ry="35" fill={`url(#grad-${item.id})`} />
                                {/* Reflection */}
                                <ellipse cx="20" cy="20" rx="8" ry="12" fill="white" opacity="0.3" transform="rotate(-30 20 20)" />
                                {/* Knot */}
                                <polygon points="26,68 34,68 30,74" fill={item.color} />
                            </svg>
                        )}
                    </motion.div>
                ))}
            </AnimatePresence>

            <motion.div
                className="relative cursor-pointer z-10"
                onClick={handleOpen}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                {/* Envelope Container */}
                <div className={`relative w-[320px] h-[220px] bg-[#5D0E11] rounded-b-lg shadow-2xl transition-all duration-1000 ${isOpen ? 'translate-y-[150px]' : ''}`}>

                    {/* Flap (Background) - The part behind the letter */}
                    <div className="absolute top-0 left-0 w-full h-[110px] bg-[#4a0b0e] origin-bottom transform rotate-x-180 z-0"></div>

                    {/* Letter */}
                    <motion.div
                        className="absolute left-[10px] right-[10px] bg-[#FFFDD0] p-8 text-center shadow-md z-10 flex flex-col items-center justify-start pt-12 font-playfair text-[#5D0E11] rounded border border-[#D4AF37]/30"
                        initial={{ top: 0, height: '100%' }}
                        animate={isOpen ? { top: -350, height: '550px' } : { top: 10, height: '90%' }}
                        transition={{ duration: 1.2, delay: 0.2, type: 'spring', damping: 15 }}
                    >
                        <AnimatePresence>
                            {isOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1, duration: 0.8 }}
                                    className="w-full"
                                >
                                    <Heart className="w-16 h-16 text-[#D4AF37] fill-current mx-auto mb-6 animate-pulse" />

                                    <div className="space-y-6">
                                        <p className="font-playfair text-lg italic leading-relaxed text-[#8B1E22]">
                                            "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine."
                                        </p>
                                        <p className="font-dancing text-2xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#8B1E22] bg-clip-text text-transparent">
                                            Happy Valentine's Day!
                                        </p>
                                        <p className="text-sm font-montserrat text-[#5D0E11]/70 mt-4">
                                            — Maya Angelou
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Front Pocket */}
                    <div className="absolute bottom-0 left-0 w-full h-full bg-[#5D0E11] z-20 rounded-b-lg [clip-path:polygon(0%_0%,_50%_40%,_100%_0%,_100%_100%,_0%_100%)] shadow-inner"></div>

                    {/* Flap (Foreground) - The part that opens */}
                    <motion.div
                        className="absolute top-0 left-0 w-full h-[110px] bg-[#6c1114] origin-top z-30 rounded-t-lg [clip-path:polygon(0%_0%,_100%_0%,_50%_100%)] shadow-lg"
                        animate={isOpen ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 30 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                    >
                        {/* Wax Seal */}
                        {!isOpen && (
                            <div className="absolute top-[35px] left-1/2 -translate-x-1/2 w-14 h-14 bg-[#D4AF37] rounded-full shadow-lg flex items-center justify-center z-40 border-4 border-[#b5952f]">
                                <Heart className="w-7 h-7 text-[#5D0E11] fill-current" />
                            </div>
                        )}
                    </motion.div>

                </div>
            </motion.div>
        </div>
    )
}
