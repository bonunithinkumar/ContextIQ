import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeUp } from '../animations/transitions';
import { uploadDocuments } from '../api/client';

const ACCEPTED_TYPES = [
  'application/pdf',
  'text/plain',
  'text/csv',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/json',
];

const ACCEPTED_EXTENSIONS = '.pdf,.txt,.csv,.docx,.xlsx,.json';

export default function UploadZone({ onUploadComplete }) {
  const [state, setState] = useState('idle'); // idle | hover | dragover | uploading | success | error
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const fileInputRef = useRef(null);

  const handleFiles = useCallback(async (files) => {
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);
    setUploadedFiles(fileArray.map((f) => f.name));
    setState('uploading');
    setProgress(0);
    setErrorMsg('');

    // Simulate progress while upload happens
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 85) {
          clearInterval(progressInterval);
          return 85;
        }
        return prev + Math.random() * 12;
      });
    }, 200);

    const result = await uploadDocuments(fileArray);

    clearInterval(progressInterval);

    if (result.error) {
      setState('error');
      setErrorMsg(result.error);
      setProgress(0);
    } else {
      setProgress(100);
      setState('success');
      // Brief pause to show success state, then transition
      setTimeout(() => {
        onUploadComplete?.(result);
      }, 1200);
    }
  }, [onUploadComplete]);

  const onDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setState('dragover');
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setState('idle');
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleFiles(e.dataTransfer.files);
  };

  const onFileSelect = (e) => {
    handleFiles(e.target.files);
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <motion.div
      variants={fadeUp}
      initial="initial"
      animate="animate"
      custom={3}
      className="px-6 pb-20 max-w-2xl mx-auto"
      style={{ perspective: 1000 }}
    >
      <motion.div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={state === 'idle' || state === 'hover' || state === 'error' ? openFilePicker : undefined}
        onMouseEnter={() => state === 'idle' && setState('hover')}
        onMouseLeave={() => state === 'hover' && setState('idle')}
        animate={
          state === 'hover' ? { rotateX: 2, rotateY: -2, y: -5 } :
          state === 'dragover' ? { rotateX: -2, rotateY: 2, scale: 1.02 } :
          { rotateX: 0, rotateY: 0, y: 0, scale: 1 }
        }
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`
          relative rounded-2xl transition-all duration-300 cursor-pointer
          ${state === 'uploading' || state === 'success' ? 'cursor-default' : ''}
        `}
      >
        {/* Progress ring background */}
        {state === 'uploading' && (
          <div
            className="upload-ring absolute inset-0 rounded-2xl p-[3px]"
            style={{ '--progress': `${progress}%` }}
          >
            <div className="w-full h-full rounded-[14px] bg-ivory" />
          </div>
        )}

        {/* Main container */}
        <div
          className={`
            relative rounded-2xl border-2 border-dashed px-8 py-16 text-center
            transition-all duration-300 overflow-hidden
            ${state === 'idle' ? 'border-charcoal/15 bg-warm-white hover:border-charcoal/25' : ''}
            ${state === 'hover' ? 'border-terracotta/40 bg-sand/5 shadow-[0_20px_40px_-15px_rgba(234,93,54,0.15)]' : ''}
            ${state === 'dragover' ? 'border-terracotta border-solid bg-sand/10 shadow-[0_30px_60px_-15px_rgba(234,93,54,0.2)]' : ''}
            ${state === 'uploading' ? 'border-transparent bg-warm-white' : ''}
            ${state === 'success' ? 'border-olive border-solid bg-olive/5' : ''}
            ${state === 'error' ? 'border-terracotta/50 bg-terracotta/5' : ''}
          `}
        >
          {/* Floating animated docs on hover */}
          <AnimatePresence>
            {(state === 'hover' || state === 'dragover') && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20, x: -40, rotate: -15 }}
                  animate={{ opacity: 1, y: -10, x: -40, rotate: -10 }}
                  exit={{ opacity: 0, y: 20, rotate: -15 }}
                  transition={{ duration: 0.4, type: 'spring' }}
                  className="absolute top-12 left-12 w-12 h-12 bg-white rounded-xl shadow-lg border border-charcoal/5 flex items-center justify-center text-terracotta"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30, x: 40, rotate: 15 }}
                  animate={{ opacity: 1, y: 0, x: 40, rotate: 12 }}
                  exit={{ opacity: 0, y: 30, rotate: 15 }}
                  transition={{ duration: 0.5, delay: 0.1, type: 'spring' }}
                  className="absolute bottom-12 right-12 w-12 h-12 bg-white rounded-xl shadow-lg border border-charcoal/5 flex items-center justify-center text-olive"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.2 15c.7-1.2 1-2.5.7-3.9-.6-2-2.4-3.5-4.4-3.5h-1.2c-.7-3-3.2-5.2-6.2-5.6-3-.3-5.9 1.3-7.3 4-1.2 2.5-1 6.5.5 8.8m8.7-1.6V21"/><path d="M16 16l-4-4-4 4"/></svg>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Idle / Hover / Dragover State */}
          {(state === 'idle' || state === 'hover' || state === 'dragover') && (
            <div className="relative z-10 flex flex-col items-center">
              <motion.div 
                animate={{ y: state === 'hover' || state === 'dragover' ? -5 : 0 }}
                className="w-16 h-16 rounded-2xl bg-sand/30 flex items-center justify-center mb-5 text-terracotta"
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M12 16V4M12 4L8 8M12 4L16 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4 17V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.div>
              <p className="text-charcoal font-semibold text-lg">
                {state === 'dragover' ? 'Release to upload' : 'Drop your documents here'}
              </p>
              <p className="mt-2 text-charcoal/60 text-sm font-medium">
                or <span className="text-terracotta hover:text-terracotta-dark underline underline-offset-4 decoration-2 decoration-terracotta/30 hover:decoration-terracotta transition-colors">browse files</span>
              </p>
              <p className="mt-4 text-charcoal/40 text-xs font-semibold tracking-wide">
                PDF, TXT, CSV, DOCX, XLSX, JSON
              </p>
            </div>
          )}

          {/* Uploading State */}
          {state === 'uploading' && (
            <div className="py-4 relative z-10">
              <div className="mx-auto w-14 h-14 rounded-full bg-sand/20 flex items-center justify-center mb-5">
                <span className="text-2xl font-semibold text-terracotta">
                  {Math.round(progress)}%
                </span>
              </div>
              <p className="text-charcoal font-medium text-base">Processing documents...</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {uploadedFiles.map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sand/15 text-xs text-charcoal/70"
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="opacity-50">
                      <path d="M7 1H3C2.44772 1 2 1.44772 2 2V10C2 10.5523 2.44772 11 3 11H9C9.55228 11 10 10.5523 10 10V4L7 1Z" stroke="currentColor" strokeWidth="1"/>
                    </svg>
                    {name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Success State */}
          {state === 'success' && (
            <div className="py-4 relative z-10">
              <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="mx-auto w-14 h-14 rounded-full bg-olive/20 flex items-center justify-center mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-olive-dark">
                  <path d="M5 13L9 17L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.div>
              <p className="text-charcoal font-medium text-base">Documents indexed successfully</p>
              <p className="mt-2 text-charcoal/50 text-sm">Opening your workspace...</p>
            </div>
          )}

          {/* Error State */}
          {state === 'error' && (
            <div className="py-4 relative z-10">
              <div className="mx-auto w-12 h-12 rounded-xl bg-terracotta/10 flex items-center justify-center mb-5">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-terracotta">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10 6V10.5M10 13.5V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <p className="text-charcoal font-medium text-base">Upload failed</p>
              <p className="mt-2 text-terracotta/80 text-sm">{errorMsg}</p>
              <p className="mt-3 text-charcoal/40 text-xs">Click to try again</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={ACCEPTED_EXTENSIONS}
        onChange={onFileSelect}
        className="hidden"
        id="file-upload-input"
      />
    </motion.div>
  );
}
