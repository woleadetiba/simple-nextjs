import Card from './Card'

export default function FeatureGrid() {
  const features = [
    {
      title: 'Fast Performance',
      description: 'Built with Next.js for optimal speed and performance.',
      icon: '⚡'
    },
    {
      title: 'Responsive Design',
      description: 'Looks great on all devices with Tailwind CSS.',
      icon: '📱'
    },
    {
      title: 'Easy to Learn',
      description: 'Simple structure perfect for beginners.',
      icon: '🎓'
    },
    {
      title: 'My own to Learn',
      description: 'Simple structure perfect for beginners.',
      icon: '🎓'
    }
  ]

  return (
    // py-16: Vertical padding 4rem, bg-gray-50: Very light gray background
    <section className="py-16 bg-gray-50">
      {/* container: Max-width container, mx-auto: Center horizontally, px-4: Horizontal padding */}
      <div className="container mx-auto px-4">
        {/* text-3xl: Large text, font-bold: Bold font, text-center: Center text, text-gray-800: Dark gray text, mb-12: Bottom margin 3rem */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Why Choose Our App?
        </h2>
        {/* grid: Display grid, grid-cols-1: 1 column on mobile, md:grid-cols-4: 4 columns on medium+, gap-8: Grid gap 2rem */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
