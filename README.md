# Roopesh S - Portfolio Website

A modern, high-performance React portfolio website featuring advanced 3D animations, WebGL effects, and buttery-smooth interactions inspired by [Buttermax](https://buttermax.net/).

## ✨ Features

### 🎨 Visual Design
- **3D WebGL Background**: Interactive Three.js particle system with floating spheres and animated gradients
- **Advanced Animations**: Framer Motion powered transitions with spring physics and staggered animations
- **3D Project Cards**: Tilt effects with perspective transforms and magnetic hover interactions
- **Custom Cursor**: Multi-layered cursor with trail effects and context-aware variants
- **Glassmorphism**: Backdrop blur effects and translucent UI elements
- **Gradient Text**: Animated gradient text with shimmer effects

### 🚀 Performance & Accessibility
- **Device Detection**: Automatic fallback for mobile and low-end devices
- **Reduced Motion Support**: Respects user accessibility preferences
- **Hardware Acceleration**: Optimized animations using GPU acceleration
- **Responsive Design**: Mobile-first approach with graceful degradation
- **Keyboard Navigation**: Full keyboard support with custom shortcuts
- **Semantic HTML**: Proper ARIA labels and focus management

### 🎯 Interactive Features
- **Smooth Section Transitions**: Parallax scrolling with opacity and scale transforms
- **Hover Micro-animations**: Scale, rotation, and glow effects on interactive elements
- **Theme Toggle**: Dark/light mode with localStorage persistence
- **Project Modals**: Detailed project views with image galleries
- **Contact Form**: Functional contact form with validation

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks and concurrent features
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework with JIT compilation
- **Framer Motion** - Production-ready motion library for React
- **React-Three-Fiber** - React renderer for Three.js
- **React Router** - Client-side routing
- **Three.js** - 3D graphics library for WebGL

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Hero.jsx        # Hero section with 3D background
│   ├── Scene3D.jsx     # Three.js WebGL scene
│   ├── ProjectCard.jsx # 3D project card component
│   ├── Cursor.jsx      # Custom cursor component
│   └── ...
├── pages/              # Route components
├── hooks/              # Custom React hooks
│   └── useDeviceDetection.js
├── data/               # Portfolio content
│   └── portfolio.js    # Centralized data file
└── main.jsx           # Application entry point
```

## 🎨 Design Inspiration

This portfolio draws inspiration from [Buttermax](https://buttermax.net/), a premium design agency known for their sophisticated animations and high-craft user experiences. Key design elements include:

- **Full-viewport hero sections** with large typography and 3D backgrounds
- **Smooth section transitions** that create a continuous scrolling experience
- **Custom cursor interactions** with micro-animations
- **3D project cards** with tilt effects and glassmorphism
- **Advanced hover states** with magnetic interactions
- **Performance-conscious animations** that respect user preferences

## 🌐 Deployment

### Netlify (Recommended)

1. **Connect Repository**: Link your GitHub repository to Netlify
2. **Build Settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `18`
3. **Environment Variables**: Add any required environment variables
4. **Deploy**: Netlify will automatically deploy on every push to main

### Manual Deployment

```bash
# Build the project
npm run build

# The dist folder contains your production build
# Upload the contents to your web server
```

## 🎮 Keyboard Shortcuts

- `H` - Navigate to Home
- `A` - Navigate to About
- `P` - Navigate to Projects  
- `C` - Navigate to Contact
- `T` - Toggle theme (dark/light)

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔧 Customization

### Updating Content

Edit `src/data/portfolio.js` to update:
- Personal information
- Skills and technologies
- Work experience
- Projects and case studies
- Education and certifications

### Styling

- **Colors**: Modify Tailwind config in `tailwind.config.js`
- **Animations**: Adjust Framer Motion variants in components
- **3D Effects**: Customize Three.js scene in `Scene3D.jsx`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Credits

- **Design Inspiration**: [Buttermax](https://buttermax.net/) - Premium design agency
- **Icons**: Custom SVG icons and Heroicons
- **Fonts**: System fonts for optimal performance
- **Animations**: Framer Motion and Three.js communities

---

Built with ❤️ by Roopesh S