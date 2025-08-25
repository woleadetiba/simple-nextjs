import Link from 'next/link'

export default function Header() {
  return (
    // bg-blue-600: Blue background, text-white: White text, shadow-lg: Large shadow
    <header className="bg-blue-600 text-white shadow-lg">
      {/* container: Max-width container, mx-auto: Center horizontally, px-4: Horizontal padding, py-6: Vertical padding */}
      <div className="container mx-auto px-4 py-6">
        {/* flex: Display flex, items-center: Center items vertically, justify-between: Space between items */}
        <nav className="flex items-center justify-between">
          {/* text-2xl: Large text size, font-bold: Bold font weight */}
          <h1 className="text-2xl font-bold">My Next.js App</h1>
          {/* flex: Display flex, space-x-6: Horizontal spacing between children */}
          <ul className="flex space-x-6">
            <li>
              {/* hover:text-blue-200: Lighter blue on hover, transition-colors: Smooth color transition */}
              <Link href="/" className="hover:text-blue-200 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-blue-200 transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-200 transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
