'use client';

export default function SourceBadge({ source }: { source: string }) {
  const getBadgeColor = (name: string) => {
    switch (name.toLowerCase()) {
      case 'openai': return 'bg-[#00D4FF] text-black';
      case 'google ai': return 'bg-blue-500 text-white';
      case 'anthropic': return 'bg-[#7B61FF] text-white';
      case 'arxiv': return 'bg-[#00E676] text-black';
      case 'techcrunch': return 'bg-orange-500 text-white';
      case 'reddit ml': return 'bg-[#FF4D4D] text-white';
      case 'huggingface': return 'bg-yellow-400 text-black';
      case 'wired': return 'bg-white text-black';
      default: return 'bg-[var(--bg-elevated)] text-[var(--accent-primary)] border border-[var(--accent-primary)]';
    }
  };

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold tracking-tight inline-flex items-center justify-center uppercase ${getBadgeColor(source)}`}>
      {source}
    </span>
  );
}
