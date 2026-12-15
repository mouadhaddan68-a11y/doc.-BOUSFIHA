import { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  eager = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EDE6DC] via-[#F7F3EE] to-[#DDE7E0]/60 text-[#14202b]/70 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Stethoscope className="w-8 h-8 text-[#B8956A] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium max-w-[22ch] leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
