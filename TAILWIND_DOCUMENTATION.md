# Tailwind CSS Usage Documentation

This document provides a detailed breakdown of how Tailwind CSS is used throughout the application. Each component's styling is documented with explanations of what each class does.

## 🎨 **Layout & Spacing Classes**

### Container & Spacing
- `container mx-auto` - Centers content with max-width and auto margins
- `px-4` - Horizontal padding (1rem)
- `py-6`, `py-8`, `py-16`, `py-20` - Vertical padding (1.5rem, 2rem, 4rem, 5rem)
- `mb-2`, `mb-3`, `mb-4`, `mb-6`, `mb-8`, `mb-12` - Bottom margins
- `mt-8` - Top margin (2rem)
- `space-y-6` - Vertical spacing between child elements (1.5rem)

### Flexbox & Grid
- `flex` - Display flex
- `flex-col` - Flex direction column
- `flex-1` - Flex grow (take remaining space)
- `flex-shrink-0` - Prevent shrinking
- `items-center` - Align items center
- `justify-center` - Justify content center
- `justify-between` - Space between items
- `grid grid-cols-1 md:grid-cols-3` - Responsive grid (1 column on mobile, 3 on medium+)
- `gap-4`, `gap-8`, `gap-12` - Grid/flex gaps

---

## 🏠 **Home Page Components**

### Header Component (`src/components/Header.tsx`)

```tsx
// Navigation container
<header className="bg-blue-600 text-white shadow-lg">
  <div className="container mx-auto px-4 py-6">
    <nav className="flex items-center justify-between">
      <h1 className="text-2xl font-bold">My Next.js App</h1>
      <ul className="flex space-x-6">
        <li>
          <Link href="/" className="hover:text-blue-200 transition-colors">
            Home
          </Link>
        </li>
      </ul>
    </nav>
  </div>
</header>
```

**Tailwind Classes Used:**
- `bg-blue-600` - Blue background color
- `text-white` - White text color
- `shadow-lg` - Large shadow effect
- `container mx-auto` - Centered container with max-width
- `px-4 py-6` - Horizontal padding 1rem, vertical padding 1.5rem
- `flex items-center justify-between` - Flexbox with centered items and space between
- `text-2xl font-bold` - Large, bold text
- `flex space-x-6` - Horizontal flex with spacing between items
- `hover:text-blue-200` - Lighter blue text on hover
- `transition-colors` - Smooth color transition animation

### Hero Component (`src/components/Hero.tsx`)

```tsx
<section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
  <div className="container mx-auto px-4 text-center">
    <h1 className="text-5xl font-bold mb-6">
      Welcome to My Next.js App
    </h1>
    <p className="text-xl mb-8 max-w-2xl mx-auto">
      A simple and beautiful Next.js application...
    </p>
    <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg">
      Get Started
    </button>
  </div>
</section>
```

**Tailwind Classes Used:**
- `bg-gradient-to-r from-blue-600 to-purple-600` - Right-to-left gradient from blue to purple
- `text-white` - White text color
- `py-20` - Vertical padding 5rem
- `text-center` - Center-aligned text
- `text-5xl font-bold` - Very large, bold text
- `mb-6` - Bottom margin 1.5rem
- `text-xl` - Extra large text
- `mb-8` - Bottom margin 2rem
- `max-w-2xl mx-auto` - Maximum width with auto margins
- `bg-white text-blue-600` - White background with blue text
- `px-8 py-3` - Horizontal padding 2rem, vertical padding 0.75rem
- `rounded-full` - Fully rounded corners (pill shape)
- `font-semibold` - Semi-bold font weight
- `hover:bg-gray-100` - Light gray background on hover
- `transition-colors` - Smooth color transition
- `shadow-lg` - Large shadow

### FeatureGrid Component (`src/components/FeatureGrid.tsx`)

```tsx
<section className="py-16 bg-gray-50">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
      Why Choose Our App?
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Card components */}
    </div>
  </div>
</section>
```

**Tailwind Classes Used:**
- `py-16` - Vertical padding 4rem
- `bg-gray-50` - Very light gray background
- `text-3xl font-bold` - Large, bold text
- `text-center` - Center-aligned text
- `text-gray-800` - Dark gray text
- `mb-12` - Bottom margin 3rem
- `grid grid-cols-1 md:grid-cols-3` - Responsive grid (1 column mobile, 3 columns medium+)
- `gap-8` - Grid gap 2rem

### Newsletter Component (`src/components/Newsletter.tsx`)

```tsx
<section className="bg-blue-600 text-white py-16">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
    <p className="text-xl mb-8">Get the latest updates...</p>
    
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="email"
          className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          Subscribe
        </button>
      </div>
    </form>
  </div>
</section>
```

**Tailwind Classes Used:**
- `bg-blue-600 text-white` - Blue background with white text
- `py-16` - Vertical padding 4rem
- `text-center` - Center-aligned text
- `text-3xl font-bold` - Large, bold text
- `mb-4` - Bottom margin 1rem
- `text-xl` - Extra large text
- `mb-8` - Bottom margin 2rem
- `max-w-md mx-auto` - Maximum width medium with auto margins
- `flex flex-col sm:flex-row` - Column flex on mobile, row on small+
- `gap-4` - Gap 1rem
- `flex-1` - Flex grow (take remaining space)
- `px-4 py-3` - Horizontal padding 1rem, vertical padding 0.75rem
- `rounded-lg` - Large rounded corners
- `text-gray-800` - Dark gray text
- `focus:outline-none focus:ring-2 focus:ring-blue-300` - Remove outline, add blue ring on focus
- `bg-white text-blue-600` - White background with blue text
- `px-6 py-3` - Horizontal padding 1.5rem, vertical padding 0.75rem
- `rounded-lg` - Large rounded corners
- `font-semibold` - Semi-bold font weight
- `hover:bg-gray-100` - Light gray background on hover
- `transition-colors` - Smooth color transition

### Footer Component (`src/components/Footer.tsx`)

```tsx
<footer className="bg-gray-800 text-white py-8 mt-auto">
  <div className="container mx-auto px-4 text-center">
    <p className="text-gray-300 mb-4">
      © 2024 My Next.js App...
    </p>
    <div className="flex justify-center space-x-4">
      <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
        GitHub
      </a>
    </div>
  </div>
</footer>
```

**Tailwind Classes Used:**
- `bg-gray-800 text-white` - Dark gray background with white text
- `py-8` - Vertical padding 2rem
- `mt-auto` - Top margin auto (pushes footer to bottom)
- `text-center` - Center-aligned text
- `text-gray-300` - Light gray text
- `mb-4` - Bottom margin 1rem
- `flex justify-center` - Flexbox with centered content
- `space-x-4` - Horizontal spacing between children
- `text-blue-400` - Blue text color
- `hover:text-blue-300` - Lighter blue on hover
- `transition-colors` - Smooth color transition

### Card Component (`src/components/Card.tsx`)

```tsx
<div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
  {icon && (
    <div className="text-4xl mb-4 text-blue-600">
      {icon}
    </div>
  )}
  <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
  <p className="text-gray-600">{description}</p>
</div>
```

**Tailwind Classes Used:**
- `bg-white` - White background
- `rounded-lg` - Large rounded corners
- `shadow-md` - Medium shadow
- `p-6` - Padding 1.5rem
- `hover:shadow-lg` - Larger shadow on hover
- `transition-shadow` - Smooth shadow transition
- `text-4xl` - Very large text
- `mb-4` - Bottom margin 1rem
- `text-blue-600` - Blue text
- `text-xl font-semibold` - Extra large, semi-bold text
- `text-gray-800` - Dark gray text
- `mb-2` - Bottom margin 0.5rem
- `text-gray-600` - Medium gray text

---

## ℹ️ **About Page Components**

### TeamMember Component (`src/components/TeamMember.tsx`)

```tsx
<div className="text-center">
  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gray-200">
    <div className="w-full h-full flex items-center justify-center text-4xl text-gray-500">
      {avatar}
    </div>
  </div>
  <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
  <p className="text-blue-600 font-medium mb-3">{role}</p>
  <p className="text-gray-600 max-w-xs mx-auto">{bio}</p>
</div>
```

**Tailwind Classes Used:**
- `text-center` - Center-aligned text
- `w-32 h-32` - Width and height 8rem (128px)
- `mx-auto` - Auto horizontal margins (center)
- `mb-4` - Bottom margin 1rem
- `rounded-full` - Fully rounded (circle)
- `overflow-hidden` - Hide overflow content
- `bg-gray-200` - Light gray background
- `w-full h-full` - Full width and height of parent
- `flex items-center justify-center` - Centered flexbox
- `text-4xl` - Very large text
- `text-gray-500` - Medium gray text
- `text-xl font-semibold` - Extra large, semi-bold text
- `text-gray-800` - Dark gray text
- `mb-2` - Bottom margin 0.5rem
- `text-blue-600 font-medium` - Blue text with medium font weight
- `mb-3` - Bottom margin 0.75rem
- `text-gray-600` - Medium gray text
- `max-w-xs mx-auto` - Maximum width extra small with auto margins

### Stats Component (`src/components/Stats.tsx`)

```tsx
<section className="py-16 bg-gray-50">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
      Our Numbers
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Stat items */}
    </div>
  </div>
</section>
```

**StatItem Component:**
```tsx
<div className="text-center">
  <div className="text-4xl font-bold text-blue-600 mb-2">{number}</div>
  <div className="text-gray-600">{label}</div>
</div>
```

**Tailwind Classes Used:**
- `py-16` - Vertical padding 4rem
- `bg-gray-50` - Very light gray background
- `text-3xl font-bold` - Large, bold text
- `text-center` - Center-aligned text
- `text-gray-800` - Dark gray text
- `mb-12` - Bottom margin 3rem
- `grid grid-cols-1 md:grid-cols-3` - Responsive grid
- `gap-8` - Grid gap 2rem
- `text-center` - Center-aligned text
- `text-4xl font-bold` - Very large, bold text
- `text-blue-600` - Blue text
- `mb-2` - Bottom margin 0.5rem
- `text-gray-600` - Medium gray text

### Timeline Component (`src/components/Timeline.tsx`)

```tsx
<div className="flex items-start space-x-4">
  <div className="flex-shrink-0 w-16 text-center">
    <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-sm font-bold mx-auto">
      {year}
    </div>
  </div>
  <div className="flex-1 pb-8">
    <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
</div>
```

**Tailwind Classes Used:**
- `flex items-start` - Flexbox with items aligned to start
- `space-x-4` - Horizontal spacing between children
- `flex-shrink-0` - Prevent shrinking
- `w-16` - Width 4rem (64px)
- `text-center` - Center-aligned text
- `bg-blue-600 text-white` - Blue background with white text
- `rounded-full` - Fully rounded (circle)
- `w-12 h-12` - Width and height 3rem (48px)
- `flex items-center justify-center` - Centered flexbox
- `text-sm font-bold` - Small, bold text
- `mx-auto` - Auto horizontal margins (center)
- `flex-1` - Flex grow (take remaining space)
- `pb-8` - Bottom padding 2rem
- `text-lg font-semibold` - Large, semi-bold text
- `text-gray-800` - Dark gray text
- `mb-2` - Bottom margin 0.5rem
- `text-gray-600` - Medium gray text

---

## 📞 **Contact Page Components**

### ContactForm Component (`src/components/ContactForm.tsx`)

```tsx
<div className="bg-white rounded-lg shadow-lg p-8">
  <h3 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h3>
  
  <form onSubmit={handleSubmit} className="space-y-6">
    <div>
      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
        Name
      </label>
      <input
        type="text"
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
    <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
      Send Message
    </button>
  </form>
</div>
```

**Tailwind Classes Used:**
- `bg-white` - White background
- `rounded-lg` - Large rounded corners
- `shadow-lg` - Large shadow
- `p-8` - Padding 2rem
- `text-2xl font-bold` - Large, bold text
- `text-gray-800` - Dark gray text
- `mb-6` - Bottom margin 1.5rem
- `space-y-6` - Vertical spacing between children
- `block` - Display block
- `text-sm font-medium` - Small, medium font weight
- `text-gray-700` - Medium dark gray text
- `mb-2` - Bottom margin 0.5rem
- `w-full` - Full width
- `px-4 py-3` - Horizontal padding 1rem, vertical padding 0.75rem
- `border border-gray-300` - Gray border
- `rounded-lg` - Large rounded corners
- `focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent` - Focus styles
- `bg-blue-600 text-white` - Blue background with white text
- `py-3 px-6` - Vertical padding 0.75rem, horizontal padding 1.5rem
- `rounded-lg` - Large rounded corners
- `font-semibold` - Semi-bold font weight
- `hover:bg-blue-700` - Darker blue on hover
- `transition-colors` - Smooth color transition

### ContactInfo Component (`src/components/ContactInfo.tsx`)

```tsx
<div className="bg-gray-50 rounded-lg p-8">
  <h3 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h3>
  
  <div className="space-y-6">
    <div className="flex items-start space-x-4">
      <div className="text-2xl">{detail.icon}</div>
      <div>
        <h4 className="font-semibold text-gray-800 mb-1">{detail.title}</h4>
        <p className="text-gray-600">{detail.info}</p>
      </div>
    </div>
  </div>

  <div className="mt-8 pt-6 border-t border-gray-200">
    <h4 className="font-semibold text-gray-800 mb-3">Office Hours</h4>
    <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
  </div>
</div>
```

**Tailwind Classes Used:**
- `bg-gray-50` - Very light gray background
- `rounded-lg` - Large rounded corners
- `p-8` - Padding 2rem
- `text-2xl font-bold` - Large, bold text
- `text-gray-800` - Dark gray text
- `mb-6` - Bottom margin 1.5rem
- `space-y-6` - Vertical spacing between children
- `flex items-start` - Flexbox with items aligned to start
- `space-x-4` - Horizontal spacing between children
- `text-2xl` - Very large text
- `font-semibold` - Semi-bold font weight
- `text-gray-800` - Dark gray text
- `mb-1` - Bottom margin 0.25rem
- `text-gray-600` - Medium gray text
- `mt-8` - Top margin 2rem
- `pt-6` - Top padding 1.5rem
- `border-t border-gray-200` - Top border with light gray
- `mb-3` - Bottom margin 0.75rem

### Map Component (`src/components/Map.tsx`)

```tsx
<div className="bg-white rounded-lg shadow-lg overflow-hidden">
  <div className="bg-gray-200 h-64 flex items-center justify-center">
    <div className="text-center text-gray-500">
      <div className="text-6xl mb-4">🗺️</div>
      <p className="text-lg font-medium">Interactive Map</p>
      <p className="text-sm">Location: Tech City, TC</p>
    </div>
  </div>
  
  <div className="p-6">
    <h3 className="text-xl font-semibold text-gray-800 mb-3">Our Location</h3>
    <p className="text-gray-600 mb-4">We're located in the heart of Tech City...</p>
    
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <span className="font-medium text-gray-700">Nearest Metro:</span>
        <p className="text-gray-600">Tech Central Station (5 min walk)</p>
      </div>
    </div>
  </div>
</div>
```

**Tailwind Classes Used:**
- `bg-white` - White background
- `rounded-lg` - Large rounded corners
- `shadow-lg` - Large shadow
- `overflow-hidden` - Hide overflow content
- `bg-gray-200` - Light gray background
- `h-64` - Height 16rem (256px)
- `flex items-center justify-center` - Centered flexbox
- `text-center` - Center-aligned text
- `text-gray-500` - Medium gray text
- `text-6xl` - Very large text
- `mb-4` - Bottom margin 1rem
- `text-lg font-medium` - Large, medium font weight
- `text-sm` - Small text
- `p-6` - Padding 1.5rem
- `text-xl font-semibold` - Extra large, semi-bold text
- `text-gray-800` - Dark gray text
- `mb-3` - Bottom margin 0.75rem
- `text-gray-600` - Medium gray text
- `mb-4` - Bottom margin 1rem
- `grid grid-cols-2` - 2-column grid
- `gap-4` - Grid gap 1rem
- `text-sm` - Small text
- `font-medium` - Medium font weight
- `text-gray-700` - Medium dark gray text

---

## 🔧 **Common Tailwind Patterns Used**

### **Responsive Design**
- `grid-cols-1 md:grid-cols-3` - 1 column on mobile, 3 on medium screens+
- `flex-col sm:flex-row` - Column layout on mobile, row on small screens+
- `max-w-md mx-auto` - Medium max-width with auto margins

### **Hover Effects**
- `hover:bg-blue-700` - Darker background on hover
- `hover:text-blue-200` - Lighter text on hover
- `hover:shadow-xl` - Larger shadow on hover

### **Transitions**
- `transition-colors` - Smooth color transitions
- `transition-shadow` - Smooth shadow transitions

### **Focus States**
- `focus:outline-none focus:ring-2 focus:ring-blue-500` - Custom focus ring

### **Gradients**
- `bg-gradient-to-r from-blue-600 to-purple-600` - Right-to-left gradient

### **Shadows**
- `shadow-md` - Medium shadow
- `shadow-lg` - Large shadow
- `shadow-xl` - Extra large shadow

---

## 📱 **Responsive Breakpoints Used**

- **Default (mobile)**: `grid-cols-1`, `flex-col`
- **sm (640px+)**: `sm:flex-row`
- **md (768px+)**: `md:grid-cols-3`
- **lg (1024px+)**: `lg:grid-cols-2`

---

## 🎯 **Key Takeaways for Beginners**

1. **Utility-First**: Each class does one specific thing
2. **Responsive**: Use breakpoint prefixes (`md:`, `lg:`) for different screen sizes
3. **Spacing Scale**: Consistent spacing using Tailwind's scale (4 = 1rem, 8 = 2rem, etc.)
4. **Color System**: Semantic color names with numbered variants
5. **Component Composition**: Build complex layouts by combining simple utilities
6. **Hover & Focus**: Interactive states with `hover:` and `focus:` prefixes
7. **Transitions**: Smooth animations with `transition-*` classes

## 📊 **Complete Component Coverage**

This documentation now covers **ALL 12 components** in the application:

### **Home Page (5 components)**
✅ Header, Hero, FeatureGrid, Newsletter, Footer

### **About Page (3 components)**  
✅ TeamMember, Stats, Timeline

### **Contact Page (3 components)**
✅ ContactForm, ContactInfo, Map

### **Shared Components (1 component)**
✅ Card

Each component has been fully documented with:
- **Inline comments** explaining every Tailwind class
- **Comprehensive breakdown** in this documentation
- **Real code examples** showing exact implementation
- **Detailed explanations** of what each class does

This documentation shows exactly how Tailwind CSS transforms simple utility classes into beautiful, responsive designs!
