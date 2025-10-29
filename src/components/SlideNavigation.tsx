import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  onGoToSlide: (index: number) => void;
}

const SlideNavigation: React.FC<SlideNavigationProps> = ({
  currentSlide,
  totalSlides,
  onNext,
  onPrev,
  onGoToSlide,
}) => {
  return (
    <>
      {/* Navigation Arrows */}
      <motion.button
        className="fixed left-8 top-1/2 transform -translate-y-1/2 z-50 p-3 rounded-full glass hover:bg-pink-500 hover:text-white transition-all duration-300"
        onClick={onPrev}
        disabled={currentSlide === 0}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{ opacity: currentSlide === 0 ? 0.3 : 1 }}
      >
        <ChevronLeft size={24} />
      </motion.button>

      <motion.button
        className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50 p-3 rounded-full glass hover:bg-pink-500 hover:text-white transition-all duration-300"
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{ opacity: currentSlide === totalSlides - 1 ? 0.3 : 1 }}
      >
        <ChevronRight size={24} />
      </motion.button>

      {/* Slide Indicators */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex space-x-3">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <motion.button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-pink-500 scale-125'
                : 'bg-gray-400 hover:bg-gray-600'
            }`}
            onClick={() => onGoToSlide(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="fixed top-8 right-8 z-50 glass px-4 py-2 rounded-full">
        <span className="text-sm font-medium text-dark">
          {currentSlide + 1} / {totalSlides}
        </span>
      </div>
    </>
  );
};

export default SlideNavigation;