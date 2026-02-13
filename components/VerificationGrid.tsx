'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

interface VerificationGridProps {
    onVerify: () => void
}

export default function VerificationGrid({ onVerify }: VerificationGridProps) {
    const [selected, setSelected] = useState<Set<number>>(new Set())
    const totalPhotos = 9

    const togglePhoto = (index: number) => {
        const newSelected = new Set(selected)
        if (newSelected.has(index)) {
            newSelected.delete(index)
        } else {
            newSelected.add(index)
        }
        setSelected(newSelected)
    }

    const handleVerify = () => {
        if (selected.size === totalPhotos) {
            onVerify()
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            className="bg-[#FFFDD0] border border-[#D4AF37] rounded-lg shadow-2xl overflow-hidden max-w-md w-full"
        >
            <div className="bg-[#5D0E11] p-4 text-center border-b-4 double border-[#D4AF37]">
                <h2 className="font-playfair text-[#D4AF37] text-xl font-bold uppercase tracking-widest">Select all images with</h2>
                <p className="font-dancing text-[#F9E27E] text-2xl">your valentine</p>
            </div>

            <div className="grid grid-cols-3 gap-1 p-2 bg-[#5D0E11]/5">
                {[...Array(totalPhotos)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => togglePhoto(i)}
                        className={`relative aspect-square cursor-pointer overflow-hidden rounded-sm border-2 transition-all duration-300 ${selected.has(i) ? 'border-[#D4AF37] shadow-[0_0_15px_#D4AF37]' : 'border-transparent'}`}
                    >
                        <motion.img
                            src="/PDP.png"
                            alt="Valentine"
                            className="w-full h-full object-cover"
                            whileHover={{ scale: 1.1 }}
                        />
                        {selected.has(i) && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute inset-0 bg-[#D4AF37]/20 flex items-center justify-center p-1"
                            >
                                <Heart className="w-8 h-8 text-[#D4AF37] drop-shadow-lg fill-current animate-pulse" />
                            </motion.div>
                        )}
                    </motion.div>
                ))}
            </div>

            <div className="p-4 border-t border-[#D4AF37]/20">
                <button
                    onClick={handleVerify}
                    disabled={selected.size !== totalPhotos}
                    className={`w-full py-4 text-xl font-playfair font-bold uppercase tracking-widest transition-all duration-300 rounded ${selected.size === totalPhotos
                            ? 'bg-[#5D0E11] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#5D0E11] shadow-lg'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                >
                    Verify
                </button>
            </div>
        </motion.div>
    )
}
