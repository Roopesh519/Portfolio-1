import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'

const SkillsRadial = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  const getSkillColor = (level) => {
    if (level >= 80) return 'from-green-400 to-emerald-500'
    if (level >= 60) return 'from-blue-400 to-cyan-500'
    if (level >= 40) return 'from-yellow-400 to-orange-500'
    return 'from-red-400 to-pink-500'
  }

  return (
    <div className="py-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            My expertise across different technologies and tools
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {portfolioData.skills.technical.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="group"
            >
              <div className="bg-gray-800/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-gray-800/70 transition-all duration-300">
                {/* Skill Header */}
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">
                    {skill.name}
                  </h3>
                  <span className="text-gray-400 text-sm">{skill.level}%</span>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-2 rounded-full bg-gradient-to-r ${getSkillColor(skill.level)}`}
                    />
                  </div>
                </div>

                {/* Category */}
                <p className="text-gray-400 text-sm">{skill.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          variants={itemVariants}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Soft <span className="gradient-text">Skills</span>
          </h3>
          
          <motion.div
            variants={containerVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            {portfolioData.skills.soft.map((skill, index) => (
              <motion.div
                key={skill}
                variants={itemVariants}
                whileHover={{ scale: 1.1 }}
                className="px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full text-white font-medium hover:from-purple-500/30 hover:to-pink-500/30 transition-all duration-300"
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Skills Visualization */}
        <motion.div
          variants={itemVariants}
          className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* React Native Focus */}
          <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">React Native Expertise</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Mobile Development</span>
                <span className="text-blue-400 font-semibold">90%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Cross-platform Testing</span>
                <span className="text-blue-400 font-semibold">85%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Performance Optimization</span>
                <span className="text-blue-400 font-semibold">80%</span>
              </div>
            </div>
          </div>

          {/* Testing Focus */}
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Testing & Automation</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Automation Testing</span>
                <span className="text-green-400 font-semibold">88%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">API Testing</span>
                <span className="text-green-400 font-semibold">80%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">CI/CD Integration</span>
                <span className="text-green-400 font-semibold">75%</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default SkillsRadial
