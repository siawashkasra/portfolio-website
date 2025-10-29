import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Github, Linkedin, Mail } from 'lucide-react';

const SimpleSlideShow: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 'hero',
      title: "Hello, I'm Alex Chen",
      subtitle: "Creative Developer & Digital Artist",
      content: "I craft beautiful, interactive experiences that blend technology with artistry. Welcome to my creative journey.",
      type: 'hero'
    },
    {
      id: 'about',
      title: "About Me",
      subtitle: "5+ Years of Creative Development",
      content: "Passionate about creating digital experiences that inspire and engage. I bring together technical expertise and creative vision to build meaningful solutions.",
      type: 'about',
      stats: [
        { number: '50+', label: 'Projects Completed' },
        { number: '20+', label: 'Happy Clients' },
        { number: '5+', label: 'Years Experience' }
      ]
    },
    {
      id: 'projects',
      title: "Featured Projects",
      subtitle: "Creative Solutions & Innovations",
      content: "From e-commerce platforms to wellness apps, I've built diverse projects that solve real-world problems with elegant design.",
      type: 'projects',
      projects: [
        { name: 'Artisan Marketplace', tech: 'React, Node.js, MongoDB' },
        { name: 'MindfulMoments App', tech: 'React Native, Firebase' },
        { name: 'EcoTracker Dashboard', tech: 'Vue.js, D3.js, Python' }
      ]
    },
    {
      id: 'skills',
      title: "Skills & Expertise",
      subtitle: "Modern Technologies & Tools",
      content: "Proficient in cutting-edge technologies with a focus on performance, scalability, and user experience.",
      type: 'skills',
      skills: [
        { name: 'React & TypeScript', level: 95 },
        { name: 'Node.js & Python', level: 88 },
        { name: 'UI/UX Design', level: 90 }
      ]
    },
    {
      id: 'contact',
      title: "Let's Connect",
      subtitle: "Ready to Start Your Project?",
      content: "I'm always excited to work on new challenges and meet creative people. Let's discuss how we can bring your ideas to life.",
      type: 'contact'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlideData = slides[currentSlide];

  const renderSlideContent = () => {
    const slide = currentSlideData;
    
    switch (slide.type) {
      case 'hero':
        return (
          <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto', padding: '0 2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
              <h1 style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(3rem, 8vw, 6rem)', 
                fontWeight: '900', 
                marginBottom: '0.5rem', 
                color: '#2c2c2c',
                lineHeight: '0.9',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase'
              }}>
                Hello,
              </h1>
              <h1 style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(2.5rem, 7vw, 5rem)', 
                fontWeight: '300', 
                marginBottom: '0.5rem', 
                color: '#666',
                lineHeight: '0.9',
                letterSpacing: '-0.01em'
              }}>
                I'm{' '}
                <span style={{
                  background: 'linear-gradient(135deg, #e91e63 0%, #f06292 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontWeight: '900',
                  textTransform: 'uppercase'
                }}>Alex Chen</span>
              </h1>
            </div>
            <p style={{ 
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(1.25rem, 3vw, 2rem)', 
              marginBottom: '1.5rem', 
              color: '#2c2c2c',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Creative Developer
            </p>
            <p style={{ 
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(1rem, 2.5vw, 1.5rem)', 
              marginBottom: '1rem', 
              color: '#2c2c2c',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              & Digital Artist
            </p>
            <p style={{ 
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(1rem, 2vw, 1.25rem)', 
              color: '#666', 
              marginBottom: '3rem',
              lineHeight: '1.5',
              fontWeight: '400',
              maxWidth: '600px',
              margin: '2rem auto 3rem auto'
            }}>
              {slide.content}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
              <a href="https://github.com" style={{ 
                padding: '1rem', 
                backgroundColor: 'rgba(255,255,255,0.8)', 
                borderRadius: '50%', 
                color: '#2c2c2c',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}>
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/siawashkasra/" style={{ 
                padding: '1rem', 
                backgroundColor: 'rgba(255,255,255,0.8)', 
                borderRadius: '50%', 
                color: '#2c2c2c',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}>
                <Linkedin size={24} />
              </a>
              <a href="mailto:alex@example.com" style={{ 
                padding: '1rem', 
                backgroundColor: 'rgba(255,255,255,0.8)', 
                borderRadius: '50%', 
                color: '#2c2c2c',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}>
                <Mail size={24} />
              </a>
            </div>
          </div>
        );
      
      case 'about':
        return (
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', padding: '0 2rem' }}>
            <h1 style={{ 
              fontSize: '3.5rem', 
              fontWeight: '900', 
              marginBottom: '1.5rem', 
              color: '#2c2c2c'
            }}>
              {slide.title}
            </h1>
            <p style={{ 
              fontSize: '1.5rem', 
              marginBottom: '2rem', 
              color: '#666'
            }}>
              {slide.subtitle}
            </p>
            <p style={{ 
              fontSize: '1.125rem', 
              color: '#666', 
              marginBottom: '3rem',
              lineHeight: '1.6'
            }}>
              {slide.content}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              {slide.stats?.map((stat, index) => (
                <div key={index} style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: '2.5rem', 
                    fontWeight: '900', 
                    color: '#e91e63',
                    marginBottom: '0.5rem'
                  }}>
                    {stat.number}
                  </div>
                  <div style={{ 
                    fontSize: '0.875rem', 
                    color: '#666',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'projects':
        return (
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', padding: '0 2rem' }}>
            <h1 style={{ 
              fontSize: '3.5rem', 
              fontWeight: '900', 
              marginBottom: '1.5rem', 
              color: '#2c2c2c'
            }}>
              {slide.title}
            </h1>
            <p style={{ 
              fontSize: '1.5rem', 
              marginBottom: '2rem', 
              color: '#666'
            }}>
              {slide.subtitle}
            </p>
            <p style={{ 
              fontSize: '1.125rem', 
              color: '#666', 
              marginBottom: '3rem',
              lineHeight: '1.6'
            }}>
              {slide.content}
            </p>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              {slide.projects?.map((project, index) => (
                <div key={index} style={{ 
                  backgroundColor: 'rgba(255,255,255,0.8)', 
                  padding: '1.5rem', 
                  borderRadius: '1rem',
                  textAlign: 'left'
                }}>
                  <h3 style={{ 
                    fontSize: '1.25rem', 
                    fontWeight: '700', 
                    color: '#2c2c2c',
                    marginBottom: '0.5rem'
                  }}>
                    {project.name}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#666' }}>
                    {project.tech}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'skills':
        return (
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', padding: '0 2rem' }}>
            <h1 style={{ 
              fontSize: '3.5rem', 
              fontWeight: '900', 
              marginBottom: '1.5rem', 
              color: '#2c2c2c'
            }}>
              {slide.title}
            </h1>
            <p style={{ 
              fontSize: '1.5rem', 
              marginBottom: '2rem', 
              color: '#666'
            }}>
              {slide.subtitle}
            </p>
            <p style={{ 
              fontSize: '1.125rem', 
              color: '#666', 
              marginBottom: '3rem',
              lineHeight: '1.6'
            }}>
              {slide.content}
            </p>
            <div style={{ display: 'grid', gap: '1.5rem', textAlign: 'left' }}>
              {slide.skills?.map((skill, index) => (
                <div key={index} style={{ 
                  backgroundColor: 'rgba(255,255,255,0.8)', 
                  padding: '1.5rem', 
                  borderRadius: '1rem'
                }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    marginBottom: '0.75rem'
                  }}>
                    <span style={{ fontWeight: '600', color: '#2c2c2c' }}>{skill.name}</span>
                    <span style={{ color: '#e91e63', fontWeight: '600' }}>{skill.level}%</span>
                  </div>
                  <div style={{ 
                    width: '100%', 
                    height: '0.5rem', 
                    backgroundColor: '#e5e7eb', 
                    borderRadius: '0.25rem',
                    overflow: 'hidden'
                  }}>
                    <div style={{ 
                      width: `${skill.level}%`, 
                      height: '100%', 
                      backgroundColor: '#e91e63',
                      borderRadius: '0.25rem'
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'contact':
        return (
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', padding: '0 2rem' }}>
            <h1 style={{ 
              fontSize: '3.5rem', 
              fontWeight: '900', 
              marginBottom: '1.5rem', 
              color: '#2c2c2c'
            }}>
              {slide.title}
            </h1>
            <p style={{ 
              fontSize: '1.5rem', 
              marginBottom: '2rem', 
              color: '#666'
            }}>
              {slide.subtitle}
            </p>
            <p style={{ 
              fontSize: '1.125rem', 
              color: '#666', 
              marginBottom: '3rem',
              lineHeight: '1.6'
            }}>
              {slide.content}
            </p>
            <div style={{ 
              backgroundColor: 'rgba(255,255,255,0.8)', 
              padding: '2rem', 
              borderRadius: '1.5rem',
              marginBottom: '2rem'
            }}>
              <h3 style={{ 
                fontSize: '1.25rem', 
                fontWeight: '700', 
                color: '#2c2c2c',
                marginBottom: '1rem'
              }}>
                Get In Touch
              </h3>
              <p style={{ color: '#666', marginBottom: '1rem' }}>
                📧 alex.chen@example.com
              </p>
              <p style={{ color: '#666', marginBottom: '1rem' }}>
                📱 +1 (555) 123-4567
              </p>
              <p style={{ color: '#666' }}>
                📍 San Francisco, CA
              </p>
            </div>
            <button style={{
              backgroundColor: '#e91e63',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '2rem',
              border: 'none',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Start a Project
            </button>
          </div>
        );
      
      default:
        return (
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', padding: '0 2rem' }}>
            <h1 style={{ 
              fontSize: '3.5rem', 
              fontWeight: '900', 
              marginBottom: '1.5rem', 
              color: '#2c2c2c'
            }}>
              {slide.title}
            </h1>
            <p style={{ 
              fontSize: '1.5rem', 
              marginBottom: '2rem', 
              color: '#666'
            }}>
              {slide.subtitle}
            </p>
            <p style={{ 
              fontSize: '1.125rem', 
              color: '#666'
            }}>
              {slide.content}
            </p>
          </div>
        );
    }
  };

  return (
    <div style={{ 
      width: '100%', 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      position: 'relative',
      background: 'linear-gradient(135deg, #f5f1eb 0%, #e8ddd4 100%)'
    }}>
      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        style={{
          position: 'fixed',
          left: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 50,
          padding: '0.75rem',
          backgroundColor: 'rgba(255,255,255,0.8)',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          color: '#2c2c2c'
        }}
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        style={{
          position: 'fixed',
          right: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 50,
          padding: '0.75rem',
          backgroundColor: 'rgba(255,255,255,0.8)',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          color: '#2c2c2c'
        }}
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Content */}
      <motion.div
        key={currentSlide}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.5 }}
        style={{ width: '100%', maxWidth: '1200px', padding: '0 2rem' }}
      >
        {renderSlideContent()}
      </motion.div>

      {/* Slide Indicators */}
      <div style={{
        position: 'fixed',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '0.75rem',
        zIndex: 50
      }}>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            style={{
              width: '0.75rem',
              height: '0.75rem',
              borderRadius: '50%',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backgroundColor: index === currentSlide ? '#e91e63' : '#9ca3af'
            }}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div style={{
        position: 'fixed',
        top: '2rem',
        right: '2rem',
        backgroundColor: 'rgba(255,255,255,0.8)',
        padding: '0.5rem 1rem',
        borderRadius: '2rem',
        zIndex: 50
      }}>
        <span style={{ 
          fontSize: '0.875rem', 
          fontWeight: '500', 
          color: '#2c2c2c' 
        }}>
          {currentSlide + 1} / {slides.length}
        </span>
      </div>
    </div>
  );
};

export default SimpleSlideShow;