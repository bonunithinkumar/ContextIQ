import { useNavigate } from 'react-router-dom';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import UploadZone from '../components/UploadZone';
import { pageTransition } from '../animations/transitions';

export default function Landing() {
  const navigate = useNavigate();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const handleUploadComplete = (result) => {
    // Navigate to chat with upload result data
    navigate('/chat', {
      state: {
        uploadResult: result,
        justUploaded: true,
      },
    });
  };

  const background = useMotionTemplate`
    radial-gradient(
      800px circle at ${mouseX}px ${mouseY}px,
      rgba(234,93,54,0.08),
      transparent 80%
    )
  `;

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen relative overflow-hidden"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background }}
      />
      <div 
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: 'radial-gradient(var(--color-charcoal) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <Hero />
        <UploadZone onUploadComplete={handleUploadComplete} />

        <footer className="pb-8 text-center mt-auto">
          <p className="text-xs text-charcoal/30">
            Context IQ v1.0 — Intelligent document analysis
          </p>
        </footer>
      </div>
    </motion.div>
  );
}
