export default function Hero() {
  return (
    // bg-gradient-to-r: Right-to-left gradient, from-blue-600 to-purple-600: Blue to purple, text-white: White text, py-20: Vertical padding
    <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
      {/* container: Max-width container, mx-auto: Center horizontally, px-4: Horizontal padding, text-center: Center text */}
      <div className="container mx-auto px-4 text-center">
        {/* text-5xl: Very large text, font-bold: Bold font weight, mb-6: Bottom margin */}
        <h1 className="text-5xl font-bold mb-6">
          Welcome to My Next.js App
        </h1>
        {/* text-xl: Extra large text, mb-8: Bottom margin, max-w-2xl: Maximum width, mx-auto: Center horizontally */}
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          A simple and beautiful Next.js application built with Tailwind CSS. 
          Perfect for beginners to learn the basics of modern web development.
        </p>
        {/* bg-white: White background, text-blue-600: Blue text, px-8 py-3: Padding, rounded-full: Pill shape, font-semibold: Semi-bold, hover:bg-gray-100: Light gray on hover, transition-colors: Smooth transition, shadow-lg: Large shadow */}
        <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg">
          Get Started
        </button>
      </div>
    </section>
  )
}
