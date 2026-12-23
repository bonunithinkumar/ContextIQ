import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isChat = location.pathname === '/chat';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isChat
          ? 'bg-ivory/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(84,70,58,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between h-16">
        {/* Wordmark */}
        <Link
          to="/chat"
          className="font-display text-2xl text-charcoal tracking-tight hover:text-terracotta transition-colors duration-200"
        >
          Context IQ
        </Link>

        {/* Upload page: back to chat */}
        {!isChat && (
          <Link
            to="/chat"
            className="text-sm font-medium text-charcoal/70 hover:text-terracotta transition-colors duration-200 flex items-center gap-1.5"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="opacity-60">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Chat
          </Link>
        )}

        {/* Chat page: go to upload */}
        {isChat && (
          <Link
            to="/upload"
            className="text-sm font-medium text-charcoal/70 hover:text-terracotta transition-colors duration-200 flex items-center gap-1.5"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="opacity-60">
              <path d="M8 10V3M8 3L5 6M8 3L11 6M3 11.5V12.5C3 13.0523 3.44772 13.5 4 13.5H12C12.5523 13.5 13 13.0523 13 12.5V11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Upload Documents
          </Link>
        )}
      </div>
    </motion.nav>
  );
}
