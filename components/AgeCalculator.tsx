'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  differenceInYears,
  differenceInMonths,
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  differenceInSeconds,
  format,
  addYears,
  startOfDay,
} from 'date-fns'
import StatCard from './StatCard'
import MilestoneCard from './MilestoneCard'

interface AgeStats {
  years: number
  months: number
  days: number
  hours: number
  minutes: number
  seconds: number
  totalDays: number
  totalHours: number
  totalMinutes: number
  totalSeconds: number
  nextBirthday: string
  daysUntilBirthday: number
  zodiacSign: string
  dayOfWeek: string
}

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('')
  const [targetDate, setTargetDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [ageStats, setAgeStats] = useState<AgeStats | null>(null)
  const [liveSeconds, setLiveSeconds] = useState(0)
  const [showResults, setShowResults] = useState(false)

  useEffect(() => {
    if (ageStats) {
      const interval = setInterval(() => {
        setLiveSeconds((prev) => prev + 1)
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [ageStats])

  const getZodiacSign = (date: Date): string => {
    const month = date.getMonth() + 1
    const day = date.getDate()

    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return '♈ Aries'
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return '♉ Taurus'
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return '♊ Gemini'
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return '♋ Cancer'
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return '♌ Leo'
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return '♍ Virgo'
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return '♎ Libra'
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return '♏ Scorpio'
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return '♐ Sagittarius'
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return '♑ Capricorn'
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return '♒ Aquarius'
    return '♓ Pisces'
  }

  const calculateAge = () => {
    if (!birthDate) return

    const birth = new Date(birthDate)
    const target = new Date(targetDate)

    if (birth > target) {
      alert('Birth date cannot be in the future!')
      return
    }

    const years = differenceInYears(target, birth)
    const months = differenceInMonths(target, birth) % 12
    const totalMonths = differenceInMonths(target, birth)

    const monthsDate = new Date(birth)
    monthsDate.setMonth(monthsDate.getMonth() + totalMonths)
    const days = differenceInDays(target, monthsDate)

    const totalDays = differenceInDays(target, birth)
    const totalHours = differenceInHours(target, birth)
    const totalMinutes = differenceInMinutes(target, birth)
    const totalSeconds = differenceInSeconds(target, birth)

    const hours = totalHours % 24
    const minutes = totalMinutes % 60
    const seconds = totalSeconds % 60

    const nextBirthday = addYears(
      new Date(target.getFullYear(), birth.getMonth(), birth.getDate()),
      birth > new Date(target.getFullYear(), birth.getMonth(), birth.getDate()) ? 0 : 1
    )
    const daysUntilBirthday = differenceInDays(startOfDay(nextBirthday), startOfDay(target))

    const zodiacSign = getZodiacSign(birth)
    const dayOfWeek = format(birth, 'EEEE')

    setAgeStats({
      years,
      months,
      days,
      hours,
      minutes,
      seconds,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      nextBirthday: format(nextBirthday, 'MMMM dd, yyyy'),
      daysUntilBirthday,
      zodiacSign,
      dayOfWeek,
    })
    setLiveSeconds(totalSeconds)
    setShowResults(true)
  }

  const resetCalculator = () => {
    setShowResults(false)
    setBirthDate('')
    setTargetDate(format(new Date(), 'yyyy-MM-dd'))
    setAgeStats(null)
  }

  return (
    <div className="max-w-7xl mx-auto" id="calculator">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-8 md:p-12 shadow-2xl"
      >
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white text-lg font-semibold mb-3">
                    Birth Date
                  </label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    max={targetDate}
                    className="w-full px-6 py-4 rounded-xl bg-white/10 border-2 border-white/20 text-white text-lg focus:border-blue-500 focus:outline-none transition-all duration-300 hover:bg-white/15"
                  />
                </div>

                <div>
                  <label className="block text-white text-lg font-semibold mb-3">
                    Calculate Age On
                  </label>
                  <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    min={birthDate}
                    className="w-full px-6 py-4 rounded-xl bg-white/10 border-2 border-white/20 text-white text-lg focus:border-blue-500 focus:outline-none transition-all duration-300 hover:bg-white/15"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={calculateAge}
                disabled={!birthDate}
                className="w-full py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed animate-glow"
              >
                Calculate My Age ✨
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-white">Your Age Analysis</h2>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetCalculator}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all duration-300"
                >
                  Calculate Again
                </motion.button>
              </div>

              {ageStats && (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    <StatCard
                      label="Years"
                      value={ageStats.years}
                      icon="🎂"
                      color="from-pink-500 to-rose-500"
                      delay={0.1}
                    />
                    <StatCard
                      label="Months"
                      value={ageStats.months}
                      icon="📅"
                      color="from-purple-500 to-indigo-500"
                      delay={0.2}
                    />
                    <StatCard
                      label="Days"
                      value={ageStats.days}
                      icon="📆"
                      color="from-blue-500 to-cyan-500"
                      delay={0.3}
                    />
                    <StatCard
                      label="Hours"
                      value={ageStats.hours}
                      icon="⏰"
                      color="from-green-500 to-emerald-500"
                      delay={0.4}
                    />
                    <StatCard
                      label="Minutes"
                      value={ageStats.minutes}
                      icon="⏱️"
                      color="from-yellow-500 to-orange-500"
                      delay={0.5}
                    />
                    <StatCard
                      label="Seconds"
                      value={ageStats.seconds}
                      icon="⚡"
                      color="from-red-500 to-pink-500"
                      delay={0.6}
                    />
                  </div>

                  <div className="glass rounded-2xl p-6 space-y-4">
                    <h3 className="text-2xl font-bold text-white mb-4">Total Time</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-blue-400">
                          {ageStats.totalDays.toLocaleString()}
                        </div>
                        <div className="text-gray-400 mt-1">Total Days</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-purple-400">
                          {ageStats.totalHours.toLocaleString()}
                        </div>
                        <div className="text-gray-400 mt-1">Total Hours</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-pink-400">
                          {ageStats.totalMinutes.toLocaleString()}
                        </div>
                        <div className="text-gray-400 mt-1">Total Minutes</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-green-400">
                          {(liveSeconds).toLocaleString()}
                        </div>
                        <div className="text-gray-400 mt-1">Live Seconds ⚡</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <MilestoneCard
                      icon="🎉"
                      title="Next Birthday"
                      value={ageStats.nextBirthday}
                      subtitle={`In ${ageStats.daysUntilBirthday} days`}
                      color="from-blue-500 to-purple-500"
                    />
                    <MilestoneCard
                      icon={ageStats.zodiacSign.split(' ')[0]}
                      title="Zodiac Sign"
                      value={ageStats.zodiacSign.split(' ')[1]}
                      subtitle={`Born on ${ageStats.dayOfWeek}`}
                      color="from-purple-500 to-pink-500"
                    />
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="glass rounded-2xl p-6 text-center"
                  >
                    <p className="text-gray-300 text-lg">
                      🌟 You have been alive for{' '}
                      <span className="text-blue-400 font-bold">
                        {ageStats.totalDays.toLocaleString()}
                      </span>{' '}
                      amazing days!
                    </p>
                  </motion.div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mt-16 grid md:grid-cols-3 gap-8"
        id="features"
      >
        <div className="glass rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300">
          <div className="text-5xl mb-4">⚡</div>
          <h3 className="text-xl font-bold text-white mb-2">Lightning Fast</h3>
          <p className="text-gray-400">
            Get instant results with our optimized calculation engine
          </p>
        </div>
        <div className="glass rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300">
          <div className="text-5xl mb-4">🎯</div>
          <h3 className="text-xl font-bold text-white mb-2">Precise Results</h3>
          <p className="text-gray-400">
            Calculate age down to the exact second with accuracy
          </p>
        </div>
        <div className="glass rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300">
          <div className="text-5xl mb-4">🎨</div>
          <h3 className="text-xl font-bold text-white mb-2">Beautiful Design</h3>
          <p className="text-gray-400">
            Enjoy a stunning, modern interface with smooth animations
          </p>
        </div>
      </motion.div>
    </div>
  )
}
