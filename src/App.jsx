import { Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import ThemeToggle from './components/ThemeToggle'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import { useDeviceDetection, useReducedMotion } from './hooks/useDeviceDetection'

function App() {
  const [theme, setTheme] = useState('dark')
  const [cursorVariant, setCursorVariant] = useState('default')
  const navigate = useNavigate()
  const { isMobile, isLowEnd } = useDeviceDetection()
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setTheme(savedTheme)
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setTheme(prefersDark ? 'dark' : 'light')
    }
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Only trigger if no input is focused
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      
      switch (e.key.toLowerCase()) {
        case 'c':
          navigate('/contact')
          break
        case 'h':
          navigate('/')
          break
        case 'a':
          navigate('/about')
          break
        case 'p':
          navigate('/projects')
          break
        case 't':
          toggleTheme()
          break
        default:
          break
      }
    }

    document.addEventListener('keydown', handleKeyPress)
    return () => document.removeEventListener('keydown', handleKeyPress)
  }, [navigate])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 light:from-gray-50 light:via-blue-50 light:to-gray-100 transition-colors duration-500">
      {!isMobile && !isLowEnd && <Cursor cursorVariant={cursorVariant} />}
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <Navbar />
      
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home setCursorVariant={setCursorVariant} />} />
          <Route path="/about" element={<About setCursorVariant={setCursorVariant} />} />
          <Route path="/projects" element={<Projects setCursorVariant={setCursorVariant} />} />
          <Route path="/contact" element={<Contact setCursorVariant={setCursorVariant} />} />
        </Routes>
      </AnimatePresence>
      
      <Footer />
    </div>
  )
}

export default App