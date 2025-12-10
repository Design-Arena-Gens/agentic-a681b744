'use client'

import { motion } from 'framer-motion'

interface StatCardProps {
  label: string
  value: number
  icon: string
  color: string
  delay: number
}

export default function StatCard({ label, value, icon, color, delay }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className={`glass rounded-2xl p-6 text-center bg-gradient-to-br ${color} bg-opacity-10 hover:shadow-2xl transition-all duration-300`}
    >
      <div className="text-4xl mb-3 animate-float">{icon}</div>
      <div className="text-4xl md:text-5xl font-bold text-white mb-2">
        {value}
      </div>
      <div className="text-gray-300 text-sm uppercase tracking-wider font-semibold">
        {label}
      </div>
    </motion.div>
  )
}
