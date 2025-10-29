import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';

const ProjectsSlide: React.FC = () => {
  const [currentProject, setCurrentProject] = useState(0);

  const projects = [
    {
      id: 1,
      title: 'Artisan Marketplace',
      category: 'E-commerce Platform',
      description: 'A vibrant marketplace connecting local artisans with art lovers worldwide. Features real-time chat, secure payments, and AR product preview.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AR.js'],
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: 2,
      title: 'MindfulMoments',
      category: 'Wellness App',
      description: 'A meditation and wellness app with guided sessions, progress tracking, and community features. Built for cross-platform compatibility.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      tags: ['React Native', 'Firebase', 'Redux', 'Expo'],
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: 3,
      title: 'EcoTracker Dashboard',
      category: 'Data Visualization',
      description: 'Environmental impact tracking dashboard for businesses. Visualizes carbon footprint data with interactive charts and sustainability recommendations.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      tags: ['Vue.js', 'D3.js', 'Python', 'FastAPI'],
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const project = projects[currentProject];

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
          Featured{' '}
          <span className="gradient-text">Projects</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Project Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject}
                className="relative rounded-3xl overflow-hidden shadow-2xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-96 object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20`} />
              </motion.div>
            </AnimatePresence>

            {/* Project Navigation */}
            <div className="flex justify-between items-center mt-6">
              <button
                onClick={prevProject}
                className="p-3 rounded-full glass hover:bg-pink-500 hover:text-white transition-all duration-300"
              >
                <ChevronLeft size={24} />
              </button>
              
              <div className="flex space-x-2">
                {projects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentProject(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentProject ? 'bg-pink-500' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextProject}
                className="p-3 rounded-full glass hover:bg-pink-500 hover:text-white transition-all duration-300"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </motion.div>

          {/* Project Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-sm uppercase tracking-wide text-pink-500 font-semibold mb-2">
                  {project.category}
                </div>
                
                <h3 className="text-4xl font-black mb-6" style={{ color: '#2c2c2c' }}>
                  {project.title}
                </h3>
                
                <p className="text-lg mb-8 leading-relaxed" style={{ color: '#666' }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.button
                    className="btn btn-primary flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink size={20} />
                    Live Demo
                  </motion.button>
                  <motion.button
                    className="btn btn-outline flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github size={20} />
                    Source Code
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsSlide;