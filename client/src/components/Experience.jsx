import React from 'react'
import { motion } from 'framer-motion'
import { experience } from '../data/portfolioData'
import { MapPin, Calendar } from 'lucide-react'

export default function Experience({ darkMode }) {
  return (
    <section id="experience" className={`section-padding ${darkMode ? 'bg-[#0d0d1f]' : 'bg-slate-50'}`}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
            My Journey
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className={`absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 ${darkMode ? 'bg-white/10' : 'bg-gray-200'} md:-translate-x-0.5`} />

          <div className="space-y-10">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative flex items-start ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 pl-20 md:pl-0`}
              >
                {/* Timeline dot */}
                <div className={`absolute left-6 md:left-1/2 md:-translate-x-3.5 top-6 w-7 h-7 rounded-full border-4 border-indigo-500 z-10 bg-gradient-to-br ${exp.color} shadow-lg shadow-indigo-500/30`} />

                {/* Card - takes half width on desktop */}
                <div className={`flex-1 md:max-w-[calc(50%-3rem)] ${i % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`p-7 rounded-3xl transition-all duration-300 ${
                      darkMode ? 'glass hover:border-indigo-500/40' : 'bg-white shadow-xl shadow-indigo-100/60 hover:shadow-indigo-200/60'
                    }`}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-3xl">{exp.icon}</span>
                      <div>
                        <h3 className={`text-xl font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {exp.role}
                        </h3>
                        <p className={`font-bold text-sm ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                          {exp.company}
                        </p>
                        <p className={`text-xs font-medium ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
                          {exp.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 mb-4 text-xs">
                      <span className={`flex items-center gap-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                        <Calendar size={12} className="text-indigo-400" /> {exp.period}
                      </span>
                      <span className={`flex items-center gap-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                        <MapPin size={12} className="text-indigo-400" /> {exp.location}
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {exp.description.map((point, j) => (
                        <li key={j} className={`flex items-start gap-2 text-sm ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
