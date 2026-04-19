import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data/portfolioData'
import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

export default function Projects({ darkMode }) {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
            My Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onHoverStart={() => setHovered(project.id)}
              onHoverEnd={() => setHovered(null)}
              onClick={() => {
                const url = (project.live && project.live !== '#') ? project.live : project.github
                if (url) window.open(url, '_blank')
              }}
              className={`group relative overflow-hidden rounded-3xl card-hover cursor-pointer ${
                darkMode ? 'glass' : 'bg-white shadow-xl shadow-indigo-100/50'
              }`}
            >
              {/* Top gradient bar */}
              <div className={`h-2 bg-gradient-to-r ${project.color}`} />

              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-4xl mb-3">{project.icon}</div>
                    <h3 className={`text-2xl font-black mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {project.title}
                    </h3>
                    <p className={`text-sm font-semibold ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                      {project.subtitle}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <motion.a
                      whileHover={{ scale: 1.15 }}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2.5 rounded-xl transition-colors ${
                        darkMode ? 'bg-white/10 text-slate-300 hover:text-white' : 'bg-gray-100 text-gray-600 hover:text-gray-900'
                      }`}
                      aria-label="GitHub"
                    >
                      <FaGithub size={18} />
                    </motion.a>
                    {project.live && (
                      <motion.a
                        whileHover={{ scale: 1.15 }}
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/40 transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </motion.a>
                    )}
                  </div>
                </div>

                <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(tech => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        darkMode
                          ? 'bg-white/10 text-slate-300'
                          : 'bg-indigo-50 text-indigo-700'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover glow effect */}
              <AnimatePresence>
                {hovered === project.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.05 }}
                    exit={{ opacity: 0 }}
                    className={`absolute inset-0 pointer-events-none bg-gradient-to-br ${project.color}`}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/Sidd67"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300 hover:scale-105 ${
              darkMode
                ? 'glass text-slate-300 hover:text-white glow-hover'
                : 'bg-white shadow-xl text-gray-700 hover:text-gray-900 hover:shadow-indigo-100'
            }`}
          >
            <FaGithub size={20} />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
