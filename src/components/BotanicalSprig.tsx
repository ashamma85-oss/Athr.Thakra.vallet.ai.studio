import React from 'react';

interface BotanicalSprigProps {
  className?: string;
  variant?: 'left' | 'right' | 'corner' | 'small';
}

export const BotanicalSprig: React.FC<BotanicalSprigProps> = ({ 
  className = "w-28 h-48 text-[#8C6D46]", 
  variant = 'right' 
}) => {
  const isFlipped = variant === 'left';
  
  return (
    <div 
      className={`pointer-events-none select-none ${className} ${isFlipped ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <svg 
        viewBox="0 0 120 220" 
        fill="none" 
        className="w-full h-full drop-shadow-[0_2px_4px_rgba(60,35,20,0.06)]"
      >
        {/* Main stem with natural organic curve */}
        <path 
          d="M60,215 Q55,160 50,110 Q45,60 70,10" 
          stroke="#7A5E3E" 
          strokeWidth="1.8" 
          strokeLinecap="round" 
        />
        
        {/* Secondary branches */}
        <path d="M50,160 Q30,135 15,120" stroke="#8A6E4E" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M48,135 Q70,115 95,100" stroke="#8A6E4E" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M47,95 Q25,75 18,50" stroke="#8A6E4E" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M52,70 Q75,55 90,35" stroke="#8A6E4E" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M60,40 Q45,25 35,12" stroke="#8A6E4E" strokeWidth="1.1" strokeLinecap="round" />
        
        {/* Little twigs */}
        <path d="M25,128 Q20,110 10,105" stroke="#9A7E5E" strokeWidth="0.9" />
        <path d="M80,108 Q95,95 105,90" stroke="#9A7E5E" strokeWidth="0.9" />
        <path d="M22,65 Q12,58 5,60" stroke="#9A7E5E" strokeWidth="0.9" />
        <path d="M80,45 Q92,38 100,42" stroke="#9A7E5E" strokeWidth="0.9" />

        {/* Baby's breath dried flowers (creamy ivory with soft golden sepia calyx) */}
        {/* Flower cluster 1 - bottom left */}
        <g transform="translate(14, 118)">
          <circle cx="0" cy="0" r="4" fill="#FBF8EE" stroke="#A68C68" strokeWidth="0.7" />
          <circle cx="4" cy="-3" r="3.2" fill="#F4EDE0" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="-3" cy="-4" r="3" fill="#FFFDF8" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="1.2" fill="#8C7350" />
        </g>
        
        <g transform="translate(10, 103)">
          <circle cx="0" cy="0" r="3.5" fill="#FAF6EA" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="3" cy="-3" r="2.8" fill="#FFFDF8" stroke="#A68C68" strokeWidth="0.5" />
          <circle cx="0" cy="0" r="1" fill="#8C7350" />
        </g>

        {/* Flower cluster 2 - mid right */}
        <g transform="translate(95, 98)">
          <circle cx="0" cy="0" r="4.2" fill="#FAF5E8" stroke="#A68C68" strokeWidth="0.7" />
          <circle cx="-3" cy="-4" r="3.5" fill="#FFFDF8" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="4" cy="-2" r="3.2" fill="#F6EFE0" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="1.3" fill="#8C7350" />
        </g>
        
        <g transform="translate(105, 88)">
          <circle cx="0" cy="0" r="3.8" fill="#FFFDF8" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="1" fill="#8C7350" />
        </g>

        {/* Flower cluster 3 - mid left */}
        <g transform="translate(18, 48)">
          <circle cx="0" cy="0" r="4.5" fill="#FBF8EE" stroke="#A68C68" strokeWidth="0.7" />
          <circle cx="-4" cy="-2" r="3.5" fill="#FFFDF8" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="3" cy="-4" r="3.2" fill="#F5EFE0" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="1.2" fill="#8C7350" />
        </g>

        {/* Flower cluster 4 - top right */}
        <g transform="translate(90, 33)">
          <circle cx="0" cy="0" r="4.5" fill="#FAF5E8" stroke="#A68C68" strokeWidth="0.7" />
          <circle cx="4" cy="-3" r="3.5" fill="#FFFDF8" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="-3" cy="-4" r="3.2" fill="#F5EFE0" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="1.2" fill="#8C7350" />
        </g>
        
        <g transform="translate(100, 42)">
          <circle cx="0" cy="0" r="3.2" fill="#F8F3E5" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="1" fill="#8C7350" />
        </g>

        {/* Flower cluster 5 - crown top */}
        <g transform="translate(68, 8)">
          <circle cx="0" cy="0" r="4.5" fill="#FFFDF8" stroke="#A68C68" strokeWidth="0.7" />
          <circle cx="-4" cy="-3" r="3.6" fill="#FAF5E8" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="3" cy="-4" r="3.4" fill="#F6EFE0" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="1.2" fill="#8C7350" />
        </g>
        
        <g transform="translate(35, 10)">
          <circle cx="0" cy="0" r="3.8" fill="#FAF6EA" stroke="#A68C68" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="1" fill="#8C7350" />
        </g>
      </svg>
    </div>
  );
};
