export default function ContactInfo() {
  const contactDetails = [
    {
      icon: '📍',
      title: 'Address',
      info: '123 Web Dev Street, Tech City, TC 12345'
    },
    {
      icon: '📧',
      title: 'Email',
      info: 'hello@mynextjsapp.com'
    },
    {
      icon: '📞',
      title: 'Phone',
      info: '+1 (555) 123-4567'
    }
  ]

  return (
    // bg-gray-50: Very light gray background, rounded-lg: Large rounded corners, p-8: Padding 2rem
    <div className="bg-gray-50 rounded-lg p-8">
      {/* text-2xl: Large text, font-bold: Bold font, text-gray-800: Dark gray text, mb-6: Bottom margin 1.5rem */}
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h3>
      
      {/* space-y-6: Vertical spacing between children */}
      <div className="space-y-6">
        {contactDetails.map((detail, index) => (
          // flex: Display flex, items-start: Align items to start, space-x-4: Horizontal spacing between children
          <div key={index} className="flex items-start space-x-4">
            {/* text-2xl: Very large text */}
            <div className="text-2xl">{detail.icon}</div>
            <div>
              {/* font-semibold: Semi-bold font, text-gray-800: Dark gray text, mb-1: Bottom margin 0.25rem */}
              <h4 className="font-semibold text-gray-800 mb-1">{detail.title}</h4>
              {/* text-gray-600: Medium gray text */}
              <p className="text-gray-600">{detail.info}</p>
            </div>
          </div>
        ))}
      </div>

      {/* mt-8: Top margin 2rem, pt-6: Top padding 1.5rem, border-t border-gray-200: Top border with light gray */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        {/* font-semibold: Semi-bold font, text-gray-800: Dark gray text, mb-3: Bottom margin 0.75rem */}
        <h4 className="font-semibold text-gray-800 mb-3">Office Hours</h4>
        {/* text-gray-600: Medium gray text */}
        <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
        <p className="text-gray-600">Saturday: 10:00 AM - 4:00 PM</p>
        <p className="text-gray-600">Sunday: Closed</p>
      </div>
    </div>
  )
}
