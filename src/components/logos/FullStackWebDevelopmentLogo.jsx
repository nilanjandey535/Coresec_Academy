import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FullStackWebDevelopmentLogo = ({ size = 'w-16 h-16' }) => {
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

        {/* Fully Connected Architecture Design */}
        <div className="absolute inset-3 flex items-center justify-center">
          {/* Enhanced Central API Hub with Strong Connections */}
          <motion.div
            className="w-14 h-14 rounded-full flex items-center justify-center relative"
            style={{
              background: 'rgba(147, 51, 234, 0.4)',
              border: '3px solid rgba(168, 85, 247, 0.8)',
              boxShadow: '0 0 25px rgba(168, 85, 247, 0.6)'
            }}
            animate={{
              boxShadow: isHovered 
                ? '0 0 40px rgba(168, 85, 247, 0.9), inset 0 0 25px rgba(236, 72, 153, 0.5)'
                : '0 0 25px rgba(168, 85, 247, 0.6), inset 0 0 15px rgba(236, 72, 153, 0.3)'
            }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-sm text-purple-100 font-bold">API</span>
            
            {/* Enhanced Rotating Connection Rings */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-purple-400/40"
              animate={{
                rotate: isHovered ? 360 : 0,
                scale: isHovered ? 1.1 : 1
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <motion.div
              className="absolute inset-2 rounded-full border-2 border-purple-300/30"
              animate={{
                rotate: isHovered ? -360 : 0,
                scale: isHovered ? 1.05 : 1
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            {/* Central Glow Pulse */}
            <motion.div
              className="absolute inset-0 rounded-full bg-purple-500/20"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 2,
                repeat: Infinity
              }}
            />
          </motion.div>

          {/* Fully Connected Layers with Enhanced Visuals */}
          
          {/* FRONTEND CLIENT Layer - Top */}
          <motion.div
            className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(30, 64, 175, 0.4), rgba(59, 130, 246, 0.6))',
              border: '2px solid rgba(59, 130, 246, 0.7)'
            }}
            animate={{
              y: isHovered ? -3 : 0,
              boxShadow: isHovered 
                ? '0 0 25px rgba(59, 130, 246, 0.8)'
                : '0 0 15px rgba(59, 130, 246, 0.5)'
            }}
          >
            <div className="flex items-center gap-2">
              <motion.div 
                className="w-2 h-2 rounded-full bg-cyan-400"
                animate={{
                  scale: isHovered ? [1, 1.3, 1] : 1
                }}
                transition={{ duration: 1, repeat: isHovered ? Infinity : 0 }}
              />
              <span className="text-xs text-blue-200 font-mono font-bold">{'</>'}</span>
              <motion.div 
                className="w-2 h-2 rounded-full bg-blue-400"
                animate={{
                  scale: isHovered ? [1, 1.3, 1] : 1
                }}
                transition={{ duration: 1, repeat: isHovered ? Infinity : 0, delay: 0.3 }}
              />
            </div>
          </motion.div>

          {/* BACKEND SERVER Layer - Bottom */}
          <motion.div
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(153, 27, 27, 0.4), rgba(239, 68, 68, 0.6))',
              border: '2px solid rgba(239, 68, 68, 0.7)'
            }}
            animate={{
              y: isHovered ? 3 : 0,
              boxShadow: isHovered 
                ? '0 0 25px rgba(239, 68, 68, 0.8)'
                : '0 0 15px rgba(239, 68, 68, 0.5)'
            }}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs text-orange-200 font-bold">[DB]</span>
              <motion.div 
                className="w-3 h-3 rounded bg-red-400"
                animate={{
                  rotate: isHovered ? 360 : 0
                }}
                transition={{ 
                  duration: isHovered ? 4 : 0.3,
                  repeat: isHovered ? Infinity : 0 
                }}
              />
            </div>
          </motion.div>

          {/* DATABASE Layer - Left */}
          <motion.div
            className="absolute left-0 top-1/2 transform -translate-y-1/2 w-12 h-20 rounded-xl flex flex-col items-center justify-center gap-2"
            style={{
              background: 'linear-gradient(135deg, rgba(133, 77, 14, 0.4), rgba(245, 158, 11, 0.6))',
              border: '2px solid rgba(245, 158, 11, 0.7)'
            }}
            animate={{
              x: isHovered ? -3 : 0,
              boxShadow: isHovered 
                ? '0 0 25px rgba(245, 158, 11, 0.8)'
                : '0 0 15px rgba(245, 158, 11, 0.5)'
            }}
          >
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="w-6 h-1.5 rounded-full"
                style={{ background: 'rgba(251, 191, 36, 0.8)' }}
                animate={{
                  width: isHovered ? '1.75rem' : '1.5rem',
                  opacity: isHovered ? 0.9 : 0.7,
                  boxShadow: isHovered 
                    ? '0 0 8px rgba(251, 191, 36, 0.6)' 
                    : '0 0 4px rgba(251, 191, 36, 0.3)'
                }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              />
            ))}
            <span className="text-[10px] text-yellow-200 font-bold">DATA</span>
          </motion.div>

          {/* CLOUD SERVICES Layer - Right */}
          <motion.div
            className="absolute right-0 top-1/2 transform -translate-y-1/2 w-12 h-20 rounded-xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.4), rgba(20, 184, 166, 0.6))',
              border: '2px solid rgba(20, 184, 166, 0.7)'
            }}
            animate={{
              x: isHovered ? 3 : 0,
              boxShadow: isHovered 
                ? '0 0 25px rgba(20, 184, 166, 0.8)'
                : '0 0 15px rgba(20, 184, 166, 0.5)'
            }}
          >
            <div className="text-center">
              <div className="text-lg text-teal-200">☁️</div>
              <span className="text-[10px] text-teal-200 font-bold">CLOUD</span>
            </div>
          </motion.div>
        </div>

        {/* Enhanced Connection Network with Animated Data Flow */}
        <div className="absolute inset-3">
          {/* Primary Connection Lines - Thicker and More Visible */}
          <div className="absolute top-12 left-1/2 transform -translate-x-1/2">
            {/* Frontend to API Connection */}
            <motion.div
              className="w-1 h-8 rounded-full"
              style={{ 
                background: 'linear-gradient(to bottom, rgba(59, 130, 246, 0.8), rgba(168, 85, 247, 0.9))'
              }}
              animate={{
                boxShadow: isHovered 
                  ? '0 0 15px rgba(59, 130, 246, 0.6)' 
                  : '0 0 8px rgba(59, 130, 246, 0.3)'
              }}
            >
              {/* Animated Data Packets */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-white"
                  animate={{
                    y: [0, 32, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.4
                  }}
                />
              ))}
            </motion.div>
          </div>

          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
            {/* API to Backend Connection */}
            <motion.div
              className="w-1 h-8 rounded-full"
              style={{ 
                background: 'linear-gradient(to top, rgba(239, 68, 68, 0.8), rgba(168, 85, 247, 0.9))'
              }}
              animate={{
                boxShadow: isHovered 
                  ? '0 0 15px rgba(239, 68, 68, 0.6)' 
                  : '0 0 8px rgba(239, 68, 68, 0.3)'
              }}
            >
              {/* Animated Data Packets */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-white"
                  animate={{
                    y: [32, 0, 32],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.4
                  }}
                />
              ))}
            </motion.div>
          </div>

          <div className="absolute left-12 top-1/2 transform -translate-y-1/2">
            {/* Database to API Connection */}
            <motion.div
              className="h-1 w-8 rounded-full"
              style={{ 
                background: 'linear-gradient(to right, rgba(245, 158, 11, 0.8), rgba(168, 85, 247, 0.9))'
              }}
              animate={{
                boxShadow: isHovered 
                  ? '0 0 15px rgba(245, 158, 11, 0.6)' 
                  : '0 0 8px rgba(245, 158, 11, 0.3)'
              }}
            >
              {/* Animated Data Packets */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-white"
                  animate={{
                    x: [0, 32, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    delay: i * 0.47
                  }}
                />
              ))}
            </motion.div>
          </div>

          <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
            {/* Cloud to API Connection */}
            <motion.div
              className="h-1 w-8 rounded-full"
              style={{ 
                background: 'linear-gradient(to left, rgba(20, 184, 166, 0.8), rgba(168, 85, 247, 0.9))'
              }}
              animate={{
                boxShadow: isHovered 
                  ? '0 0 15px rgba(20, 184, 166, 0.6)' 
                  : '0 0 8px rgba(20, 184, 166, 0.3)'
              }}
            >
              {/* Animated Data Packets */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-white"
                  animate={{
                    x: [32, 0, 32],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    delay: i * 0.47
                  }}
                />
              ))}
            </motion.div>
          </div>

          {/* Secondary Diagonal Connections */}
          <motion.div
            className="absolute top-10 left-10 w-16 h-16"
            animate={{
              opacity: isHovered ? 1 : 0.6
            }}
          >
            <svg className="w-full h-full" viewBox="0 0 64 64">
              <motion.line
                x1="0" y1="0" x2="64" y2="64"
                stroke="rgba(168, 85, 247, 0.4)"
                strokeWidth="1"
                animate={{
                  stroke: isHovered 
                    ? 'rgba(168, 85, 247, 0.8)' 
                    : 'rgba(168, 85, 247, 0.4)'
                }}
              />
              {/* Diagonal data flow particles */}
              {[...Array(2)].map((_, i) => (
                <motion.circle
                  key={i}
                  cx="0" cy="0" r="1.5"
                  fill="white"
                  animate={{
                    cx: [0, 64, 0],
                    cy: [0, 64, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: i * 0.9
                  }}
                />
              ))}
            </svg>
          </motion.div>

          <motion.div
            className="absolute top-10 right-10 w-16 h-16"
            animate={{
              opacity: isHovered ? 1 : 0.6
            }}
          >
            <svg className="w-full h-full" viewBox="0 0 64 64">
              <motion.line
                x1="64" y1="0" x2="0" y2="64"
                stroke="rgba(168, 85, 247, 0.4)"
                strokeWidth="1"
                animate={{
                  stroke: isHovered 
                    ? 'rgba(168, 85, 247, 0.8)' 
                    : 'rgba(168, 85, 247, 0.4)'
                }}
              />
              {/* Diagonal data flow particles */}
              {[...Array(2)].map((_, i) => (
                <motion.circle
                  key={i}
                  cx="64" cy="0" r="1.5"
                  fill="white"
                  animate={{
                    cx: [64, 0, 64],
                    cy: [0, 64, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: i * 0.9
                  }}
                />
              ))}
            </svg>
          </motion.div>
        </div>

        {/* Enhanced Data Flow Network */}
        {isHovered && (
          <>
            {/* Circular particle network around central hub */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: `hsl(${i * 45}, 85%, 65%)`,
                  left: '50%',
                  top: '50%',
                  boxShadow: '0 0 10px currentColor'
                }}
                animate={{
                  x: Math.cos((i * 45 * Math.PI) / 180) * 25,
                  y: Math.sin((i * 45 * Math.PI) / 180) * 25,
                  opacity: [0, 1, 0],
                  scale: [0, 1.2, 0]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />
            ))}
            
            {/* Connection pulse waves */}
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{
                border: '1px solid rgba(168, 85, 247, 0.3)'
              }}
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.3, 0.7, 0.3]
              }}
              transition={{
                duration: 3,
                repeat: Infinity
              }}
            />
          </>
        )}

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

export default FullStackWebDevelopmentLogo;