interface StatItemProps {
  number: string
  label: string
}

function StatItem({ number, label }: StatItemProps) {
  return (
    // text-center: Center-aligned text
    <div className="text-center">
      {/* text-4xl: Very large text, font-bold: Bold font, text-blue-600: Blue text, mb-2: Bottom margin */}
      <div className="text-4xl font-bold text-blue-600 mb-2">{number}</div>
      {/* text-gray-600: Medium gray text */}
      <div className="text-gray-600">{label}</div>
    </div>
  )
}

export default function Stats() {
  const stats = [
    { number: '100+', label: 'Happy Users' },
    { number: '50+', label: 'Projects Completed' },
    { number: '24/7', label: 'Support Available' }
  ]

  return (
    // py-16: Vertical padding 4rem, bg-gray-50: Very light gray background
    <section className="py-16 bg-gray-50">
      {/* container: Max-width container, mx-auto: Center horizontally, px-4: Horizontal padding */}
      <div className="container mx-auto px-4">
        {/* text-3xl: Large text, font-bold: Bold font, text-center: Center text, text-gray-800: Dark gray text, mb-12: Bottom margin 3rem */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Our Numbers
        </h2>
        {/* grid: Display grid, grid-cols-1: 1 column on mobile, md:grid-cols-3: 3 columns on medium+, gap-8: Grid gap 2rem */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <StatItem key={index} number={stat.number} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  )
}
