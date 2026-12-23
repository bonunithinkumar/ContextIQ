import { useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import LoadingState from './LoadingState';
import EmptyState from './EmptyState';

export default function ChatMessages({ messages, isLoading, hasDocuments, docsLoaded }) {
  const bottomRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return <EmptyState hasDocuments={hasDocuments} docsLoaded={docsLoaded} />;
  }

  return (
    <div className="flex-1 overflow-y-auto py-6">
      <div className="mx-auto max-w-3xl">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isLoading && <LoadingState />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
