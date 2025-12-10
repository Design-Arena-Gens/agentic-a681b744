'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="w-full py-8 px-4 mt-20 glass"
    >
      <div className="container mx-auto text-center">
        <p className="text-gray-400 mb-4">
          Calculate your age with precision and style
        </p>
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Privacy</a>
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Terms</a>
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Contact</a>
        </div>
        <p className="text-gray-500 text-sm">
          © {currentYear} AgeCalc Pro. All rights reserved.
        </p>
      </div>
    </motion.footer>
  )
}
