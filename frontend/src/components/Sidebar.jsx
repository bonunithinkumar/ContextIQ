import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchDocuments } from '../api/client';

export default function Sidebar({ documents: propDocuments, isOpen, onClose }) {
  const [documents, setDocuments] = useState(propDocuments || []);

  useEffect(() => {
    if (propDocuments && propDocuments.length > 0) {
      setDocuments(propDocuments);
      return;
    }
    // Fetch from API if not provided via props
    fetchDocuments().then((res) => {
      if (res.documents) setDocuments(res.documents);
    });
  }, [propDocuments]);

  const getFileIcon = (name) => {
    const ext = name.split('.').pop()?.toLowerCase();
    const colors = {
      pdf: 'text-terracotta',
      txt: 'text-olive-dark',
      csv: 'text-olive',
      docx: 'text-blue-600',
      xlsx: 'text-green-600',
      json: 'text-charcoal-light',
    };
    return colors[ext] || 'text-charcoal/40';
  };

  // Placeholder history items
  const historyItems = [
    { id: 1, title: 'Current session', active: true },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-charcoal/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed lg:relative top-0 left-0 z-40 h-full w-[280px]
          bg-ivory-dark/50 border-r border-charcoal/6
          flex flex-col
          transition-transform duration-300 ease-out
          lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Sidebar header with close button on mobile */}
        <div className="flex items-center justify-between px-5 pt-20 pb-2 lg:pt-20">
          <h2 className="text-xs font-semibold text-charcoal/40 uppercase tracking-wider">Sources</h2>
          <button
            onClick={onClose}
            className="lg:hidden w-6 h-6 flex items-center justify-center rounded text-charcoal/40 hover:text-charcoal"
            aria-label="Close sidebar"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Documents List */}
        <div className="px-3 py-2 flex-1 overflow-y-auto">
          {documents.length === 0 ? (
            <div className="px-2 py-3 space-y-2">
              <p className="text-xs text-charcoal/40">No documents uploaded yet.</p>
              <Link
                to="/upload"
                onClick={onClose}
                className="inline-flex items-center gap-1 text-xs font-medium text-terracotta hover:text-terracotta-dark transition-colors"
              >
                <span>Go to Upload</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          ) : (
            <ul className="space-y-0.5">
              {documents.map((doc, i) => (
                <li key={i}>
                  <button
                    className="w-full text-left px-3 py-2 rounded-lg text-sm text-charcoal/70
                               hover:bg-sand/10 hover:text-charcoal transition-colors duration-150
                               flex items-center gap-2.5"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={`shrink-0 ${getFileIcon(doc)}`}>
                      <path d="M8 1H3.5C3.22386 1 3 1.22386 3 1.5V12.5C3 12.7761 3.22386 13 3.5 13H10.5C10.7761 13 11 12.7761 11 12.5V4L8 1Z" stroke="currentColor" strokeWidth="1"/>
                      <path d="M8 1V4H11" stroke="currentColor" strokeWidth="1"/>
                    </svg>
                    <span className="truncate">{doc}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Divider */}
        <div className="mx-5 border-t border-charcoal/6" />

        {/* History */}
        <div className="px-5 py-3">
          <h2 className="text-xs font-semibold text-charcoal/40 uppercase tracking-wider mb-2">History</h2>
          <ul className="space-y-0.5">
            {historyItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-150
                    flex items-center gap-2.5
                    ${item.active
                      ? 'bg-sand/10 text-charcoal border-l-2 border-terracotta'
                      : 'text-charcoal/50 hover:bg-sand/5 hover:text-charcoal/70'
                    }
                  `}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="opacity-40 shrink-0">
                    <path d="M6 1C3.24 1 1 3.24 1 6C1 8.76 3.24 11 6 11C8.76 11 11 8.76 11 6C11 3.24 8.76 1 6 1Z" stroke="currentColor" strokeWidth="1"/>
                    <path d="M6 3V6L8 7" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                  </svg>
                  <span className="truncate">{item.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom spacer */}
        <div className="h-4" />
      </aside>
    </>
  );
}
