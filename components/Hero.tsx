'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative bg-gradient-to-br from-primary to-primary/80 text-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
            Master the Violin & Viola
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-100 max-w-2xl mx-auto">
            Professional private lessons tailored to your musical journey, taught by experienced instructor Shira Katsman
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="#contact"
              className="bg-secondary text-dark font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition transform hover:scale-105"
            >
              Book Your First Lesson
            </Link>
            <Link
              href="#lessons"
              className="border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-primary transition"
            >
              View Lesson Plans
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
