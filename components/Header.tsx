'use client'

import { motion } from 'framer-motion'

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full py-6 px-4 glass"
    >
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
          >
            <span className="text-white text-xl font-bold">⏰</span>
          </motion.div>
          <span className="text-white font-bold text-xl">AgeCalc Pro</span>
        </div>

        <nav className="hidden md:flex space-x-6">
          <a href="#calculator" className="text-gray-300 hover:text-white transition-colors">Calculator</a>
          <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
          <a href="#about" className="text-gray-300 hover:text-white transition-colors">About</a>
        </nav>
      </div>
    </motion.header>
  )
}
