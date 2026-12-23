export default function LoadingState() {
  return (
    <div className="flex items-start gap-3 px-6 py-4 max-w-3xl">
      {/* AI Avatar */}
      <div className="shrink-0 w-8 h-8 rounded-lg bg-sand/30 flex items-center justify-center mt-0.5">
        <span className="font-display text-sm text-terracotta">C</span>
      </div>

      {/* Thinking indicator */}
      <div className="bg-sand/10 border border-sand/20 rounded-2xl rounded-tl-sm px-5 py-4">
        <div className="flex items-center gap-1.5">
          <div className="thinking-dot w-2 h-2 rounded-full bg-terracotta/60" />
          <div className="thinking-dot w-2 h-2 rounded-full bg-terracotta/60" />
          <div className="thinking-dot w-2 h-2 rounded-full bg-terracotta/60" />
        </div>
      </div>
    </div>
  );
}
