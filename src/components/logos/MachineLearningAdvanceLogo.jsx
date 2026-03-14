import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MachineLearningAdvanceLogo = ({ size = 'w-16 h-16' }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`${size} relative cursor-pointer`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main Container with Deep Space Gradient */}
      <motion.div
        className="w-full h-full rounded-2xl overflow-hidden relative"
        style={{
          background: 'linear-gradient(135deg, #0F0F23 0%, #1A1A3A 50%, #2A2A4A 100%)'
        }}
        animate={{
          scale: isHovered ? 1.04 : 1
        }}
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 28
        }}
      >
        {/* Enhanced Background Particle System */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full opacity-30"
              style={{
                background: `hsl(${200 + i * 15}, 70%, 60%)`,
              }}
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

        {/* Neural Network Logo - Centered */}
        <div className="absolute inset-3 flex items-center justify-center">
          <svg 
            className="w-full h-full"
            viewBox="0 0 200 200"
          >
            {/* Neural Network Layers */}

            {/* Input Layer */}
            {[50, 80, 110, 140].map((y, i) => (
              <circle
                key={`input-${i}`}
                cx="40"
                cy={y}
                r="6"
                fill="rgba(175,238,238,0.9)"
                style={{ filter: "drop-shadow(0 0 10px rgba(175,238,238,0.8))" }}
              />
            ))}

            {/* Hidden Layer 1 */}
            {[60, 100, 140].map((y, i) => (
              <circle
                key={`hidden1-${i}`}
                cx="90"
                cy={y}
                r="7"
                fill="rgba(255,255,255,0.95)"
                style={{ filter: "drop-shadow(0 0 12px rgba(255,255,255,0.9))" }}
              />
            ))}

            {/* Hidden Layer 2 */}
            {[70, 120].map((y, i) => (
              <circle
                key={`hidden2-${i}`}
                cx="140"
                cy={y}
                r="7"
                fill="rgba(175,238,238,0.95)"
                style={{ filter: "drop-shadow(0 0 14px rgba(175,238,238,0.9))" }}
              />
            ))}

            {/* Output Node */}
            <circle
              cx="175"
              cy="100"
              r="9"
              fill="rgba(0,191,216,0.95)"
              style={{ filter: "drop-shadow(0 0 18px rgba(0,191,216,0.9))" }}
            />

            {/* Connections */}
            {[50,80,110,140].map((y1, i) =>
              [60,100,140].map((y2, j) => (
                <g key={`c1-${i}-${j}`}>
                  <line
                    x1="40"
                    y1={y1}
                    x2="90"
                    y2={y2}
                    stroke="rgba(175,238,238,0.4)"
                    strokeWidth="1.5"
                  />
                  {/* Animated Data Flow - Input to Hidden Layer 1 */}
                  <motion.circle
                    cx="40"
                    cy={y1}
                    r="2"
                    fill="rgba(175,238,238,0.9)"
                    style={{ filter: "drop-shadow(0 0 8px rgba(175,238,238,0.9))" }}
                    animate={{
                      cx: [40, 90],
                      cy: [y1, y2],
                      opacity: [0, 1, 1, 0]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: (i * 0.3) + (j * 0.1),
                      ease: "easeInOut"
                    }}
                  />
                </g>
              ))
            )}

            {[60,100,140].map((y1, i) =>
              [70,120].map((y2, j) => (
                <g key={`c2-${i}-${j}`}>
                  <line
                    x1="90"
                    y1={y1}
                    x2="140"
                    y2={y2}
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.5"
                  />
                  {/* Animated Data Flow - Hidden Layer 1 to Hidden Layer 2 */}
                  <motion.circle
                    cx="90"
                    cy={y1}
                    r="2"
                    fill="rgba(255,255,255,0.95)"
                    style={{ filter: "drop-shadow(0 0 10px rgba(255,255,255,1))" }}
                    animate={{
                      cx: [90, 140],
                      cy: [y1, y2],
                      opacity: [0, 1, 1, 0]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: (i * 0.3) + (j * 0.1) + 0.5,
                      ease: "easeInOut"
                    }}
                  />
                </g>
              ))
            )}

            {[70,120].map((y, i) => (
              <g key={`c3-${i}`}>
                <line
                  x1="140"
                  y1={y}
                  x2="175"
                  y2="100"
                  stroke="rgba(0,191,216,0.5)"
                  strokeWidth="1.8"
                />
                {/* Animated Data Flow - Hidden Layer 2 to Output */}
                <motion.circle
                  cx="140"
                  cy={y}
                  r="2.5"
                  fill="rgba(0,191,216,0.95)"
                  style={{ filter: "drop-shadow(0 0 12px rgba(0,191,216,1))" }}
                  animate={{
                    cx: [140, 175],
                    cy: [y, 100],
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: (i * 0.4) + 1,
                    ease: "easeInOut"
                  }}
                />
              </g>
            ))}

            {/* AI Core */}
            <circle
              cx="115"
              cy="100"
              r="14"
              fill="url(#processingGradient)"
              style={{
                filter:
                  "drop-shadow(0 0 25px rgba(255,255,255,1)) drop-shadow(0 0 35px rgba(175,238,238,0.8))"
              }}
            />

            {/* Label */}
            <text
              x="100"
              y="30"
              textAnchor="middle"
              fill="rgba(255,255,255,0.95)"
              fontSize="12"
              fontWeight="bold"
            >
              DEEP LEARNING
            </text>

            {/* Gradient Definitions */}
            <defs>
              <radialGradient id="processingGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 1)" />
                <stop offset="50%" stopColor="rgba(175, 238, 238, 0.9)" />
                <stop offset="100%" stopColor="rgba(0, 191, 216, 0.8)" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* Enhanced Border with Connection Visualization */}
        <motion.div 
          className="absolute inset-0 rounded-2xl border-2 pointer-events-none"
          animate={{
            borderColor: isHovered 
              ? 'rgba(255, 255, 255, 0.8)'
              : 'rgba(255, 255, 255, 0.3)',
            boxShadow: isHovered 
              ? '0 0 30px rgba(255, 255, 255, 0.5), inset 0 0 20px rgba(168, 85, 247, 0.3)'
              : '0 0 15px rgba(255, 255, 255, 0.2), inset 0 0 10px rgba(168, 85, 247, 0.15)'
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Corner connection indicators */}
          <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-blue-400" />
          <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-400" />
          <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-yellow-400" />
          <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-teal-400" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MachineLearningAdvanceLogo;