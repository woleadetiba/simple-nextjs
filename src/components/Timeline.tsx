interface TimelineItemProps {
  year: string
  title: string
  description: string
}

function TimelineItem({ year, title, description }: TimelineItemProps) {
  return (
    // flex: Display flex, items-start: Align items to start, space-x-4: Horizontal spacing between children
    <div className="flex items-start space-x-4">
      {/* flex-shrink-0: Prevent shrinking, w-16: Width 4rem (64px), text-center: Center text */}
      <div className="flex-shrink-0 w-16 text-center">
        {/* bg-blue-600: Blue background, text-white: White text, rounded-full: Fully rounded (circle), w-12 h-12: Width and height 3rem (48px), flex: Display flex, items-center: Center items vertically, justify-center: Center items horizontally, text-sm: Small text, font-bold: Bold font, mx-auto: Center horizontally */}
        <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-sm font-bold mx-auto">
          {year}
        </div>
      </div>
      {/* flex-1: Flex grow (take remaining space), pb-8: Bottom padding 2rem */}
      <div className="flex-1 pb-8">
        {/* text-lg: Large text, font-semibold: Semi-bold font, text-gray-800: Dark gray text, mb-2: Bottom margin */}
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
        {/* text-gray-600: Medium gray text */}
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  )
}

export default function Timeline() {
  const milestones = [
    {
      year: '2020',
      title: 'Company Founded',
      description: 'Started with a vision to make web development accessible to everyone.'
    },
    {
      year: '2022',
      title: 'First Product Launch',
      description: 'Successfully launched our first web application template.'
    },
    {
      year: '2024',
      title: 'Growing Community',
      description: 'Reached 100+ happy users and counting!'
    }
  ]

  return (
    // py-16: Vertical padding 4rem
    <section className="py-16">
      {/* container: Max-width container, mx-auto: Center horizontally, px-4: Horizontal padding */}
      <div className="container mx-auto px-4">
        {/* text-3xl: Large text, font-bold: Bold font, text-center: Center text, text-gray-800: Dark gray text, mb-12: Bottom margin 3rem */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Our Journey
        </h2>
        {/* max-w-3xl: Maximum width 3xl, mx-auto: Center horizontally */}
        <div className="max-w-3xl mx-auto">
          {milestones.map((milestone, index) => (
            <TimelineItem
              key={index}
              year={milestone.year}
              title={milestone.title}
              description={milestone.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
