import React from 'react';

interface WashiTapeProps {
  className?: string;
  rotation?: number; // degrees
  width?: string;
  height?: string;
  opacity?: number;
}

export const WashiTape: React.FC<WashiTapeProps> = ({
  className = "",
  rotation = 0,
  width = "w-24",
  height = "h-7",
  opacity = 0.8
}) => {
  return (
    <div
      style={{
        transform: `rotate(${rotation}deg)`,
        opacity,
      }}
      className={`absolute pointer-events-none select-none z-20 ${width} ${height} ${className}`}
      aria-hidden="true"
    >
      <div 
        className="w-full h-full rounded-[1px] relative shadow-[0_2px_4px_rgba(60,35,20,0.12)]"
        style={{
          background: "linear-gradient(135deg, rgba(238, 222, 185, 0.85) 0%, rgba(228, 208, 168, 0.75) 50%, rgba(240, 226, 192, 0.85) 100%)",
          borderLeft: "2px dashed rgba(190, 165, 125, 0.4)",
          borderRight: "2px dashed rgba(190, 165, 125, 0.4)",
          backdropFilter: "blur(1px)",
        }}
      >
        {/* Subtle tape fibers */}
        <div className="absolute inset-0 opacity-15 bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,#7A5E3E_2px,#7A5E3E_3px)]" />
      </div>
    </div>
  );
};
