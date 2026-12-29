import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Liberty Plumbing',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-[#E9EDF2] text-[#4B586A] p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <Wrench className="w-7 h-7 text-[#0F1F33]/50" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-sm font-medium text-[#111C2D]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
