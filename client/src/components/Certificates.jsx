import React from 'react'
import { motion } from 'framer-motion'
import { certificates } from '../data/portfolioData'

export default function Certificates({ darkMode }) {
  return (
    <section id="certificates" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
            Achievements
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2">
            Certificates & <span className="gradient-text">Awards</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`relative overflow-hidden rounded-2xl p-5 text-center cursor-default card-hover ${
                darkMode ? 'glass' : 'bg-white shadow-lg shadow-indigo-100/50'
              }`}
            >
              {/* Color streak */}
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cert.color}`} />
              <div className={`w-12 h-12 mx-auto mb-3 rounded-2xl flex items-center justify-center text-2xl bg-gradient-to-br ${cert.color} bg-opacity-10`}>
                {cert.icon}
              </div>
              <h4 className={`font-bold text-sm mb-1 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {cert.name}
              </h4>
              <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
                {cert.issuer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
