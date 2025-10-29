import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Zap, Heart } from 'lucide-react';

const AboutSlide: React.FC = () => {
  const stats = [
    { number: '5+', label: 'Years Experience' },
    { number: '50+', label: 'Projects Completed' },
    { number: '20+', label: 'Happy Clients' },
    { number: '100%', label: 'Satisfaction Rate' }
  ];

  const values = [
    {
      icon: <Code size={32} />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable solutions'
    },
    {
      icon: <Palette size={32} />,
      title: 'Creative Design',
      description: 'Blending aesthetics with functionality'
    },
    {
      icon: <Zap size={32} />,
      title: 'Performance',
      description: 'Fast, efficient, user-friendly experiences'
    },
    {
      icon: <Heart size={32} />,
      title: 'Passion',
      description: 'Dedicated to making a difference'
    }
  ];

  return (
    <div className="w-full h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - About content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.h2
              className="text-5xl md:text-6xl font-black mb-8"
              style={{ color: '#2c2c2c' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              About{' '}
              <span className="gradient-text">Me</span>
            </motion.h2>

            <motion.p
              className="text-xl mb-6 leading-relaxed"
              style={{ color: '#666' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              I'm a passionate developer who transforms ideas into digital reality. 
              With a unique blend of technical expertise and creative vision, I craft 
              experiences that not only function flawlessly but also inspire and engage.
            </motion.p>

            <motion.p
              className="text-lg mb-8"
              style={{ color: '#666' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              My journey began with curiosity and has evolved into a career dedicated 
              to pushing the boundaries of what's possible in web development and digital design.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                >
                  <div className="text-3xl font-black gradient-text mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 uppercase tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side - Values grid */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="glass p-6 text-center hover:card-pink hover:text-white transition-all duration-300 cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="mb-4 flex justify-center text-pink-500">
                  {value.icon}
                </div>
                <h3 className="font-bold mb-2 text-lg">{value.title}</h3>
                <p className="text-sm opacity-80">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <motion.div
        className="absolute top-20 right-20 w-40 h-40 rounded-full opacity-10"
        style={{ background: 'linear-gradient(135deg, #e91e63 0%, #f06292 100%)' }}
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default AboutSlide;