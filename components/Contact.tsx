'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Add your form submission logic here
    // You can use Formspree, EmailJS, or a backend API
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Get in Touch</h2>
          <p className="text-lg text-dark">Ready to start your musical journey? Let's connect!</p>
          <div className="w-20 h-1 bg-secondary mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-primary font-display mb-2">📧 Email</h3>
              <p className="text-dark">
                <a href="mailto:shira@example.com" className="hover:text-primary transition">
                  shira@example.com
                </a>
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary font-display mb-2">📱 Phone</h3>
              <p className="text-dark">
                <a href="tel:+1234567890" className="hover:text-primary transition">
                  (123) 456-7890
                </a>
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary font-display mb-2">📍 Location</h3>
              <p className="text-dark">Your City, State</p>
            </div>
            <div className="bg-primary/10 rounded-lg p-6">
              <p className="font-bold text-primary mb-2">💡 Pro Tip</p>
              <p className="text-sm text-dark">
                First lessons are introductory in nature. We'll discuss your goals, current level, and create a personalized learning plan.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
            <div className="mb-6">
              <label htmlFor="name" className="block text-dark font-bold mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Your name"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block text-dark font-bold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="your@email.com"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="phone" className="block text-dark font-bold mb-2">
                Phone (optional)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="(123) 456-7890"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-dark font-bold mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                placeholder="Tell me about your musical goals..."
              ></textarea>
            </div>

            {submitted && (
              <div className="mb-6 bg-green-100 text-green-700 p-4 rounded-lg">
                ✓ Thanks for reaching out! I'll be in touch soon.
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary/90 transition transform hover:scale-105"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
