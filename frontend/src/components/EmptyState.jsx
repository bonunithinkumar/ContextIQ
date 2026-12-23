import { Link } from 'react-router-dom';

export default function EmptyState({ hasDocuments, docsLoaded }) {
  if (!docsLoaded) {
    return <div className="flex-1" />;
  }

  if (!hasDocuments) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-terracotta/10 flex items-center justify-center mb-6">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            className="text-terracotta"
            aria-hidden="true"
          >
            <path
              d="M12 16V4M12 4L7 9M12 4L17 9"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4 17V18C4 19.6569 5.34315 21 7 21H17C18.6569 21 20 19.6569 20 18V17"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <h2 className="font-display text-2xl text-charcoal mb-2">
          No documents uploaded yet
        </h2>
        <p className="text-charcoal/55 text-sm max-w-md leading-relaxed">
          Upload your PDFs, text files, or spreadsheets first, then come back here to ask questions and get cited answers.
        </p>

        <Link
          to="/upload"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-terracotta text-white text-sm font-medium hover:bg-terracotta-dark transition-colors duration-200 shadow-sm"
        >
          <span>Upload Documents</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8H13M13 8L9 4M13 8L9 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
      {/* Icon */}
      <div className="w-16 h-16 rounded-2xl bg-sand/15 flex items-center justify-center mb-6">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-terracotta/50" aria-hidden="true">
          <path
            d="M14 3C7.925 3 3 7.925 3 14C3 16.05 3.6 17.95 4.625 19.55L3.25 24.75L8.45 23.375C10.05 24.4 11.95 25 14 25C20.075 25 25 20.075 25 14C25 7.925 20.075 3 14 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10 13H18M10 17H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>

      <h2 className="font-display text-2xl text-charcoal mb-2">
        Start a conversation
      </h2>
      <p className="text-charcoal/50 text-sm max-w-sm leading-relaxed">
        Ask any question about your uploaded documents.
        Context IQ will find relevant passages and generate a precise answer.
      </p>

      {/* Example queries */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {[
          'What is the main topic?',
          'Summarize key findings',
          'List the conclusions',
        ].map((q) => (
          <span
            key={q}
            className="px-3 py-1.5 rounded-full border border-charcoal/10 text-xs text-charcoal/50 bg-warm-white"
          >
            {q}
          </span>
        ))}
      </div>
    </div>
  );
}
