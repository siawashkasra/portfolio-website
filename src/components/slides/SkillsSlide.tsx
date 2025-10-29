import React from 'react';
import { motion } from 'framer-motion';

const SkillsSlide: React.FC = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', level: 95, color: 'bg-blue-500' },
        { name: 'TypeScript', level: 90, color: 'bg-blue-600' },
        { name: 'Next.js', level: 85, color: 'bg-gray-800' },
        { name: 'Vue.js', level: 80, color: 'bg-green-500' },
        { name: 'Tailwind CSS', level: 92, color: 'bg-cyan-500' }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 88, color: 'bg-green-600' },
        { name: 'Python', level: 85, color: 'bg-yellow-500' },
        { name: 'PostgreSQL', level: 82, color: 'bg-blue-700' },
        { name: 'MongoDB', level: 80, color: 'bg-green-700' },
        { name: 'GraphQL', level: 75, color: 'bg-pink-500' }
      ]
    },
    {
      title: 'Design & Tools',
      skills: [
        { name: 'Figma', level: 90, color: 'bg-purple-500' },
        { name: 'Adobe Creative Suite', level: 85, color: 'bg-red-600' },
        { name: 'Three.js', level: 75, color: 'bg-orange-500' },
        { name: 'Git', level: 95, color: 'bg-orange-600' },
        { name: 'AWS', level: 80, color: 'bg-yellow-600' }
      ]
    }
  ];

  return (
    <div className="w-full h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-8 relative z-10">
        <motion.h2
          className="text-5xl md:text-6xl font-black text-center mb-16"
          style={{ color: '#2c2c2c' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Skills &{' '}
          <span className="gradient-text">Expertise</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="glass p-8 rounded-3xl"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: categoryIndex * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <h3 className="text-2xl font-black mb-8 text-center" style={{ color: '#2c2c2c' }}>
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: (categoryIndex * 0.2) + (skillIndex * 0.1) }}
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-semibold text-gray-700">{skill.name}</span>
                      <span className="text-sm text-pink-500 font-bold">{skill.level}%</span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <motion.div
                        className={`h-3 rounded-full ${skill.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ 
                          duration: 1.5, 
                          delay: (categoryIndex * 0.2) + (skillIndex * 0.1) + 0.5,
                          ease: "easeOut"
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="glass p-8 rounded-3xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-black mb-4" style={{ color: '#2c2c2c' }}>
              Always Learning
            </h3>
            <p className="text-lg mb-6" style={{ color: '#666' }}>
              Technology evolves rapidly, and so do I. Currently exploring AI/ML integration, 
              Web3 technologies, and advanced animation techniques.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-sm font-medium">
                🤖 Machine Learning
              </span>
              <span className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-sm font-medium">
                🌐 Web3 & Blockchain
              </span>
              <span className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-full text-sm font-medium">
                🎨 Advanced Animations
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <motion.div
        className="absolute bottom-20 left-20 w-32 h-32 rounded-full opacity-10"
        style={{ background: 'linear-gradient(135deg, #e91e63 0%, #f06292 100%)' }}
        animate={{
          rotate: [0, -360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default SkillsSlide;