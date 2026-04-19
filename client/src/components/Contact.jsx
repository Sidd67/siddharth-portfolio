import React, { useState } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import { personalInfo } from '../data/portfolioData'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'

const initialForm = { name: '', email: '', message: '' }

export default function Contact({ darkMode }) {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all fields.')
      return
    }
    setLoading(true)
    try {
      await axios.post('/api/contact', form)
      toast.success('Message sent! I\'ll get back to you soon 🚀')
      setForm(initialForm)
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to send. Try emailing directly.'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  const contactInfo = [
    { icon: <Mail size={20} />, label: 'Email', value: personalInfo.email, href: `https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}` },
    { icon: <Phone size={20} />, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: <MapPin size={20} />, label: 'Location', value: personalInfo.location, href: null },
    { icon: <FaLinkedinIn size={20} />, label: 'LinkedIn', value: 'linkedin.com/in/siddharth73', href: personalInfo.linkedin },
    { icon: <FaGithub size={20} />, label: 'GitHub', value: 'github.com/Sidd67', href: personalInfo.github },
    { icon: <SiLeetcode size={20} />, label: 'LeetCode', value: 'leetcode.com/u/Sidd5565', href: personalInfo.leetcode },
  ]

  return (
    <section id="contact" className={`section-padding ${darkMode ? 'bg-[#0d0d1f]' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
            Let's Talk
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className={`mt-4 text-lg max-w-xl mx-auto ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
            Have a project in mind or want to discuss opportunities? I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className={`p-8 rounded-3xl ${darkMode ? 'glass' : 'bg-white shadow-xl shadow-indigo-100/50'}`}>
              <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Contact Information
              </h3>
              <div className="space-y-5">
                {contactInfo.map(info => (
                  <div key={info.label} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <div className={`text-xs font-semibold uppercase tracking-wider mb-0.5 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
                        {info.label}
                      </div>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className={`text-sm font-medium hover:text-indigo-400 transition-colors ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                          {info.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className={`p-6 rounded-3xl border-2 border-green-500/30 ${darkMode ? 'bg-green-500/5' : 'bg-green-50'}`}
            >
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                </span>
                <div>
                  <div className={`font-bold text-green-500`}>Open to Opportunities</div>
                  <div className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    Available for jobs, internships & freelance projects
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className={`p-8 rounded-3xl ${darkMode ? 'glass' : 'bg-white shadow-xl shadow-indigo-100/50'}`}
            >
              <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Send a Message
              </h3>
              <div className="space-y-5">
                {[
                  { name: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
                  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
                ].map(field => (
                  <div key={field.name}>
                    <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                      className={`w-full px-4 py-3.5 rounded-2xl text-sm font-medium outline-none transition-all ${
                        darkMode
                          ? 'bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-indigo-500/60 focus:bg-white/10'
                          : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-400 focus:bg-white'
                      }`}
                    />
                  </div>
                ))}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    rows={5}
                    required
                    className={`w-full px-4 py-3.5 rounded-2xl text-sm font-medium outline-none transition-all resize-none ${
                      darkMode
                        ? 'bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-indigo-500/60 focus:bg-white/10'
                        : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-400 focus:bg-white'
                    }`}
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className={`w-full py-4 gradient-bg text-white font-bold text-base rounded-2xl flex items-center justify-center gap-2 transition-opacity ${
                    loading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90 glow'
                  }`}
                >
                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} /> Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
