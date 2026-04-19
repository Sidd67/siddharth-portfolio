import React from 'react'
import { motion } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'
import { Mail, Heart } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'

export default function Footer({ darkMode }) {
  const year = new Date().getFullYear()
  const links = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className={`relative pt-16 pb-8 px-4 ${darkMode ? 'bg-[#08081a] border-t border-white/5' : 'bg-white border-t border-gray-100'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="text-3xl font-black gradient-text mb-3">{'<Sidd />'}</div>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
              Full Stack Developer & AI Enthusiast crafting beautiful, performant web experiences.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { href: personalInfo.github, icon: <FaGithub size={18} /> },
                { href: personalInfo.leetcode, icon: <SiLeetcode size={18} /> },
                { href: personalInfo.linkedin, icon: <FaLinkedinIn size={18} /> },
                { href: `https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`, icon: <Mail size={18} /> },
              ].map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className={`p-2.5 rounded-xl ${
                    darkMode ? 'glass text-slate-400 hover:text-indigo-400' : 'bg-gray-100 text-gray-600 hover:text-indigo-600'
                  } transition-colors`}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Links</h3>
            <ul className="space-y-2">
              {links.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`text-sm transition-colors hover:text-indigo-400 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Contact</h3>
            <div className={`space-y-2 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
              <p>📧 {personalInfo.email}</p>
              <p>📱 {personalInfo.phone}</p>
              <p>📍 {personalInfo.location}</p>
            </div>
            <a
              href="/resume.pdf"
              download
              className="inline-flex mt-6 px-5 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className={`pt-8 border-t ${darkMode ? 'border-white/10' : 'border-gray-100'} flex flex-col md:flex-row items-center justify-between gap-4`}>
          <p className={`text-sm ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
            © {year} Siddharth Keshari. All rights reserved.
          </p>
          <p className={`text-sm flex items-center gap-1 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
            Made with <Heart size={14} className="text-pink-500 fill-pink-500" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
