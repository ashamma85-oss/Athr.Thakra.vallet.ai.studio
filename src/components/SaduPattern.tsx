import React from 'react';

interface SaduPatternProps {
  className?: string;
  variant?: 'divider' | 'strip' | 'thin';
}

export const SaduPattern: React.FC<SaduPatternProps> = ({ 
  className = "w-full h-4", 
  variant = 'divider' 
}) => {
  return (
    <div className={`overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg 
        viewBox="0 0 1200 32" 
        className="w-full h-full"
        preserveAspectRatio="repeat-x"
        fill="none"
      >
        <defs>
          <pattern id="saduPattern" width="60" height="32" patternUnits="userSpaceOnUse">
            {/* Base borders */}
            <line x1="0" y1="2" x2="60" y2="2" stroke="#8C482A" strokeWidth="2" />
            <line x1="0" y1="30" x2="60" y2="30" stroke="#8C482A" strokeWidth="2" />
            
            {/* Gold talli inner lines */}
            <line x1="0" y1="5" x2="60" y2="5" stroke="#C8A261" strokeWidth="1" />
            <line x1="0" y1="27" x2="60" y2="27" stroke="#C8A261" strokeWidth="1" />

            {/* Central Diamond Motif (Shajarah) */}
            <polygon points="30,6 44,16 30,26 16,16" fill="#8C482A" stroke="#3B2314" strokeWidth="1" />
            {/* Inner Gold Diamond */}
            <polygon points="30,10 38,16 30,22 22,16" fill="#C8A261" />
            {/* Center Core */}
            <polygon points="30,13 34,16 30,19 26,16" fill="#FAF5EC" />

            {/* Side Half Diamonds */}
            <polygon points="0,6 6,16 0,26" fill="#3B2314" />
            <polygon points="60,6 54,16 60,26" fill="#3B2314" />

            {/* Stepped teeth / Bedouin chevron weave markers */}
            <rect x="8" y="14" width="4" height="4" fill="#C8A261" />
            <rect x="48" y="14" width="4" height="4" fill="#C8A261" />
          </pattern>
        </defs>
        <rect width="1200" height="32" fill="url(#saduPattern)" />
      </svg>
    </div>
  );
};
