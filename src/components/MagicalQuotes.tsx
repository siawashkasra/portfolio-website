import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MagicalQuotes: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState(0);

  const quotes = [
    {
      text: "Any sufficiently advanced technology is indistinguishable from magic.",
      author: "Arthur C. Clarke",
      category: "AI & Technology"
    },
    {
      text: "The best way to predict the future is to invent it.",
      author: "Alan Kay",
      category: "Innovation"
    },
    {
      text: "Code is like humor. When you have to explain it, it's bad.",
      author: "Cory House",
      category: "Programming"
    },
    {
      text: "Machine learning is the new electricity.",
      author: "Andrew Ng",
      category: "AI"
    },
    {
      text: "First, solve the problem. Then, write the code.",
      author: "John Johnson",
      category: "Software Engineering"
    },
    {
      text: "The future belongs to those who learn more skills and combine them in creative ways.",
      author: "Robert Greene",
      category: "Learning"
    },
    {
      text: "AI is not going to replace humans, but humans with AI are going to replace humans without AI.",
      author: "Karim Lakhani",
      category: "AI Future"
    },
    {
      text: "Clean code always looks like it was written by someone who cares.",
      author: "Robert C. Martin",
      category: "Code Quality"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 8000); // Change quote every 8 seconds

    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      right: '2rem',
      transform: 'translateY(-50%)',
      zIndex: 40,
      width: '320px',
      pointerEvents: 'none'
    }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuote}
          initial={{ 
            opacity: 0, 
            scale: 0.8, 
            rotateY: -90,
            x: 100
          }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            rotateY: 0,
            x: 0
          }}
          exit={{ 
            opacity: 0, 
            scale: 0.8, 
            rotateY: 90,
            x: -100
          }}
          transition={{ 
            duration: 0.8, 
            ease: "easeInOut",
            type: "spring",
            stiffness: 100
          }}
          style={{
            background: currentQuote % 3 === 0 
              ? 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)'
              : currentQuote % 3 === 1
              ? 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)'
              : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            borderRadius: '20px',
            padding: '2.5rem',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.1)',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '280px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          {/* Geometric Quote Mark Design */}
          <div style={{
            position: 'absolute',
            top: '2rem',
            left: '2rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '1rem'
          }}>
            {/* Large Quote Mark */}
            <div style={{
              fontSize: '4rem',
              fontFamily: 'Georgia, serif',
              color: currentQuote % 3 === 0 
                ? '#8b5cf6'
                : currentQuote % 3 === 1
                ? 'rgba(255, 255, 255, 0.9)'
                : 'rgba(255, 255, 255, 0.8)',
              lineHeight: '1',
              fontWeight: '700'
            }}>
              "
            </div>
            
            {/* Decorative Lines */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              marginTop: '1rem'
            }}>
              <div style={{
                width: '60px',
                height: '3px',
                background: currentQuote % 3 === 0 
                  ? '#8b5cf6'
                  : currentQuote % 3 === 1
                  ? 'rgba(255, 255, 255, 0.8)'
                  : 'rgba(255, 255, 255, 0.7)',
                borderRadius: '2px'
              }} />
              <div style={{
                width: '40px',
                height: '2px',
                background: currentQuote % 3 === 0 
                  ? '#a855f7'
                  : currentQuote % 3 === 1
                  ? 'rgba(255, 255, 255, 0.6)'
                  : 'rgba(255, 255, 255, 0.5)',
                borderRadius: '1px'
              }} />
            </div>
          </div>

          {/* Decorative Dots Pattern */}
          <div style={{
            position: 'absolute',
            bottom: '2rem',
            right: '2rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(8, 1fr)',
            gap: '4px',
            width: '80px',
            opacity: 0.3
          }}>
            {Array.from({ length: 32 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: '3px',
                  height: '3px',
                  borderRadius: '50%',
                  background: currentQuote % 3 === 0 
                    ? '#8b5cf6'
                    : 'rgba(255, 255, 255, 0.8)'
                }}
              />
            ))}
          </div>

          {/* Content Area */}
          <div style={{
            marginTop: '6rem',
            marginBottom: '2rem'
          }}>
            {/* Quote category */}
            <div style={{
              fontSize: '0.75rem',
              fontFamily: 'Montserrat, sans-serif',
              color: currentQuote % 3 === 0 
                ? '#8b5cf6'
                : currentQuote % 3 === 1
                ? 'rgba(255, 255, 255, 0.8)'
                : 'rgba(255, 255, 255, 0.7)',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              marginBottom: '1.5rem',
              fontWeight: '700'
            }}>
              {quotes[currentQuote].category}
            </div>

            {/* Quote text */}
            <div style={{
              fontSize: '1.1rem',
              fontFamily: 'Inter, sans-serif',
              color: currentQuote % 3 === 0 
                ? '#1f2937'
                : 'rgba(255, 255, 255, 0.95)',
              lineHeight: '1.6',
              marginBottom: '2rem',
              fontWeight: '400'
            }}>
              {quotes[currentQuote].text}
            </div>

            {/* Author */}
            <div style={{
              fontSize: '0.875rem',
              fontFamily: 'Montserrat, sans-serif',
              color: currentQuote % 3 === 0 
                ? '#6b7280'
                : 'rgba(255, 255, 255, 0.8)',
              textAlign: 'right',
              fontWeight: '600',
              letterSpacing: '0.05em'
            }}>
              — {quotes[currentQuote].author}
            </div>
          </div>

          {/* Subtle magical glow */}
          <div style={{
            position: 'absolute',
            inset: '-1px',
            background: 'linear-gradient(45deg, rgba(139, 92, 246, 0.1), rgba(168, 85, 247, 0.1), rgba(139, 92, 246, 0.1))',
            borderRadius: '17px',
            zIndex: -1,
            animation: 'subtleGlow 6s ease-in-out infinite'
          }} />
        </motion.div>
      </AnimatePresence>

      <style>{`
        @keyframes subtleGlow {
          0%, 100% { 
            opacity: 0.5; 
          }
          50% { 
            opacity: 0.8; 
          }
        }
      `}</style>
    </div>
  );
};

export default MagicalQuotes;