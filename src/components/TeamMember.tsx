interface TeamMemberProps {
  name: string
  role: string
  bio: string
  avatar: string
}

export default function TeamMember({ name, role, bio, avatar }: TeamMemberProps) {
  return (
    // text-center: Center-aligned text
    <div className="text-center">
      {/* w-32 h-32: Width and height 8rem (128px), mx-auto: Center horizontally, mb-4: Bottom margin, rounded-full: Fully rounded (circle), overflow-hidden: Hide overflow, bg-gray-200: Light gray background */}
      <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gray-200">
        {/* w-full h-full: Full width and height of parent, flex: Display flex, items-center: Center items vertically, justify-center: Center items horizontally, text-4xl: Very large text, text-gray-500: Medium gray text */}
        <div className="w-full h-full flex items-center justify-center text-4xl text-gray-500">
          {avatar}
        </div>
      </div>
      {/* text-xl: Extra large text, font-semibold: Semi-bold font, text-gray-800: Dark gray text, mb-2: Bottom margin */}
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
      {/* text-blue-600: Blue text, font-medium: Medium font weight, mb-3: Bottom margin */}
      <p className="text-blue-600 font-medium mb-3">{role}</p>
      {/* text-gray-600: Medium gray text, max-w-xs: Maximum width extra small, mx-auto: Center horizontally */}
      <p className="text-gray-600 max-w-xs mx-auto">{bio}</p>
    </div>
  )
}
