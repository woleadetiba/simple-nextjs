# Simple Next.js App with Tailwind CSS

A beginner-friendly Next.js application that demonstrates basic concepts with 3 pages and 3 components each. Built with TypeScript and Tailwind CSS for easy learning.

## 🚀 Features

- **3 Main Pages**: Home, About, and Contact
- **9 Components**: 3 components per page demonstrating different patterns
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **TypeScript**: Full type safety for better development experience
- **Modern UI**: Clean, professional design with hover effects and transitions

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx          # Home page (/)
│   ├── about/
│   │   └── page.tsx      # About page (/about)
│   ├── contact/
│   │   └── page.tsx      # Contact page (/contact)
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
└── components/            # Reusable components
    ├── Header.tsx        # Navigation header
    ├── Footer.tsx        # Site footer
    ├── Card.tsx          # Reusable card component
    ├── Hero.tsx          # Hero section
    ├── FeatureGrid.tsx   # Features display
    ├── Newsletter.tsx    # Email subscription
    ├── TeamMember.tsx    # Team member display
    ├── Stats.tsx         # Statistics display
    ├── Timeline.tsx      # Company timeline
    ├── ContactForm.tsx   # Contact form
    ├── ContactInfo.tsx   # Contact information
    └── Map.tsx           # Location map
```

## 🎯 What You'll Learn

### Home Page Components
1. **Header** - Navigation with hover effects
2. **Hero** - Gradient backgrounds and call-to-action buttons
3. **FeatureGrid** - Responsive grid layouts
4. **Newsletter** - Form handling with React state
5. **Footer** - Social links and basic styling

### About Page Components
1. **TeamMember** - Props interface and conditional rendering
2. **Stats** - Data mapping and component composition
3. **Timeline** - Complex layouts with flexbox

### Contact Page Components
1. **ContactForm** - Form state management and validation
2. **ContactInfo** - Icon usage and information display
3. **Map** - Placeholder content and responsive design

## 🛠️ Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## 🎨 Tailwind CSS Examples

This project demonstrates various Tailwind CSS patterns:

- **Responsive Design**: `grid-cols-1 md:grid-cols-3`
- **Hover Effects**: `hover:bg-blue-700 transition-colors`
- **Gradients**: `bg-gradient-to-r from-blue-600 to-purple-600`
- **Shadows**: `shadow-lg hover:shadow-xl`
- **Spacing**: `p-6`, `mb-4`, `space-y-6`
- **Colors**: `text-gray-800`, `bg-blue-600`

## 📱 Responsive Features

- Mobile-first design approach
- Responsive navigation
- Adaptive grid layouts
- Touch-friendly buttons and forms

## 🔧 Customization

Each component is designed to be easily customizable:

- Change colors by modifying Tailwind classes
- Adjust spacing using Tailwind's spacing scale
- Modify content by updating the component props
- Add new features by extending existing components

## 📚 Next Steps

After understanding this project, you can:

1. Add more pages and components
2. Implement real form submission
3. Add animations with Framer Motion
4. Integrate with a backend API
5. Add authentication
6. Implement a database

## 🤝 Contributing

This is a learning project, but feel free to:
- Report issues
- Suggest improvements
- Add new features
- Improve documentation

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy coding! 🎉**
