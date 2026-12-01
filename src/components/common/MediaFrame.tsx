import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  fallbackTitle,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F2EE] via-[#ECE8E1] to-[#E5DFD5] p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 bg-white/80 text-[#EA580C]">
          <ImageIcon className="h-5 w-5" />
        </div>
        <p className="mt-3 max-w-[20ch] text-xs font-medium text-[#57534E]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#ECE8E1] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
