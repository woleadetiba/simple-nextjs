'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Thank you for your message, ${formData.name}! We'll get back to you soon.`)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    // bg-white: White background, rounded-lg: Large rounded corners, shadow-lg: Large shadow, p-8: Padding 2rem
    <div className="bg-white rounded-lg shadow-lg p-8">
      {/* text-2xl: Large text, font-bold: Bold font, text-gray-800: Dark gray text, mb-6: Bottom margin 1.5rem */}
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h3>
      
      {/* space-y-6: Vertical spacing between children */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          {/* block: Display block, text-sm: Small text, font-medium: Medium font weight, text-gray-700: Medium dark gray text, mb-2: Bottom margin */}
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Name
          </label>
          {/* w-full: Full width, px-4 py-3: Horizontal padding 1rem, vertical padding 0.75rem, border border-gray-300: Gray border, rounded-lg: Large rounded corners, focus:outline-none: Remove outline, focus:ring-2: Add 2px ring, focus:ring-blue-500: Blue ring color, focus:border-transparent: Transparent border */}
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Your message here..."
          />
        </div>

        {/* w-full: Full width, bg-blue-600: Blue background, text-white: White text, py-3 px-6: Vertical padding 0.75rem, horizontal padding 1.5rem, rounded-lg: Large rounded corners, font-semibold: Semi-bold font weight, hover:bg-blue-700: Darker blue on hover, transition-colors: Smooth color transition */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Send Message
        </button>
      </form>
    </div>
  )
}
