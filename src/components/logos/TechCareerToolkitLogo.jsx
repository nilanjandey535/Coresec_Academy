import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TechCareerToolkitLogo = ({ size = 'w-16 h-16' }) => {
  const [animationCycle, setAnimationCycle] = useState(0);
  const [particles, setParticles] = useState([]);

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 2 + 1,
      delay: Math.random() * 2,
      color: `hsl(${260 + Math.random() * 60}, 70%, ${60 + Math.random() * 20}%)`
    }));
    setParticles(newParticles);
  }, []);

  // Automated 8-second animation loop with enhanced phases
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationCycle(prev => (prev + 1) % 100);
    }, 50); // 50ms intervals for smoother animation
    
    return () => clearInterval(interval);
  }, []);

  // Enhanced animation phases with more dynamic timing
  const phase1 = animationCycle <= 15 ? animationCycle / 15 : 0; // 0-0.75s (15%)
  const phase2 = animationCycle > 15 && animationCycle <= 28 ? (animationCycle - 15) / 13 : 0; // 0.75-1.4s (13%)
  const phase3 = animationCycle > 28 && animationCycle <= 45 ? (animationCycle - 28) / 17 : 0; // 1.4-2.25s (17%)
  const phase4 = animationCycle > 45 && animationCycle <= 55 ? (animationCycle - 45) / 10 : 0; // 2.25-2.75s (10%)
  const phase5 = animationCycle > 55 && animationCycle <= 70 ? (animationCycle - 55) / 15 : 0; // 2.75-3.5s (15%)
  const phase6 = animationCycle > 70 && animationCycle <= 85 ? (animationCycle - 70) / 15 : 0; // 3.5-4.25s (15%)
  const phase7 = animationCycle > 85 ? (animationCycle - 85) / 15 : 0; // 4.25-5s (15%)

  // Enhanced animation values with more dramatic effects
  const blockExpansion = phase1 * 8; // 0-8px expansion
  const elevation = phase2 * 6; // 0-6px elevation
  const targetPulse = phase3 > 0.3 ? (phase3 > 0.7 ? 1.3 : 1.15) : 1; // Enhanced target dot expansion
  const lineSweep = phase4; // 0-1 for line animation
  const depthRotationX = phase5 * 2; // 0-2° rotation
  const depthRotationY = phase5 * -2; // 0-(-2°) rotation
  const energyPulse = phase6; // Energy field pulse
  const constellationGlow = phase7; // Constellation connection glow

  return (
    <div className={`${size} relative`}>
      {/* Main Container with Premium Gradient Background */}
      <motion.div
        className="w-full h-full rounded-2xl overflow-hidden relative"
        style={{
          background: 'linear-gradient(135deg, #3F3A63 0%, #48426D 50%, #2F2B4F 100%)'
        }}
        animate={{
          scale: 1,
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)'
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 20
        }}
      >
        {/* Enhanced Ambient Gradient Drift with Multiple Layers */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              'radial-gradient(circle at 20% 20%, rgba(128, 90, 218, 0.1), transparent 40%), radial-gradient(circle at 80% 80%, rgba(88, 66, 145, 0.08), transparent 45%)',
              'radial-gradient(circle at 60% 30%, rgba(128, 90, 218, 0.08), transparent 50%), radial-gradient(circle at 30% 70%, rgba(88, 66, 145, 0.1), transparent 40%)',
              'radial-gradient(circle at 40% 50%, rgba(128, 90, 218, 0.12), transparent 45%), radial-gradient(circle at 70% 20%, rgba(88, 66, 145, 0.08), transparent 50%)'
            ]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Floating Energy Particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: particle.color,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`
            }}
            animate={{
              y: [0, -20 - particle.speed * 10, 0],
              x: [0, Math.sin(particle.id) * 15, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 3 + particle.speed,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Enhanced Four Modular Blocks Grid with Connection Lines */}
        <div className="absolute inset-4 grid grid-cols-2 grid-rows-2 gap-3">
          {/* Block 1 - Code Brackets (Top Left) */}
          <motion.div
            className="rounded-xl flex items-center justify-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.06))',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(8px)'
            }}
            animate={{
              x: phase1 > 0 ? -blockExpansion : 0,
              y: phase1 > 0 ? -blockExpansion : 0,
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2), inset 0 0 8px rgba(255, 255, 255, 0.08)'
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.span 
              className="text-white text-xl font-mono font-bold"
              animate={{
                scale: 1,
                textShadow: '0 0 8px rgba(255, 255, 255, 0.6)'
              }}
            >
              {'{ }'}
            </motion.span>
            {/* Enhanced glow effect */}
            <motion.div
              className="absolute inset-0 rounded-xl"
              style={{ 
                background: 'radial-gradient(circle at 30% 30%, rgba(128, 90, 218, 0.25), transparent 70%)' 
              }}
              animate={{ 
                opacity: [0.15, 0.35, 0.15],
                scale: [1, 1.08, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Block 2 - Briefcase (Top Right) */}
          <motion.div
            className="rounded-xl flex items-center justify-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.06))',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(8px)'
            }}
            animate={{
              x: phase1 > 0.1 ? blockExpansion : 0,
              y: phase1 > 0.1 ? -blockExpansion : 0,
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2), inset 0 0 8px rgba(255, 255, 255, 0.08)'
            }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            <motion.span 
              className="text-white text-xl"
              animate={{
                scale: 1,
                rotate: [0, 3, -3, 0]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              💼
            </motion.span>
            <motion.div
              className="absolute inset-0 rounded-xl"
              style={{ 
                background: 'radial-gradient(circle at 70% 30%, rgba(128, 90, 218, 0.25), transparent 70%)' 
              }}
              animate={{ 
                opacity: [0.15, 0.35, 0.15],
                scale: [1, 1.08, 1]
              }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            />
          </motion.div>

          {/* Block 3 - Target (Bottom Left) */}
          <motion.div
            className="rounded-xl flex items-center justify-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.06))',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(8px)'
            }}
            animate={{
              x: phase1 > 0.2 ? -blockExpansion : 0,
              y: phase1 > 0.2 ? blockExpansion : 0,
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2), inset 0 0 8px rgba(255, 255, 255, 0.08)'
            }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            <div className="relative">
              <motion.span 
                className="text-white text-xl"
                animate={{
                  scale: 1
                }}
              >
                🎯
              </motion.span>
              {/* Enhanced target center dot with pulse effect */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ 
                  scale: [1, targetPulse, 1],
                  rotate: 360
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity 
                }}
              >
                <motion.div 
                  className="w-2 h-2 rounded-full"
                  animate={{
                    backgroundColor: ['rgba(239, 68, 68, 0.6)', 'rgba(128, 90, 218, 0.6)', 'rgba(239, 68, 68, 0.6)'],
                    boxShadow: '0 0 8px rgba(239, 68, 68, 0.6)' 
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </div>
            <motion.div
              className="absolute inset-0 rounded-xl"
              style={{ 
                background: 'radial-gradient(circle at 30% 70%, rgba(128, 90, 218, 0.25), transparent 70%)' 
              }}
              animate={{ 
                opacity: [0.15, 0.35, 0.15],
                scale: [1, 1.08, 1]
              }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
            />
          </motion.div>

          {/* Block 4 - Growth Arrow (Bottom Right) */}
          <motion.div
            className="rounded-xl flex items-center justify-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.06))',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(8px)'
            }}
            animate={{
              x: phase1 > 0.3 ? blockExpansion : 0,
              y: phase1 > 0.3 ? blockExpansion : 0,
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2), inset 0 0 8px rgba(255, 255, 255, 0.08)'
            }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          >
            <motion.span 
              className="text-white text-xl"
              animate={{
                scale: 1,
                y: [0, -2, 0]
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ↗️
            </motion.span>
            <motion.div
              className="absolute inset-0 rounded-xl"
              style={{ 
                background: 'radial-gradient(circle at 70% 70%, rgba(128, 90, 218, 0.25), transparent 70%)' 
              }}
              animate={{ 
                opacity: [0.15, 0.35, 0.15],
                scale: [1, 1.08, 1]
              }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
            />
          </motion.div>
        </div>

        {/* Connection Lines Between Blocks */}
        <svg className="absolute inset-4 pointer-events-none" style={{ zIndex: 10 }}>
          {/* Horizontal connections */}
          <motion.line
            x1="25%" y1="25%" x2="75%" y2="25%"
            stroke="rgba(128, 90, 218, 0.3)"
            strokeWidth="1.2"
            animate={{
              stroke: 'rgba(128, 90, 218, 0.6)',
              strokeWidth: 2,
              strokeDashoffset: 15
            }}
            strokeDasharray="4,4"
          />
          <motion.line
            x1="25%" y1="75%" x2="75%" y2="75%"
            stroke="rgba(128, 90, 218, 0.3)"
            strokeWidth="1.2"
            animate={{
              stroke: 'rgba(128, 90, 218, 0.6)',
              strokeWidth: 2,
              strokeDashoffset: 15
            }}
            strokeDasharray="4,4"
          />
          
          {/* Vertical connections */}
          <motion.line
            x1="25%" y1="25%" x2="25%" y2="75%"
            stroke="rgba(128, 90, 218, 0.3)"
            strokeWidth="1.2"
            animate={{
              stroke: 'rgba(128, 90, 218, 0.6)',
              strokeWidth: 2,
              strokeDashoffset: 15
            }}
            strokeDasharray="4,4"
          />
          <motion.line
            x1="75%" y1="25%" x2="75%" y2="75%"
            stroke="rgba(128, 90, 218, 0.3)"
            strokeWidth="1.2"
            animate={{
              stroke: 'rgba(128, 90, 218, 0.6)',
              strokeWidth: 2,
              strokeDashoffset: 15
            }}
            strokeDasharray="4,4"
          />
          
          {/* Diagonal connections */}
          <motion.line
            x1="25%" y1="25%" x2="75%" y2="75%"
            stroke="rgba(128, 90, 218, 0.25)"
            strokeWidth="0.8"
            animate={{
              opacity: constellationGlow > 0.5 ? [0.25, 0.7, 0.25] : 0.25
            }}
          />
          <motion.line
            x1="75%" y1="25%" x2="25%" y2="75%"
            stroke="rgba(128, 90, 218, 0.25)"
            strokeWidth="0.8"
            animate={{
              opacity: constellationGlow > 0.7 ? [0.25, 0.7, 0.25] : 0.25
            }}
          />
        </svg>

        {/* Career Signal Activation - Enhanced Red Accents with Particle Effects */}
        <div className="absolute inset-4 grid grid-cols-2 grid-rows-2 gap-3 pointer-events-none">
          {/* Animated signal lines */}
          <motion.div
            className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-10 h-0.5 rounded-full"
            style={{ background: 'linear-gradient(to right, transparent, rgba(239, 68, 68, 0.7), transparent)' }}
            animate={{
              opacity: phase3 > 0.2 ? [0, 0.8, 0] : 0,
              width: phase3 > 0.2 ? ['2.5rem', '3rem', '2.5rem'] : '2.5rem',
              boxShadow: phase3 > 0.2 ? '0 0 8px rgba(239, 68, 68, 0.5)' : 'none'
            }}
            transition={{ duration: 0.6 }}
          />
          
          {/* Particle burst effect */}
          {phase3 > 0.4 && (
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-red-500"
                  style={{
                    left: `${20 + i * 15}%`,
                    boxShadow: '0 0 4px rgba(239, 68, 68, 0.6)'
                  }}
                  animate={{
                    y: [-8, -25, -8],
                    opacity: [0.8, 0, 0.8],
                    scale: [1, 1.3, 1]
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.1
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Enhanced Precision Line Sweep with Multiple Layers */}
        <div className="absolute bottom-1 left-0 w-full h-1 overflow-hidden">
          <motion.div
            className="absolute w-full h-full"
            style={{ 
              background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6), transparent)',
              boxShadow: '0 0 8px rgba(255,255,255,0.4)'
            }}
            animate={{
              x: ['-100%', '100%'],
              opacity: [0, 0.8, 0]
            }}
            transition={{
              duration: 0.8,
              delay: 2.5,
              repeat: Infinity,
              repeatDelay: 5
            }}
          />
          <motion.div
            className="absolute w-full h-full"
            style={{ 
              background: 'linear-gradient(to right, transparent, rgba(128, 90, 218, 0.4), transparent)',
              boxShadow: '0 0 6px rgba(128, 90, 218, 0.3)'
            }}
            animate={{
              x: ['-100%', '100%'],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 1,
              delay: 3,
              repeat: Infinity,
              repeatDelay: 5
            }}
          />
        </div>

        {/* Enhanced 3D Depth Shift with More Pronounced Effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            transformStyle: 'preserve-3d',
            background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, transparent 30%)'
          }}
          animate={{
            rotateX: depthRotationX,
            rotateY: depthRotationY,
            opacity: energyPulse > 0.5 ? [0.2, 0.5, 0.2] : 0.2
          }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />

        {/* Enhanced Energy Field Pulse */}
        {energyPulse > 0.3 && (
          <motion.div
            className="absolute inset-2 rounded-xl"
            style={{
              border: '2px solid rgba(128, 90, 218, 0.2)',
              boxShadow: '0 0 25px rgba(128, 90, 218, 0.3), inset 0 0 15px rgba(128, 90, 218, 0.15)'
            }}
            animate={{
              scale: [1, 1.03, 1],
              opacity: [0.2, 0.5, 0.2],
              borderColor: 'rgba(128, 90, 218, 0.4)'
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          />
        )}

        {/* Enhanced Glow Effect with Multiple Layers */}
        <>
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: 'radial-gradient(circle at center, rgba(128, 90, 218, 0.15) 0%, rgba(88, 66, 145, 0.08) 40%, transparent 70%)'
            }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: 'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.08), transparent 30%)'
            }}
            animate={{ 
              rotate: 360,
              opacity: [0.15, 0.4, 0.15]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </>

        {/* Premium Animated Border with Connection Points */}
        <motion.div 
          className="absolute inset-0 rounded-2xl border-2 pointer-events-none"
          style={{ 
            borderColor: 'rgba(255, 255, 255, 0.3)',
            background: 'linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)'
          }}
          animate={{
            borderColor: 'rgba(128, 90, 218, 0.6)',
            boxShadow: '0 0 15px rgba(128, 90, 218, 0.4), inset 0 0 10px rgba(255, 255, 255, 0.15)',
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{ duration: 0.4 }}
        >
          {/* Animated corner indicators */}
          <motion.div 
            className="absolute top-2 left-2 w-2 h-2 rounded-full"
            style={{ background: 'rgba(128, 90, 218, 0.6)' }}
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.6, 0.9, 0.6]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div 
            className="absolute top-2 right-2 w-2 h-2 rounded-full"
            style={{ background: 'rgba(128, 90, 218, 0.6)' }}
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.6, 0.9, 0.6]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.div 
            className="absolute bottom-2 left-2 w-2 h-2 rounded-full"
            style={{ background: 'rgba(128, 90, 218, 0.6)' }}
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.6, 0.9, 0.6]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
          <motion.div 
            className="absolute bottom-2 right-2 w-2 h-2 rounded-full"
            style={{ background: 'rgba(128, 90, 218, 0.6)' }}
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.6, 0.9, 0.6]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TechCareerToolkitLogo;