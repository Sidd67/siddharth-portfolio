import React from 'react'
import { motion } from 'framer-motion'
import { personalInfo, education } from '../data/portfolioData'
import { MapPin, GraduationCap, Code2, Briefcase } from 'lucide-react'

const stats = [
  { value: '2+', label: 'Internships', icon: <Briefcase size={20} className="text-indigo-400" /> },
  { value: '4+', label: 'Projects', icon: <Code2 size={20} className="text-purple-400" /> },
  { value: '10+', label: 'Certificates', icon: <GraduationCap size={20} className="text-pink-400" /> },
  { value: '1360', label: 'TCS CodeVita Global Rank', icon: <span className="text-yellow-400 text-lg">🏆</span> },
]

export default function About({ darkMode }) {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
            Get To Know Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={`p-8 rounded-3xl ${darkMode ? 'glass' : 'bg-white shadow-xl shadow-indigo-100/50'}`}>
              <p className={`text-lg leading-relaxed mb-6 ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                {personalInfo.bio}
              </p>
              <div className={`flex items-center gap-2 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                <MapPin size={16} className="text-indigo-400" />
                {personalInfo.location}
              </div>
            </div>

            {/* Education */}
            <div className="mt-8 space-y-4">
              <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                🎓 Education
              </h3>
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`p-5 rounded-2xl border-l-4 border-indigo-500 ${
                    darkMode ? 'bg-white/5 hover:bg-white/10' : 'bg-white shadow-md hover:shadow-lg'
                  } transition-all duration-300`}
                >
                  <div className={`text-sm font-semibold mb-1 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                    {edu.period}
                  </div>
                  <div className={`font-bold text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {edu.degree}
                  </div>
                  <div className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    {edu.institution} · {edu.location}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className={`p-6 rounded-3xl text-center card-hover ${
                    darkMode ? 'glass' : 'bg-white shadow-xl shadow-indigo-100/50'
                  }`}
                >
                  <div className="flex justify-center mb-3">{stat.icon}</div>
                  <div className="text-3xl font-black gradient-text mb-1">{stat.value}</div>
                  <div className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* What I do */}
            <div className={`p-8 rounded-3xl ${darkMode ? 'glass' : 'bg-white shadow-xl shadow-indigo-100/50'}`}>
              <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                💡 What I Bring
              </h3>
              <div className="space-y-4">
                {[
                  { icon: '⚛️', title: 'React Development', desc: 'Building pixel-perfect, performant UIs' },
                  { icon: '🔗', title: 'REST API Design', desc: 'Scalable backends with Node.js & Express' },
                  { icon: '🤖', title: 'AI & ML', desc: 'Computer vision & predictive modeling' },
                  { icon: '📊', title: 'Data Analytics', desc: 'Insights using Power BI & Python' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <div className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.title}</div>
                      <div className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
