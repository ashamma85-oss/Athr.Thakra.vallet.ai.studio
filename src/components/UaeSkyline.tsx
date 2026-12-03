import React from 'react';

interface UaeSkylineProps {
  className?: string;
  opacity?: number;
}

export const UaeSkyline: React.FC<UaeSkylineProps> = ({ 
  className = "w-full h-24 text-[#8C6D46]", 
  opacity = 0.45 
}) => {
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <svg 
        viewBox="0 0 1200 160" 
        fill="currentColor" 
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMax meet"
        style={{ opacity }}
        aria-hidden="true"
      >
        {/* Palm tree cluster left */}
        <g transform="translate(10, 30)">
          {/* Palm trunk */}
          <path d="M45,130 Q48,70 52,25 Q54,70 57,130 Z" />
          {/* Palm fronds */}
          <path d="M52,25 Q20,10 5,30 Q25,20 52,25 Z" />
          <path d="M52,25 Q15,35 10,55 Q30,40 52,25 Z" />
          <path d="M52,25 Q40,-5 30,-20 Q45,-5 52,25 Z" />
          <path d="M52,25 Q65,-10 80,-25 Q70,0 52,25 Z" />
          <path d="M52,25 Q85,10 95,30 Q75,20 52,25 Z" />
          <path d="M52,25 Q90,35 100,60 Q75,45 52,25 Z" />
        </g>
        
        {/* Second smaller palm */}
        <g transform="translate(60, 50) scale(0.75)">
          <path d="M45,130 Q42,75 40,30 Q46,75 52,130 Z" />
          <path d="M40,30 Q10,15 0,35 Q20,25 40,30 Z" />
          <path d="M40,30 Q5,45 2,65 Q25,50 40,30 Z" />
          <path d="M40,30 Q30,0 20,-15 Q35,5 40,30 Z" />
          <path d="M40,30 Q55,-5 70,-15 Q60,10 40,30 Z" />
          <path d="M40,30 Q75,20 85,40 Q65,30 40,30 Z" />
        </g>

        {/* Low heritage city silhouettes / Al Ain walls & villas */}
        <path d="M120,160 L120,125 L145,125 L145,115 L165,115 L165,130 L195,130 L195,120 L215,120 L215,135 L240,135 L240,160 Z" />
        <path d="M220,160 L220,105 L235,105 L235,160 Z" />
        <path d="M245,160 L245,120 L275,120 L275,110 L290,110 L290,160 Z" />

        {/* Traditional wind tower (Barjeel) */}
        <g transform="translate(300, 90)">
          <rect x="0" y="0" width="22" height="70" />
          <polygon points="-3,0 25,0 22,-6 0,-6" />
          <line x1="11" y1="5" x2="11" y2="45" stroke="#F6EFE3" strokeWidth="2" />
        </g>

        {/* Dubai / Abu Dhabi modern skyline cluster */}
        {/* Medium high-rises */}
        <rect x="335" y="85" width="28" height="75" />
        <polygon points="335,85 363,85 349,68" />
        
        <rect x="370" y="70" width="32" height="90" />
        <rect x="410" y="55" width="24" height="105" />
        <polygon points="410,55 434,55 422,38" />

        {/* Iconic Burj Khalifa Centerpiece */}
        <g transform="translate(450, 0)">
          {/* Main spire needle */}
          <line x1="25" y1="0" x2="25" y2="40" stroke="currentColor" strokeWidth="2.5" />
          {/* Tier 1 top */}
          <polygon points="23,40 27,40 28,65 22,65" />
          {/* Tier 2 */}
          <polygon points="21,65 29,65 31,90 19,90" />
          {/* Tier 3 stepped sections */}
          <polygon points="17,90 33,90 35,115 15,115" />
          {/* Tier 4 stepped */}
          <polygon points="13,115 37,115 40,135 10,135" />
          {/* Base */}
          <polygon points="8,135 42,135 46,160 4,160" />
        </g>

        {/* High-rise tower adjacent */}
        <rect x="515" y="65" width="26" height="95" />
        <polygon points="515,65 541,65 528,48" />

        {/* Emirates Towers style diagonal-roofed towers */}
        <g transform="translate(555, 45)">
          <polygon points="0,35 22,0 22,115 0,115" />
        </g>
        <g transform="translate(585, 60)">
          <polygon points="0,30 20,0 20,100 0,100" />
        </g>

        {/* Mosque Dome and Minaret Silhouette */}
        <g transform="translate(625, 100)">
          {/* Dome */}
          <path d="M10,60 C10,35 40,35 40,60 Z" />
          <polygon points="24,35 26,35 25,26" />
          {/* Left minaret */}
          <rect x="0" y="15" width="7" height="45" />
          <polygon points="-1,15 8,15 3.5,2" />
          {/* Right minaret */}
          <rect x="43" y="15" width="7" height="45" />
          <polygon points="42,15 51,15 46.5,2" />
        </g>

        {/* Downtown Dubai skyline extension */}
        <rect x="685" y="80" width="22" height="80" />
        <rect x="715" y="60" width="30" height="100" />
        <polygon points="715,60 745,60 730,42" />
        <rect x="755" y="90" width="25" height="70" />
        <rect x="790" y="75" width="32" height="85" />
        <polygon points="790,75 822,75 806,58" />

        {/* Palm tree cluster right */}
        <g transform="translate(850, 40) scale(0.9)">
          <path d="M45,130 Q47,70 50,25 Q53,70 56,130 Z" />
          <path d="M50,25 Q20,10 5,30 Q25,20 50,25 Z" />
          <path d="M50,25 Q15,35 10,55 Q30,40 50,25 Z" />
          <path d="M50,25 Q40,-5 30,-20 Q45,-5 50,25 Z" />
          <path d="M50,25 Q65,-10 80,-25 Q70,0 50,25 Z" />
          <path d="M50,25 Q85,10 95,30 Q75,20 50,25 Z" />
        </g>

        <g transform="translate(910, 20) scale(1.1)">
          <path d="M45,130 Q43,65 40,20 Q47,65 53,130 Z" />
          <path d="M40,20 Q10,5 0,25 Q20,15 40,20 Z" />
          <path d="M40,20 Q5,35 2,55 Q25,40 40,20 Z" />
          <path d="M40,20 Q30,-10 20,-25 Q35,-5 40,20 Z" />
          <path d="M40,20 Q55,-15 70,-25 Q60,0 40,20 Z" />
          <path d="M40,20 Q75,10 85,30 Q65,20 40,20 Z" />
          <path d="M40,20 Q80,25 90,50 Q65,35 40,20 Z" />
        </g>

        {/* Dunes & ground baseline */}
        <path d="M0,158 Q300,150 600,154 Q900,148 1200,158 L1200,160 L0,160 Z" />
      </svg>
    </div>
  );
};
