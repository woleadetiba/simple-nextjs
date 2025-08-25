'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Thank you for subscribing with: ${email}`)
    setEmail('')
  }

  return (
    // bg-blue-600: Blue background, text-white: White text, py-16: Vertical padding 4rem
    <section className="bg-blue-600 text-white py-16">
      {/* container: Max-width container, mx-auto: Center horizontally, px-4: Horizontal padding, text-center: Center text */}
      <div className="container mx-auto px-4 text-center">
        {/* text-3xl: Large text, font-bold: Bold font, mb-4: Bottom margin */}
        <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
        {/* text-xl: Extra large text, mb-8: Bottom margin 2rem */}
        <p className="text-xl mb-8">Get the latest updates and tutorials delivered to your inbox.</p>
        
        {/* max-w-md: Maximum width medium, mx-auto: Center horizontally */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          {/* flex: Display flex, flex-col: Column direction on mobile, sm:flex-row: Row direction on small+, gap-4: Gap 1rem */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* flex-1: Flex grow (take remaining space), px-4 py-3: Padding, rounded-lg: Large rounded corners, text-gray-800: Dark gray text, focus:outline-none: Remove outline, focus:ring-2: Add 2px ring, focus:ring-blue-300: Blue ring color */}
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
              required
            />
            {/* bg-white: White background, text-blue-600: Blue text, px-6 py-3: Padding, rounded-lg: Large rounded corners, font-semibold: Semi-bold font, hover:bg-gray-100: Light gray on hover, transition-colors: Smooth color transition */}
            <button
              type="submit"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Subscribe
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
