# Tailwind CSS Quick Reference Guide

A quick reference for the most commonly used Tailwind CSS classes in this project.

## 🎨 **Colors**

### Background Colors
- `bg-white` - White background
- `bg-gray-50` - Very light gray
- `bg-gray-200` - Light gray
- `bg-gray-800` - Dark gray
- `bg-blue-600` - Blue
- `bg-purple-600` - Purple
- `bg-pink-600` - Pink
- `bg-green-600` - Green

### Text Colors
- `text-white` - White text
- `text-gray-300` - Light gray text
- `text-gray-500` - Medium gray text
- `text-gray-600` - Medium gray text
- `text-gray-700` - Medium dark gray text
- `text-gray-800` - Dark gray text
- `text-blue-400` - Light blue text
- `text-blue-600` - Blue text

### Hover Colors
- `hover:bg-blue-700` - Darker blue on hover
- `hover:bg-gray-100` - Light gray on hover
- `hover:text-blue-200` - Lighter blue text on hover
- `hover:text-blue-300` - Lighter blue text on hover

## 📏 **Spacing**

### Padding
- `p-6` - All sides padding (1.5rem)
- `p-8` - All sides padding (2rem)
- `px-4` - Horizontal padding (1rem)
- `px-6` - Horizontal padding (1.5rem)
- `px-8` - Horizontal padding (2rem)
- `py-3` - Vertical padding (0.75rem)
- `py-6` - Vertical padding (1.5rem)
- `py-8` - Vertical padding (2rem)
- `py-16` - Vertical padding (4rem)
- `py-20` - Vertical padding (5rem)

### Margins
- `mb-1` - Bottom margin (0.25rem)
- `mb-2` - Bottom margin (0.5rem)
- `mb-3` - Bottom margin (0.75rem)
- `mb-4` - Bottom margin (1rem)
- `mb-6` - Bottom margin (1.5rem)
- `mb-8` - Bottom margin (2rem)
- `mb-12` - Bottom margin (3rem)
- `mt-8` - Top margin (2rem)
- `mx-auto` - Auto horizontal margins (center)

### Spacing Between Elements
- `space-x-4` - Horizontal spacing between children (1rem)
- `space-x-6` - Horizontal spacing between children (1.5rem)
- `space-y-6` - Vertical spacing between children (1.5rem)

## 📐 **Layout**

### Display
- `flex` - Display flex
- `grid` - Display grid
- `block` - Display block
- `text-center` - Center-aligned text

### Flexbox
- `flex-col` - Flex direction column
- `flex-row` - Flex direction row
- `flex-1` - Flex grow (take remaining space)
- `flex-shrink-0` - Prevent shrinking
- `items-center` - Align items center
- `items-start` - Align items to start
- `justify-center` - Justify content center
- `justify-between` - Space between items

### Grid
- `grid-cols-1` - 1 column
- `grid-cols-2` - 2 columns
- `grid-cols-3` - 3 columns
- `gap-4` - Grid gap (1rem)
- `gap-8` - Grid gap (2rem)
- `gap-12` - Grid gap (3rem)

### Responsive Grid
- `grid-cols-1 md:grid-cols-3` - 1 column on mobile, 3 on medium+
- `grid-cols-1 lg:grid-cols-2` - 1 column on mobile, 2 on large+

## 🔤 **Typography**

### Text Sizes
- `text-sm` - Small text (0.875rem)
- `text-base` - Base text (1rem)
- `text-lg` - Large text (1.125rem)
- `text-xl` - Extra large text (1.25rem)
- `text-2xl` - Large text (1.5rem)
- `text-3xl` - Large text (1.875rem)
- `text-4xl` - Very large text (2.25rem)
- `text-5xl` - Very large text (3rem)
- `text-6xl` - Very large text (3.75rem)

### Font Weights
- `font-medium` - Medium font weight
- `font-semibold` - Semi-bold font weight
- `font-bold` - Bold font weight

## 🎭 **Effects**

### Shadows
- `shadow-md` - Medium shadow
- `shadow-lg` - Large shadow
- `shadow-xl` - Extra large shadow

### Rounded Corners
- `rounded-lg` - Large rounded corners
- `rounded-full` - Fully rounded (circle/pill)

### Transitions
- `transition-colors` - Smooth color transitions
- `transition-shadow` - Smooth shadow transitions

### Focus States
- `focus:outline-none` - Remove default outline
- `focus:ring-2` - Add 2px ring
- `focus:ring-blue-300` - Blue ring color
- `focus:ring-blue-500` - Blue ring color
- `focus:border-transparent` - Transparent border

## 🌈 **Gradients**

- `bg-gradient-to-r` - Right-to-left gradient
- `from-blue-600` - Start color blue
- `to-purple-600` - End color purple
- `to-pink-600` - End color pink
- `to-blue-600` - End color blue

## 📱 **Responsive Breakpoints**

### Breakpoint Prefixes
- **Default (mobile)**: No prefix
- **sm (640px+)**: `sm:`
- **md (768px+)**: `md:`
- **lg (1024px+)**: `lg:`
- **xl (1280px+)**: `xl:`

### Common Responsive Patterns
- `flex-col sm:flex-row` - Column on mobile, row on small+
- `grid-cols-1 md:grid-cols-3` - 1 column mobile, 3 medium+
- `max-w-md mx-auto` - Medium max-width with auto margins

## 🔧 **Utilities**

### Width & Height
- `w-full` - Full width
- `w-12` - Width 3rem (48px)
- `w-16` - Width 4rem (64px)
- `w-32` - Width 8rem (128px)
- `h-12` - Height 3rem (48px)
- `h-16` - Height 4rem (64px)
- `h-32` - Height 8rem (128px)
- `h-64` - Height 16rem (256px)

### Max Width
- `max-w-xs` - Extra small max-width
- `max-w-md` - Medium max-width
- `max-w-2xl` - 2xl max-width

### Overflow
- `overflow-hidden` - Hide overflow content

### Container
- `container` - Max-width container
- `mx-auto` - Center horizontally

## 💡 **Common Combinations**

### Card Styling
```css
bg-white rounded-lg shadow-lg p-6
```

### Button Styling
```css
bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors
```

### Form Input Styling
```css
w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
```

### Section Styling
```css
py-16 bg-gray-50
```

### Hero Section
```css
bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20
```

## 🎯 **Best Practices**

1. **Start with mobile** - Use base classes, then add responsive prefixes
2. **Use semantic colors** - `text-gray-800` instead of `text-black`
3. **Consistent spacing** - Stick to Tailwind's spacing scale
4. **Component composition** - Combine utilities to create complex layouts
5. **Hover states** - Always add `hover:` variants for interactive elements
6. **Transitions** - Use `transition-*` for smooth animations
7. **Focus states** - Include proper focus styles for accessibility

This quick reference covers the most commonly used Tailwind classes in this project!
