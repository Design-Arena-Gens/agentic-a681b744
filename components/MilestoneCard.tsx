'use client'

import { motion } from 'framer-motion'

interface MilestoneCardProps {
  icon: string
  title: string
  value: string
  subtitle: string
  color: string
}

export default function MilestoneCard({ icon, title, value, subtitle, color }: MilestoneCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.03 }}
      className={`glass rounded-2xl p-6 bg-gradient-to-br ${color} bg-opacity-10 hover:shadow-2xl transition-all duration-300`}
    >
      <div className="flex items-center space-x-4">
        <div className="text-5xl">{icon}</div>
        <div className="flex-1">
          <div className="text-gray-400 text-sm uppercase tracking-wider mb-1">
            {title}
          </div>
          <div className="text-2xl md:text-3xl font-bold text-white mb-1">
            {value}
          </div>
          <div className="text-gray-300 text-sm">
            {subtitle}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
