import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skills } from '../data/portfolioData'

const skillCategories = [
  { title: 'Languages', icon: '💻', data: skills.languages, color: 'from-indigo-500 to-purple-600' },
  { title: 'Frontend', icon: '⚛️', data: skills.frontend, color: 'from-blue-500 to-cyan-500' },
  { title: 'Backend', icon: '🔗', data: skills.backend, color: 'from-green-500 to-teal-500' },
  { title: 'Database', icon: '🗄️', data: skills.database, color: 'from-orange-500 to-amber-500' },
]

const toolIcons = {
  github: '🐙', chart: '📊', table: '📋', code: '🔢', eye: '👁️',
  layers: '📐', cpu: '🧠', database: '🗄️'
}

function SkillBar({ skill, color, darkMode, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className={`text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
          {skill.name}
        </span>
        <span className={`text-sm font-bold ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
          {skill.level}%
        </span>
      </div>
      <div className={`w-full h-2.5 rounded-full ${darkMode ? 'bg-white/10' : 'bg-gray-200'}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  )
}

export default function Skills({ darkMode }) {
  return (
    <section id="skills" className={`section-padding ${darkMode ? 'bg-[#0d0d1f]' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
            My Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2">
            Technical <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        {/* Skill Bars Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className={`p-8 rounded-3xl ${darkMode ? 'glass' : 'bg-white shadow-xl shadow-indigo-100/50'}`}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{cat.title}</h3>
              </div>
              {cat.data.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  color={cat.color}
                  darkMode={darkMode}
                  delay={si * 0.15 + ci * 0.05}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tools section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className={`text-xl font-bold mb-8 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
            🛠️ Tools & Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ scale: 1.1, y: -4 }}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold cursor-default transition-all ${
                  darkMode
                    ? 'glass text-slate-300 hover:text-indigo-400 hover:border-indigo-500/50'
                    : 'bg-white shadow-md text-gray-700 hover:text-indigo-600 hover:shadow-indigo-100'
                }`}
              >
                <span>{toolIcons[tool.icon]}</span>
                {tool.name}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
