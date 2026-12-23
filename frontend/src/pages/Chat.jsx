import { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import Navbar from '../components/Navbar';
import ChatLayout from '../components/ChatLayout';
import { sendChatMessage, fetchDocuments } from '../api/client';
import { pageTransition } from '../animations/transitions';

let messageIdCounter = 0;

export default function Chat() {
  const location = useLocation();
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [docsLoaded, setDocsLoaded] = useState(false);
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

  const background = useMotionTemplate`
    radial-gradient(
      800px circle at ${mouseX}px ${mouseY}px,
      rgba(234,93,54,0.08),
      transparent 80%
    )
  `;

  // Load documents on mount
  useEffect(() => {
    fetchDocuments()
      .then((res) => {
        if (res.documents) setDocuments(res.documents);
      })
      .finally(() => {
        setDocsLoaded(true);
      });
  }, []);

  // Show welcome message if just uploaded
  useEffect(() => {
    if (location.state?.justUploaded) {
      const uploadResult = location.state.uploadResult;
      setMessages([
        {
          id: ++messageIdCounter,
          role: 'ai',
          content: `${uploadResult?.message || 'Documents uploaded successfully.'}\n\nYou can now ask me any question about your documents.`,
          citations: [],
        },
      ]);
      // Clear the state so refresh doesn't re-trigger
      window.history.replaceState({}, '');
    }
  }, [location.state]);

  const handleSend = useCallback(async (query) => {
    // Add user message
    const userMsg = {
      id: ++messageIdCounter,
      role: 'user',
      content: query,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    // Send to backend
    const result = await sendChatMessage(query);

    // Add AI response
    const aiMsg = {
      id: ++messageIdCounter,
      role: 'ai',
      content: result.error
        ? `Sorry, something went wrong: ${result.error}`
        : result.answer,
      citations: result.context || [],
      processingTime: result.processing_time,
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsLoading(false);
  }, []);

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="h-screen bg-ivory relative overflow-hidden"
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

      <div className="relative z-10 h-full flex flex-col">
        <Navbar />
        <ChatLayout
          documents={documents}
          docsLoaded={docsLoaded}
          messages={messages}
          isLoading={isLoading}
          onSendMessage={handleSend}
        />
      </div>
    </motion.div>
  );
}
