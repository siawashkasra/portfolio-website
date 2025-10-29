import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, BookOpen } from 'lucide-react';
import MagicalQuotes from './MagicalQuotes';

const CreativeSlideShow: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { id: 'hero', type: 'hero' },
    { id: 'about', type: 'about' },
    { id: 'projects', type: 'projects' },
    { id: 'skills', type: 'skills' },
    { id: 'contact', type: 'contact' }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key >= '1' && e.key <= '5') {
        e.preventDefault();
        setCurrentSlide(parseInt(e.key) - 1);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const renderSlideContent = () => {
    const slide = slides[currentSlide];
    
    switch (slide.type) {
      case 'hero':
        return (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            textAlign: 'center',
            height: '100%',
            padding: '0 2rem'
          }}>
            {/* Main Title */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h1 style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(3rem, 10vw, 6rem)', 
                fontWeight: '900', 
                margin: '0',
                color: '#2c2c2c',
                lineHeight: '0.8',
                letterSpacing: '-0.05em',
                textTransform: 'uppercase'
              }}>
                HELLO
              </h1>
              <div style={{ 
                display: 'flex', 
                alignItems: 'baseline', 
                justifyContent: 'center',
                gap: '0.75rem',
                flexWrap: 'wrap',
                margin: '0.5rem 0'
              }}>
                <span style={{ 
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(1.5rem, 5vw, 3rem)', 
                  fontWeight: '300', 
                  color: '#666',
                  textTransform: 'lowercase'
                }}>
                  I'm
                </span>
                <span style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                  fontWeight: '900',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textTransform: 'uppercase',
                  letterSpacing: '-0.02em'
                }}>
                  SIAWASH KASRA
                </span>
              </div>
            </div>

            {/* Subtitle */}
            <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
              <p style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontSize: 'clamp(1.25rem, 3vw, 2rem)', 
                fontWeight: '700', 
                color: '#2c2c2c',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                margin: '0.25rem 0'
              }}>
                COMPUTER SCIENTIST
              </p>
              <p style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontSize: 'clamp(1rem, 2.5vw, 1.5rem)', 
                fontWeight: '300', 
                color: '#8b5cf6',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                margin: '0.25rem 0'
              }}>
                & AI RESEARCHER
              </p>
            </div>

            {/* Description */}
            <p style={{ 
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(0.875rem, 2vw, 1.125rem)', 
              color: '#666', 
              lineHeight: '1.5',
              fontWeight: '400',
              maxWidth: '450px',
              textAlign: 'center',
              marginBottom: '2rem'
            }}>
              Author at The AI Odyssey | Host of "Gap" Podcast | Technical Consultant bridging AI innovation with practical solutions
            </p>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
              {[
                { icon: <Github size={24} />, href: 'https://github.com/siawashkasra' },
                { icon: <Linkedin size={24} />, href: 'https://www.linkedin.com/in/siawashkasra/' },
                { icon: <BookOpen size={24} />, href: 'https://substack.com/@siawashkasra' },
                { icon: <Mail size={24} />, href: 'mailto:siawash.kasra@example.com' }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  style={{ 
                    padding: '0.75rem', 
                    backgroundColor: 'rgba(255,255,255,0.9)', 
                    borderRadius: '50%', 
                    color: '#2c2c2c',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        );

      case 'about':
        return (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            textAlign: 'center',
            height: '100%',
            padding: '0 2rem'
          }}>
            <div style={{ marginBottom: '2rem' }}>
              <h1 style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(3rem, 8vw, 5rem)', 
                fontWeight: '900', 
                margin: '0',
                color: '#2c2c2c',
                lineHeight: '0.8',
                letterSpacing: '-0.05em',
                textTransform: 'uppercase'
              }}>
                ABOUT
              </h1>
              <h1 style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(2.5rem, 6vw, 4rem)', 
                fontWeight: '300', 
                margin: '0',
                color: '#8b5cf6',
                lineHeight: '0.8',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase'
              }}>
                ME
              </h1>
            </div>

            <p style={{ 
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(1rem, 2.5vw, 1.5rem)', 
              fontWeight: '600', 
              color: '#2c2c2c',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1.5rem'
            }}>
              10+ YEARS OF TECHNICAL EXCELLENCE
            </p>

            <p style={{ 
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(0.875rem, 2vw, 1.125rem)', 
              color: '#666', 
              lineHeight: '1.5',
              fontWeight: '400',
              maxWidth: '500px',
              textAlign: 'center',
              marginBottom: '2rem'
            }}>
              Computer Scientist and AI Researcher with extensive experience in software engineering, 
              technical consulting, and content creation. Currently leading AI innovation at Orhan Technology 
              and sharing insights through The AI Odyssey.
            </p>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(3, 1fr)', 
              gap: '1.5rem',
              width: '100%',
              maxWidth: '500px'
            }}>
              {[
                { number: '10+', label: 'YEARS EXP' },
                { number: '100+', label: 'PROJECTS' },
                { number: '3', label: 'COMPANIES' }
              ].map((stat, index) => (
                <div key={index} style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', 
                    fontWeight: '900', 
                    color: '#8b5cf6',
                    marginBottom: '0.5rem',
                    lineHeight: '1'
                  }}>
                    {stat.number}
                  </div>
                  <div style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)', 
                    color: '#666',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    fontWeight: '600'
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
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            textAlign: 'center',
            height: '100%',
            padding: '0 2rem'
          }}>
            <div style={{ marginBottom: '2rem' }}>
              <h1 style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', 
                fontWeight: '900', 
                margin: '0',
                color: '#2c2c2c',
                lineHeight: '0.8',
                letterSpacing: '-0.05em',
                textTransform: 'uppercase'
              }}>
                FEATURED
              </h1>
              <h1 style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', 
                fontWeight: '300', 
                margin: '0',
                color: '#e91e63',
                lineHeight: '0.8',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase'
              }}>
                PROJECTS
              </h1>
            </div>

            <p style={{ 
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(0.875rem, 2vw, 1.25rem)', 
              fontWeight: '600', 
              color: '#2c2c2c',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '2rem'
            }}>
              CREATIVE SOLUTIONS & INNOVATIONS
            </p>

            <div style={{ 
              display: 'grid', 
              gap: '1.25rem',
              width: '100%',
              maxWidth: '650px'
            }}>
              {[
                { name: 'THE AI ODYSSEY', tech: 'Content Platform • AI Research • Publishing', color: '#8b5cf6' },
                { name: 'GAP PODCAST', tech: 'Audio Production • Content Creation • Hosting', color: '#10b981' },
                { name: 'ORHAN TECHNOLOGY', tech: 'Technical Consulting • AI Solutions • Strategy', color: '#6366f1' }
              ].map((project, index) => (
                <div key={index} style={{ 
                  backgroundColor: 'rgba(255,255,255,0.9)', 
                  padding: '1.5rem', 
                  borderRadius: '1rem',
                  textAlign: 'left',
                  borderLeft: `5px solid ${project.color}`
                }}>
                  <h3 style={{ 
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', 
                    fontWeight: '900', 
                    color: '#2c2c2c',
                    marginBottom: '0.5rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.02em'
                  }}>
                    {project.name}
                  </h3>
                  <p style={{ 
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)', 
                    color: '#666',
                    fontWeight: '500',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {project.tech}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'skills':
        return (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            textAlign: 'center',
            height: '100%',
            padding: '0 2rem'
          }}>
            <div style={{ marginBottom: '2rem' }}>
              <h1 style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', 
                fontWeight: '900', 
                margin: '0',
                color: '#2c2c2c',
                lineHeight: '0.8',
                letterSpacing: '-0.05em',
                textTransform: 'uppercase'
              }}>
                SKILLS &
              </h1>
              <h1 style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', 
                fontWeight: '300', 
                margin: '0',
                color: '#e91e63',
                lineHeight: '0.8',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase'
              }}>
                EXPERTISE
              </h1>
            </div>

            <div style={{ 
              display: 'grid', 
              gap: '1.5rem',
              width: '100%',
              maxWidth: '550px'
            }}>
              {[
                { name: 'PYTHON & AI/ML', level: 95, color: '#8b5cf6' },
                { name: 'JAVASCRIPT & SQL', level: 90, color: '#10b981' },
                { name: 'TECHNICAL CONSULTING', level: 92, color: '#6366f1' }
              ].map((skill, index) => (
                <div key={index} style={{ 
                  backgroundColor: 'rgba(255,255,255,0.9)', 
                  padding: '1.5rem', 
                  borderRadius: '1rem',
                  textAlign: 'left'
                }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '0.75rem'
                  }}>
                    <span style={{ 
                      fontFamily: 'Montserrat, sans-serif',
                      fontWeight: '700', 
                      color: '#2c2c2c',
                      fontSize: 'clamp(0.875rem, 2vw, 1.125rem)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.02em'
                    }}>
                      {skill.name}
                    </span>
                    <span style={{ 
                      fontFamily: 'Montserrat, sans-serif',
                      color: skill.color, 
                      fontWeight: '900',
                      fontSize: 'clamp(1rem, 2.5vw, 1.25rem)'
                    }}>
                      {skill.level}%
                    </span>
                  </div>
                  <div style={{ 
                    width: '100%', 
                    height: '6px', 
                    backgroundColor: '#e5e7eb', 
                    borderRadius: '3px',
                    overflow: 'hidden'
                  }}>
                    <div style={{ 
                      width: `${skill.level}%`, 
                      height: '100%', 
                      backgroundColor: skill.color,
                      borderRadius: '3px',
                      transition: 'width 1s ease-out'
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            textAlign: 'center',
            height: '100%',
            padding: '0 2rem'
          }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h1 style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(2.25rem, 6vw, 4.5rem)', 
                fontWeight: '900', 
                margin: '0',
                color: '#2c2c2c',
                lineHeight: '0.8',
                letterSpacing: '-0.05em',
                textTransform: 'uppercase'
              }}>
                LET'S
              </h1>
              <h1 style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(2.25rem, 6vw, 4.5rem)', 
                fontWeight: '300', 
                margin: '0',
                color: '#e91e63',
                lineHeight: '0.8',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase'
              }}>
                CONNECT
              </h1>
            </div>

            <p style={{ 
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(1rem, 2.5vw, 1.5rem)', 
              fontWeight: '600', 
              color: '#2c2c2c',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '2rem'
            }}>
              READY TO START YOUR PROJECT?
            </p>

            <div style={{ 
              display: 'grid', 
              gap: '1.25rem',
              width: '100%',
              maxWidth: '500px',
              marginBottom: '1.5rem'
            }}>
              {[
                { 
                  icon: '📧', 
                  title: 'EMAIL', 
                  value: 'siawash.kasra@example.com',
                  color: '#8b5cf6'
                },
                { 
                  icon: '💼', 
                  title: 'LINKEDIN', 
                  value: 'siawashkasra',
                  color: '#10b981'
                },
                { 
                  icon: '📍', 
                  title: 'LOCATION', 
                  value: 'Kabul, Afghanistan',
                  color: '#6366f1'
                }
              ].map((contact, index) => (
                <div key={index} style={{ 
                  backgroundColor: 'rgba(255,255,255,0.9)', 
                  padding: '1.25rem', 
                  borderRadius: '1rem',
                  textAlign: 'left',
                  borderLeft: `5px solid ${contact.color}`,
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer'
                }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    marginBottom: '0.5rem'
                  }}>
                    <span style={{ 
                      fontSize: '1.25rem',
                      marginRight: '0.75rem'
                    }}>
                      {contact.icon}
                    </span>
                    <span style={{ 
                      fontFamily: 'Montserrat, sans-serif',
                      fontWeight: '700', 
                      color: '#2c2c2c',
                      fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.02em'
                    }}>
                      {contact.title}
                    </span>
                  </div>
                  <p style={{ 
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)', 
                    color: '#666',
                    fontWeight: '500',
                    margin: '0',
                    paddingLeft: '2rem'
                  }}>
                    {contact.value}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ 
              display: 'flex', 
              gap: '1.5rem',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <button style={{
                fontFamily: 'Montserrat, sans-serif',
                backgroundColor: '#8b5cf6',
                color: 'white',
                padding: '1rem 2.5rem',
                borderRadius: '2rem',
                border: 'none',
                fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                fontWeight: '700',
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                transition: 'all 0.3s ease'
              }}>
                START PROJECT
              </button>
              <button style={{
                fontFamily: 'Montserrat, sans-serif',
                backgroundColor: 'transparent',
                color: '#2c2c2c',
                padding: '1rem 2.5rem',
                borderRadius: '2rem',
                border: '2px solid #10b981',
                fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                fontWeight: '700',
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                transition: 'all 0.3s ease'
              }}>
                DOWNLOAD CV
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ 
      width: '100%', 
      height: '100vh', 
      position: 'relative',
      background: 'linear-gradient(135deg, #f5f1eb 0%, #e8ddd4 100%)',
      overflow: 'hidden'
    }}>
      {/* Page Navigation Menu */}
      <div style={{
        position: 'fixed',
        top: '3rem',
        left: '3rem',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        {[
          { name: 'HELLO', id: 0, subtitle: 'Introduction' },
          { name: 'ABOUT', id: 1, subtitle: 'My Story' },
          { name: 'WORK', id: 2, subtitle: 'Projects' },
          { name: 'SKILLS', id: 3, subtitle: 'Expertise' },
          { name: 'CONTACT', id: 4, subtitle: 'Connect' }
        ].map((page) => (
          <motion.button
            key={page.id}
            onClick={() => setCurrentSlide(page.id)}
            style={{
              background: currentSlide === page.id 
                ? 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)' 
                : 'rgba(255,255,255,0.9)',
              color: currentSlide === page.id ? 'white' : '#2c2c2c',
              border: 'none',
              borderRadius: '1rem',
              padding: '1rem 1.5rem',
              cursor: 'pointer',
              transition: 'all 0.4s ease',
              textAlign: 'left',
              minWidth: '140px',
              boxShadow: currentSlide === page.id 
                ? '0 8px 25px rgba(139, 92, 246, 0.3)' 
                : '0 4px 20px rgba(0,0,0,0.1)',
              transform: currentSlide === page.id ? 'scale(1.05)' : 'scale(1)'
            }}
            whileHover={{ 
              scale: currentSlide === page.id ? 1.05 : 1.02,
              y: -2
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.875rem',
              fontWeight: '900',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: '0.25rem',
              lineHeight: '1'
            }}>
              {page.name}
            </div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.75rem',
              fontWeight: '400',
              opacity: 0.8,
              textTransform: 'capitalize',
              letterSpacing: '0.02em'
            }}>
              {page.subtitle}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Slide Content */}
      <motion.div
        key={currentSlide}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -100 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        style={{ 
          width: '100%', 
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {renderSlideContent()}
      </motion.div>

      {/* Bottom Navigation Hint */}
      <div style={{
        position: 'fixed',
        bottom: '2rem',
        right: '3rem',
        zIndex: 50,
        textAlign: 'right'
      }}>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.75rem',
          color: 'rgba(44, 44, 44, 0.6)',
          fontWeight: '400',
          margin: '0',
          letterSpacing: '0.05em'
        }}>
          Click page names to navigate
        </p>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.75rem',
          color: 'rgba(44, 44, 44, 0.6)',
          fontWeight: '400',
          margin: '0',
          letterSpacing: '0.05em'
        }}>
          or use arrow keys ← →
        </p>
      </div>

      {/* Elegant Progress Indicator */}
      <div style={{
        position: 'fixed',
        top: '3rem',
        right: '3rem',
        zIndex: 50,
        textAlign: 'right'
      }}>
        <div style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '2rem',
          fontWeight: '900',
          color: '#8b5cf6',
          lineHeight: '1',
          marginBottom: '0.25rem'
        }}>
          0{currentSlide + 1}
        </div>
        <div style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.75rem',
          color: 'rgba(44, 44, 44, 0.6)',
          fontWeight: '400',
          textTransform: 'uppercase',
          letterSpacing: '0.1em'
        }}>
          of 0{slides.length}
        </div>
        <div style={{
          width: '60px',
          height: '2px',
          backgroundColor: 'rgba(139, 92, 246, 0.2)',
          marginTop: '0.5rem',
          borderRadius: '1px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${((currentSlide + 1) / slides.length) * 100}%`,
            height: '100%',
            backgroundColor: '#8b5cf6',
            transition: 'width 0.4s ease'
          }} />
        </div>
      </div>

      {/* Magical Quotes */}
      <MagicalQuotes />
    </div>
  );
};

export default CreativeSlideShow;