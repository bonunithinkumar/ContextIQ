import { useState } from 'react';
import Sidebar from './Sidebar';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';

export default function ChatLayout({ documents, docsLoaded, messages, isLoading, onSendMessage }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const hasDocuments = documents.length > 0;

  return (
    <div className="flex h-[calc(100vh-64px)] mt-16">
      {/* Sidebar */}
      <Sidebar
        documents={documents}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Mobile sidebar toggle */}
        <div className="lg:hidden px-4 py-2 border-b border-charcoal/6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex items-center gap-2 text-sm text-charcoal/60 hover:text-charcoal transition-colors"
            aria-label="Open sidebar"
            id="sidebar-toggle"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3 5H15M3 9H15M3 13H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>Sources</span>
          </button>
        </div>

        {/* Messages */}
        <ChatMessages
          messages={messages}
          isLoading={isLoading}
          hasDocuments={hasDocuments}
          docsLoaded={docsLoaded}
        />

        {/* Input */}
        <ChatInput
          onSend={onSendMessage}
          isLoading={isLoading}
          hasDocuments={hasDocuments}
          docsLoaded={docsLoaded}
        />
      </main>
    </div>
  );
}
