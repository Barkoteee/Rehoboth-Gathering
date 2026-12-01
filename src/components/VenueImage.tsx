import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface VenueImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function VenueImage({ src, alt, className = '', fallbackLabel }: VenueImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2DD4BF]/20 via-slate-100 to-teal-50 dark:from-[#0D9488]/25 dark:via-[#0C1616] dark:to-[#070E0E] text-slate-700 dark:text-slate-200 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200 dark:border-teal-900/50 flex items-center justify-center mb-3 shadow-sm">
          <Building2 className="w-6 h-6 text-[#0D9488] dark:text-[#2DD4BF]" />
        </div>
        <p className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100">
          {fallbackLabel || 'Rehoboth Gathering Place'}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          13647 N 32nd St, Phoenix, AZ
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
