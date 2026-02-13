'use client'

import { motion } from 'framer-motion'

export default function Loader() {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-50">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-16 h-16 border-4 border-[#5D0E11] border-t-transparent rounded-full"
            />
        </div>
    )
}
