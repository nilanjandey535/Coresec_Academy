import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MobileAppDevelopmentLogo = ({ size = 'w-16 h-16' }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`${size} relative cursor-pointer`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* SAME Background Container */}
      <motion.div
        className="w-full h-full rounded-2xl overflow-hidden relative"
        style={{
          background: 'linear-gradient(135deg, #0F0F23 0%, #1A1A3A 50%, #2A2A4A 100%)'
        }}
        animate={{ scale: isHovered ? 1.04 : 1 }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
      >

        {/* SAME Particle Background */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full opacity-30"
              style={{ background: `hsl(${200 + i * 15}, 70%, 60%)` }}
              animate={{
                x: [0, Math.cos(i * 30 * Math.PI/180) * 30, 0],
                y: [0, Math.sin(i * 30 * Math.PI/180) * 30, 0],
                opacity: [0.2, 0.6, 0.2],
                scale: [1, 1.5, 1]
              }}
              transition={{
                duration: 4 + (i * 0.2),
                repeat: Infinity,
                delay: i * 0.3
              }}
            />
          ))}
        </div>

        {/* MOBILE APP DEVELOPMENT ICON */}
        <div className="absolute inset-3 flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-full h-full">

            {/* Phone Frame */}
            <rect
              x="65"
              y="30"
              width="70"
              height="140"
              rx="15"
              fill="rgba(255,255,255,0.08)"
              stroke="rgba(175,238,238,0.9)"
              strokeWidth="3"
              style={{
                filter: "drop-shadow(0 0 15px rgba(175,238,238,0.7))"
              }}
            />

            {/* Screen UI Blocks */}
            <rect x="78" y="55" width="44" height="18" rx="4" fill="rgba(175,238,238,0.8)" />
            <rect x="78" y="80" width="30" height="12" rx="3" fill="rgba(255,255,255,0.9)" />
            <rect x="78" y="98" width="40" height="12" rx="3" fill="rgba(255,255,255,0.7)" />
            <rect x="78" y="118" width="26" height="12" rx="3" fill="rgba(0,191,216,0.8)" />

            {/* Code Symbols */}
            <text
              x="100"
              y="150"
              textAnchor="middle"
              fontSize="18"
              fill="rgba(175,238,238,0.95)"
              fontWeight="bold"
            >
              {"</>"}
            </text>

            {/* Animated Data Flow */}
            <motion.circle
              cx="60"
              cy="40"
              r="3"
              fill="rgba(0,191,216,0.95)"
              animate={{
                cx: [60, 140],
                cy: [40, 40],
                opacity: [0, 1, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity
              }}
            />

            <motion.circle
              cx="140"
              cy="40"
              r="3"
              fill="rgba(175,238,238,0.95)"
              animate={{
                cx: [140, 60],
                cy: [170, 170],
                opacity: [0, 1, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.6
              }}
            />

            {/* Label */}
            <text
              x="100"
              y="20"
              textAnchor="middle"
              fill="rgba(255,255,255,0.95)"
              fontSize="11"
              fontWeight="bold"
            >
              MOBILE DEV
            </text>

          </svg>
        </div>

        {/* SAME Border */}
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 pointer-events-none"
          animate={{
            borderColor: isHovered
              ? 'rgba(255,255,255,0.8)'
              : 'rgba(255,255,255,0.3)',
            boxShadow: isHovered
              ? '0 0 30px rgba(255,255,255,0.5), inset 0 0 20px rgba(168,85,247,0.3)'
              : '0 0 15px rgba(255,255,255,0.2), inset 0 0 10px rgba(168,85,247,0.15)'
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-blue-400" />
          <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-400" />
          <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-yellow-400" />
          <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-teal-400" />
        </motion.div>

      </motion.div>
    </div>
  );
};

export default MobileAppDevelopmentLogo;