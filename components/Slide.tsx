
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Flower2 } from 'lucide-react';

interface SlideProps {
  children: React.ReactNode;
  bgColor: string;
  id: string;
  pattern?: 'hearts' | 'flowers' | 'stars' | 'none';
}

const Slide: React.FC<SlideProps> = ({ children, bgColor, id, pattern = 'none' }) => {
  return (
    <section
      id={id}
      className={`h-[100dvh] w-full snap-start flex flex-col items-center justify-center p-4 transition-colors duration-1000 ${bgColor} relative overflow-hidden`}
    >
      {/* Decorative Ornaments */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle corners */}
        <div className="absolute top-6 left-6 w-16 h-16 border-t border-l border-rose-200/50" />
        <div className="absolute top-6 right-6 w-16 h-16 border-t border-r border-rose-200/50" />
        <div className="absolute bottom-6 left-6 w-16 h-16 border-b border-l border-rose-200/50" />
        <div className="absolute bottom-6 right-6 w-16 h-16 border-b border-r border-rose-200/50" />
        
        {pattern === 'hearts' && (
          <div className="absolute inset-0 overflow-hidden">
             {[...Array(8)].map((_, i) => (
               <motion.div
                 key={i}
                 animate={{ 
                   opacity: [0.03, 0.1, 0.03], 
                   y: [0, -30, 0],
                   scale: [1, 1.1, 1] 
                 }}
                 transition={{ duration: 7 + i, repeat: Infinity, delay: i * 0.5 }}
                 className="absolute text-rose-300"
                 style={{ top: `${10 + i * 12}%`, left: `${5 + (i * 25) % 90}%` }}
               >
                 <Heart size={16 + i * 4} fill={i % 3 === 0 ? "currentColor" : "none"} />
               </motion.div>
             ))}
          </div>
        )}
        {pattern === 'flowers' && (
          <div className="absolute inset-0 overflow-hidden">
             {[...Array(6)].map((_, i) => (
               <motion.div
                 key={i}
                 animate={{ rotate: [0, 360], opacity: [0.05, 0.12, 0.05] }}
                 transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "linear" }}
                 className="absolute text-rose-200"
                 style={{ 
                    top: i % 2 === 0 ? '5%' : '85%', 
                    left: i < 3 ? '5%' : '85%',
                    transform: `translate(${i * 10}px, ${i * 5}px)`
                 }}
               >
                 <Flower2 size={40 + i * 10} />
               </motion.div>
             ))}
          </div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="z-10 w-full flex flex-col items-center max-w-lg"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default Slide;
