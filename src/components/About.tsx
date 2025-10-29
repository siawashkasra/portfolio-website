import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Zap, Heart } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: <Code size={32} />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable code with modern best practices'
    },
    {
      icon: <Palette size={32} />,
      title: 'Creative Design',
      description: 'Blending aesthetics with functionality for memorable experiences'
    },
    {
      icon: <Zap size={32} />,
      title: 'Performance',
      description: 'Optimized solutions that are fast, efficient, and user-friendly'
    },
    {
      icon: <Heart size={32} />,
      title: 'Passion',
      description: 'Dedicated to crafting digital experiences that make a difference'
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About Me
          </h2>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: '#666' }}>
            I'm a passionate developer who loves creating digital experiences that inspire and engage.
            With a background in both technology and design, I bring a unique perspective to every project.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-4">My Journey</h3>
              <p className="text-purple-100 mb-4">
                Started as a curious kid who loved taking apart computers, I've evolved into a 
                full-stack developer with over 5 years of experience. My journey has taken me 
                through various technologies and creative challenges.
              </p>
              <p className="text-purple-100 mb-6">
                I believe in the power of technology to solve real-world problems and create 
                meaningful connections. When I'm not coding, you'll find me exploring new design 
                trends, contributing to open-source projects, or experimenting with digital art.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-purple-500/30 text-purple-100 rounded-full text-sm">
                  Problem Solver
                </span>
                <span className="px-3 py-1 bg-blue-500/30 text-blue-100 rounded-full text-sm">
                  Creative Thinker
                </span>
                <span className="px-3 py-1 bg-pink-500/30 text-pink-100 rounded-full text-sm">
                  Team Player
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="glass p-6 rounded-xl text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-purple-300 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h4 className="text-white font-semibold mb-2">{feature.title}</h4>
                <p className="text-purple-100 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;