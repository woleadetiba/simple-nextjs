export default function Map() {
  return (
    // bg-white: White background, rounded-lg: Large rounded corners, shadow-lg: Large shadow, overflow-hidden: Hide overflow content
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* bg-gray-200: Light gray background, h-64: Height 16rem (256px), flex: Display flex, items-center: Center items vertically, justify-center: Center items horizontally */}
      <div className="bg-gray-200 h-64 flex items-center justify-center">
        {/* text-center: Center text, text-gray-500: Medium gray text */}
        <div className="text-center text-gray-500">
          {/* text-6xl: Very large text, mb-4: Bottom margin */}
          <div className="text-6xl mb-4">🗺️</div>
          {/* text-lg: Large text, font-medium: Medium font weight */}
          <p className="text-lg font-medium">Interactive Map</p>
          {/* text-sm: Small text */}
          <p className="text-sm">Location: Tech City, TC</p>
        </div>
      </div>
      
      {/* p-6: Padding 1.5rem */}
      <div className="p-6">
        {/* text-xl: Extra large text, font-semibold: Semi-bold font, text-gray-800: Dark gray text, mb-3: Bottom margin 0.75rem */}
        <h3 className="text-xl font-semibold text-gray-800 mb-3">Our Location</h3>
        {/* text-gray-600: Medium gray text, mb-4: Bottom margin */}
        <p className="text-gray-600 mb-4">
          We're located in the heart of Tech City, easily accessible by public transportation 
          and with plenty of parking available.
        </p>
        
        {/* grid: Display grid, grid-cols-2: 2 columns, gap-4: Grid gap 1rem, text-sm: Small text */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            {/* font-medium: Medium font weight, text-gray-700: Medium dark gray text */}
            <span className="font-medium text-gray-700">Nearest Metro:</span>
            {/* text-gray-600: Medium gray text */}
            <p className="text-gray-600">Tech Central Station (5 min walk)</p>
          </div>
          <div>
            <span className="font-medium text-gray-700">Parking:</span>
            <p className="text-gray-600">Free parking available</p>
          </div>
        </div>
      </div>
    </div>
  )
}
