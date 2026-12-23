import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function ChatInput({ onSend, isLoading, hasDocuments = true, docsLoaded = true }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 160) + 'px';
    }
  }, [value]);

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const canSend = value.trim().length > 0 && !isLoading;

  return (
    <div className="border-t border-charcoal/6 bg-ivory/80 backdrop-blur-sm px-4 py-3">
      <div className="mx-auto max-w-3xl">
        <div
          className={`
            flex items-end gap-2 rounded-xl border bg-warm-white px-4 py-2.5
            transition-all duration-200
            ${textareaRef.current === document.activeElement
              ? 'border-terracotta/30 shadow-[0_0_0_3px_rgba(199,95,113,0.06)]'
              : 'border-charcoal/10'
            }
          `}
        >
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => {}} // re-render for focus styles
            onBlur={() => {}}
            placeholder={
              docsLoaded && !hasDocuments
                ? 'Upload documents first to ask a question...'
                : 'Ask about your documents...'
            }
            rows={1}
            disabled={isLoading}
            className="flex-1 resize-none bg-transparent text-sm text-charcoal placeholder:text-charcoal/30
                       outline-none leading-relaxed max-h-40 disabled:opacity-50"
            id="chat-input"
          />

          {/* Send Button */}
          <motion.button
            whileTap={canSend ? { scale: 0.92 } : {}}
            onClick={handleSubmit}
            disabled={!canSend}
            className={`
              shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
              transition-all duration-200
              ${canSend
                ? 'bg-terracotta text-white hover:bg-terracotta-dark cursor-pointer'
                : 'bg-charcoal/5 text-charcoal/20 cursor-not-allowed'
              }
            `}
            aria-label="Send message"
            id="send-button"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8H13M13 8L9 4M13 8L9 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>
        </div>

        <p className="mt-2 text-center text-[10px] text-charcoal/25">
          Shift + Enter for new line
        </p>
      </div>
    </div>
  );
}
