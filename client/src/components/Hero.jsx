import React from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { personalInfo } from '../data/portfolioData'
import { Mail, ArrowDown, Download } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'

export default function Hero({ darkMode }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 -left-20 w-96 h-96 rounded-full blur-3xl opacity-20 ${darkMode ? 'bg-indigo-600' : 'bg-indigo-400'}`} />
        <div className={`absolute bottom-1/4 -right-20 w-96 h-96 rounded-full blur-3xl opacity-20 ${darkMode ? 'bg-purple-600' : 'bg-purple-400'}`} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-5 ${darkMode ? 'bg-pink-600' : 'bg-pink-400'}`} />
      </div>

      {/* Grid pattern */}
      <div className={`absolute inset-0 opacity-[0.03] ${darkMode ? 'block' : 'hidden'}`}
        style={{
          backgroundImage: 'linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-6 ${
                darkMode ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-indigo-50 text-indigo-600 border border-indigo-200'
              }`}>
                👋 Welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black mb-4 leading-tight"
            >
              Hi, I'm{' '}
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl sm:text-3xl font-bold mb-6 min-h-[2.5rem]"
            >
              <span className={darkMode ? 'text-slate-300' : 'text-gray-600'}>I'm a </span>
              <TypeAnimation
                sequence={personalInfo.taglines.flatMap(t => [t, 2000])}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="gradient-text"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
            >
              <a
                href="#contact"
                className="px-8 py-3.5 gradient-bg text-white font-bold rounded-2xl glow hover:opacity-90 transition-all duration-300 hover:scale-105"
              >
                Get In Touch
              </a>
              <a
                href="/resume.pdf"
                download
                className={`px-8 py-3.5 font-bold rounded-2xl border-2 flex items-center gap-2 transition-all duration-300 hover:scale-105 ${
                  darkMode
                    ? 'border-indigo-500/50 text-indigo-400 hover:bg-indigo-500/10'
                    : 'border-indigo-400 text-indigo-600 hover:bg-indigo-50'
                }`}
              >
                <Download size={18} /> Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {[
                { href: personalInfo.github, icon: <FaGithub size={22} />, label: 'GitHub' },
                { href: personalInfo.leetcode, icon: <SiLeetcode size={22} />, label: 'LeetCode' },
                { href: personalInfo.linkedin, icon: <FaLinkedinIn size={22} />, label: 'LinkedIn' },
                { href: `https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`, icon: <Mail size={22} />, label: 'Email' },
              ].map(social => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-3 rounded-xl transition-colors ${
                    darkMode
                      ? 'bg-white/10 text-slate-300 hover:text-indigo-400 hover:bg-indigo-500/20'
                      : 'bg-black/5 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'
                  }`}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative flex-shrink-0"
          >
            {/* Decorative ring */}
            <div className="absolute inset-0 rounded-full gradient-bg blur-xl opacity-30 scale-110" />
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-indigo-500/30 glow">
              <img
                src="/photo.png"
                alt="Siddharth Keshari"
                className="w-full h-full object-cover object-top"
                onError={e => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'flex'
                }}
              />
              <div
                className="w-full h-full gradient-bg items-center justify-center text-8xl font-black"
                style={{ display: 'none' }}
              >
                S
              </div>
            </div>
            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className={`absolute -bottom-4 -left-4 px-4 py-2 rounded-2xl text-sm font-semibold shadow-xl ${
                darkMode ? 'glass text-white' : 'bg-white text-gray-800 shadow-indigo-100'
              }`}
            >
              🚀 B.Tech CSE
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
              className={`absolute -top-4 -right-4 px-4 py-2 rounded-2xl text-sm font-semibold shadow-xl ${
                darkMode ? 'glass text-white' : 'bg-white text-gray-800 shadow-indigo-100'
              }`}
            >
              ⚡ Full Stack Dev
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className={`text-xs font-medium ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>Scroll down</span>
          <ArrowDown size={18} className={darkMode ? 'text-slate-500' : 'text-gray-400'} />
        </motion.div>
      </div>
    </section>
  )
}
