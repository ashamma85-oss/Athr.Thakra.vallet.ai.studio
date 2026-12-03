import React from 'react';

interface TornPaperEdgeProps {
  className?: string;
  fillColor?: string;
  shadowColor?: string;
  inverted?: boolean;
}

export const TornPaperEdge: React.FC<TornPaperEdgeProps> = ({
  className = "w-full h-10",
  fillColor = "#F6EFE3",
  inverted = false,
}) => {
  return (
    <div 
      className={`w-full overflow-hidden pointer-events-none select-none ${className} ${inverted ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 60"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-full drop-shadow-[0_4px_6px_rgba(60,35,20,0.08)]"
      >
        <path
          d="M0,0 
             L0,28 
             Q40,34 85,25 
             Q130,16 175,29 
             Q220,42 270,31 
             Q315,20 360,26 
             Q410,33 460,22 
             Q510,12 555,27 
             Q600,43 650,30 
             Q700,18 745,29 
             Q790,40 840,27 
             Q890,14 935,26 
             Q980,38 1030,28 
             Q1080,18 1125,32 
             Q1170,45 1220,29 
             Q1270,14 1315,28 
             Q1360,42 1400,24 
             L1440,30 
             L1440,0 Z"
          fill={fillColor}
        />
        {/* Subtle deckle edge fibrous highlight */}
        <path
          d="M0,28 
             Q40,34 85,25 
             Q130,16 175,29 
             Q220,42 270,31 
             Q315,20 360,26 
             Q410,33 460,22 
             Q510,12 555,27 
             Q600,43 650,30 
             Q700,18 745,29 
             Q790,40 840,27 
             Q890,14 935,26 
             Q980,38 1030,28 
             Q1080,18 1125,32 
             Q1170,45 1220,29 
             Q1270,14 1315,28 
             Q1360,42 1400,24 
             L1440,30"
          stroke="rgba(215, 195, 160, 0.45)"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    </div>
  );
};
