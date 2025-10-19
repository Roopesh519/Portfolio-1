import { motion } from 'framer-motion'
import { useScroll, useTransform } from 'framer-motion'

const SectionTransition = ({ children, className = "" }) => {
  const { scrollYProgress } = useScroll()
  
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [100, 0, 0, -100])
  const scale = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.8, 1, 1, 0.8])

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default SectionTransition
