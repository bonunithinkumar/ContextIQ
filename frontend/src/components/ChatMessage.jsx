import { motion } from 'framer-motion';
import { messageEntrance } from '../animations/transitions';

export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      variants={messageEntrance}
      initial="initial"
      animate="animate"
      className={`flex items-start gap-3 px-6 py-4 max-w-3xl ${
        isUser ? 'ml-auto flex-row-reverse' : ''
      }`}
    >
      {/* Avatar */}
      <div
        className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5 ${
          isUser
            ? 'bg-olive/20'
            : 'bg-sand/30'
        }`}
      >
        {isUser ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-olive-dark">
            <circle cx="7" cy="4.5" r="2.5" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M2 12.5C2 10.29 3.79 8.5 6 8.5H8C10.21 8.5 12 10.29 12 12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        ) : (
          <span className="font-display text-sm text-terracotta">C</span>
        )}
      </div>

      {/* Message Body */}
      <div className={`flex flex-col gap-2 max-w-[85%] sm:max-w-[75%]`}>
        <div
          className={`px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-olive/10 border border-olive/15 rounded-2xl rounded-tr-sm text-charcoal'
              : 'bg-sand/10 border border-sand/15 rounded-2xl rounded-tl-sm text-charcoal'
          }`}
        >
          {message.content}
        </div>

        {/* Citations (AI messages only) */}
        {!isUser && message.citations && message.citations.length > 0 && (
          <div className="flex flex-wrap gap-1.5 px-1">
            {message.citations.map((citation, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-ivory-dark/60 text-[11px] text-charcoal/50"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="opacity-50">
                  <path d="M6 1H2.5C2.22386 1 2 1.22386 2 1.5V8.5C2 8.77614 2.22386 9 2.5 9H7.5C7.77614 9 8 8.77614 8 8.5V3L6 1Z" stroke="currentColor" strokeWidth="0.8"/>
                </svg>
                {typeof citation === 'string' ? citation : citation.text || JSON.stringify(citation)}
              </span>
            ))}
          </div>
        )}

        {/* Processing time (AI messages only) */}
        {!isUser && message.processingTime && (
          <span className="px-1 text-[10px] text-charcoal/30">
            {message.processingTime}s
          </span>
        )}
      </div>
    </motion.div>
  );
}
