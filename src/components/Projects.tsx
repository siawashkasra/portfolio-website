import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Palette, Smartphone, Globe } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: 'Artisan Marketplace',
      description: 'A vibrant e-commerce platform connecting local artisans with art lovers worldwide. Features real-time chat, secure payments, and AR product preview.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AR.js'],
      liveUrl: '#',
      githubUrl: '#',
      icon: <Palette size={24} />
    },
    {
      id: 2,
      title: 'MindfulMoments',
      description: 'A meditation and wellness app with guided sessions, progress tracking, and community features. Built with React Native for cross-platform compatibility.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      tags: ['React Native', 'Firebase', 'Redux', 'Expo', 'TypeScript'],
      liveUrl: '#',
      githubUrl: '#',
      icon: <Smartphone size={24} />
    },
    {
      id: 3,
      title: 'EcoTracker Dashboard',
      description: 'An environmental impact tracking dashboard for businesses. Visualizes carbon footprint data with interactive charts and sustainability recommendations.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      tags: ['Vue.js', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL'],
      liveUrl: '#',
      githubUrl: '#',
      icon: <Globe size={24} />
    },
    {
      id: 4,
      title: 'Creative Studio Portfolio',
      description: 'A stunning portfolio website for a design studio featuring smooth animations, 3D elements, and an immersive user experience.',
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop',
      tags: ['Next.js', 'Three.js', 'Framer Motion', 'GSAP', 'Tailwind'],
      liveUrl: '#',
      githubUrl: '#',
      icon: <Palette size={24} />
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            A collection of projects that showcase my passion for creating meaningful digital experiences.
            Each project tells a story and solves real-world problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="glass rounded-2xl overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.icon}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-purple-100 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-purple-500/20 text-purple-200 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.a
                    href={project.liveUrl}
                    className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink size={16} />
                    <span className="text-sm">Live Demo</span>
                  </motion.a>
                  <motion.a
                    href={project.githubUrl}
                    className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github size={16} />
                    <span className="text-sm">Source</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <a href="#contact" className="btn btn-outline">
            Want to see more? Let's talk!
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;