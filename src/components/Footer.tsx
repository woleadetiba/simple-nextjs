export default function Footer() {
  return (
    // bg-gray-800: Dark gray background, text-white: White text, py-8: Vertical padding, mt-auto: Top margin auto (pushes footer to bottom)
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      {/* container: Max-width container, mx-auto: Center horizontally, px-4: Horizontal padding, text-center: Center text */}
      <div className="container mx-auto px-4 text-center">
        {/* text-gray-300: Light gray text, mb-4: Bottom margin */}
        <p className="text-gray-300 mb-4">
          © 2024 My Next.js App. Built with ❤️ using Next.js and Tailwind CSS
        </p>
        {/* flex: Display flex, justify-center: Center content, space-x-4: Horizontal spacing between children */}
        <div className="flex justify-center space-x-4">
          {/* text-blue-400: Blue text, hover:text-blue-300: Lighter blue on hover, transition-colors: Smooth color transition */}
          <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
            GitHub
          </a>
          <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
            Twitter
          </a>
          <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
