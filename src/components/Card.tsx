interface CardProps {
  title: string
  description: string
  icon?: string
  className?: string
}

export default function Card({ title, description, icon, className = '' }: CardProps) {
  return (
    // bg-white: White background, rounded-lg: Large rounded corners, shadow-md: Medium shadow, p-6: Padding, hover:shadow-lg: Larger shadow on hover, transition-shadow: Smooth shadow transition
    <div className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow ${className}`}>
      {icon && (
        // text-4xl: Very large text, mb-4: Bottom margin, text-blue-600: Blue text
        <div className="text-4xl mb-4 text-blue-600">
          {icon}
        </div>
      )}
      {/* text-xl: Extra large text, font-semibold: Semi-bold font, text-gray-800: Dark gray text, mb-2: Bottom margin */}
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      {/* text-gray-600: Medium gray text */}
      <p className="text-gray-600">{description}</p>
    </div>
  )
}
