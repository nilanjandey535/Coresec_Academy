import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AdvancedComputerApplicationLogo = ({ size = 'w-16 h-16' }) => {
  const [animationCycle, setAnimationCycle] = useState(0);
  const [particles, setParticles] = useState([]);

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 1.5 + 0.5,
      delay: Math.random() * 3,
      color: `hsl(${180 + Math.random() * 60}, 80%, ${50 + Math.random() * 30}%)`
    }));
    setParticles(newParticles);
  }, []);

  // Automated 10-second animation loop with enhanced phases
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationCycle(prev => (prev + 1) % 100);
    }, 80); // 80ms intervals for smoother animation
    
    return () => clearInterval(interval);
  }, []);

  // Enhanced animation phases with more dynamic timing
  const phase1 = animationCycle <= 15 ? animationCycle / 15 : 0; // 0-1.2s (15%)
  const phase2 = animationCycle > 15 && animationCycle <= 25 ? (animationCycle - 15) / 10 : 0; // 1.2-2s (10%)
  const phase3 = animationCycle > 25 && animationCycle <= 32 ? (animationCycle - 25) / 7 : 0; // 2-2.56s (7%)
  const phase4 = animationCycle > 32 && animationCycle <= 45 ? (animationCycle - 32) / 13 : 0; // 2.56-3.6s (13%)
  const phase5 = animationCycle > 45 && animationCycle <= 60 ? (animationCycle - 45) / 15 : 0; // 3.6-4.8s (15%)
  const phase6 = animationCycle > 60 && animationCycle <= 75 ? (animationCycle - 60) / 15 : 0; // 4.8-6s (15%)
  const phase7 = animationCycle > 75 ? (animationCycle - 75) / 25 : 0; // 6-8s (25%)

  // Enhanced animation values with more dramatic effects
  const backPanelY = phase1 > 0 ? -phase1 * 10 : 0; // Back panel slides up (enhanced)
  const middlePanelX = phase1 > 0.3 ? (1 - phase1) * 15 : 0; // Middle panel slides from right (enhanced)
  const frontPanelScale = phase1 > 0.6 ? 0.7 + phase1 * 0.3 : 0.7; // Front panel scales in (enhanced)
  const frontPanelOpacity = phase1 > 0.6 ? 0.5 + phase1 * 0.5 : 0.5; // Front panel fades in (enhanced)
  
  // Grid activation sequence with enhanced timing
  const gridActivation = phase2;
  const activeGridItems = Math.min(9, Math.floor(gridActivation * 10));
  
  // Scan line position with enhanced glow
  const scanLinePosition = phase3 > 0 ? phase3 * 100 : 0;
  
  // Data flow intensity with particle effects
  const dataFlowIntensity = phase4 > 0 ? phase4 : 0;
  
  // Panel compression with enhanced effect
  const compression = phase5 > 0 ? phase5 * 3 : 0; // 0-3px compression (enhanced)
  
  // Stability lock with glow effects
  const stabilityGlow = phase6;
  
  // Rest mode with enhanced breathing
  const breathing = phase7 > 0 ? 0.97 + Math.sin(phase7 * Math.PI * 2) * 0.03 : 1;

  return (
    <div className={`${size} relative`}>
      {/* Main Container with Premium Gradient Background (Same as FrontendWebDevelopmentLogo) */}
      <motion.div
        className="w-full h-full rounded-2xl overflow-hidden relative"
        style={{
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 30%, #0f3460 70%, #533483 100%)'
        }}
        animate={{
          scale: breathing,
          boxShadow: '0 12px 35px rgba(0, 0, 0, 0.4), 0 0 25px rgba(0, 255, 255, 0.2)'
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 25
        }}
      >
        {/* Enhanced Ambient Gradient Drift */}
        <motion.div
          className="absolute inset-0 opacity-40"
          animate={{
            background: [
              'radial-gradient(circle at 20% 20%, rgba(0, 255, 255, 0.15), transparent 40%), radial-gradient(circle at 80% 80%, rgba(255, 0, 255, 0.1), transparent 45%)',
              'radial-gradient(circle at 60% 30%, rgba(0, 255, 255, 0.12), transparent 50%), radial-gradient(circle at 30% 70%, rgba(255, 0, 255, 0.15), transparent 40%)',
              'radial-gradient(circle at 40% 50%, rgba(0, 255, 255, 0.18), transparent 45%), radial-gradient(circle at 70% 20%, rgba(255, 0, 255, 0.12), transparent 50%)'
            ]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Enhanced Floating Energy Particles */}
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
              boxShadow: `0 0 ${particle.size * 3}px ${particle.color}`
            }}
            animate={{
              y: [0, -25 - particle.speed * 15, 0],
              x: [0, Math.sin(particle.id) * 20, 0],
              opacity: [0.4, 0.9, 0.4],
              scale: [1, 1.8, 1]
            }}
            transition={{
              duration: 4 + particle.speed,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Layered Panels - The System Core Interface with Enhanced Effects */}
        <div className="absolute inset-4 flex items-center justify-center">
          {/* Back Panel - System Layer with Glow */}
          <motion.div
            className="absolute w-24 h-20 rounded-lg"
            style={{
              background: 'linear-gradient(145deg, #0a0a1a, #16213e)',
              border: '1px solid rgba(0, 255, 255, 0.3)',
              backdropFilter: 'blur(5px)',
              transform: `translate(${compression}px, ${compression}px) translateY(${backPanelY}px)`,
              zIndex: 1
            }}
            animate={{
              y: backPanelY,
              boxShadow: '0 6px 15px rgba(0, 0, 0, 0.4), 0 0 15px rgba(0, 255, 255, 0.2)'
            }}
          >
            {/* Glow effect for back panel */}
            <motion.div
              className="absolute inset-0 rounded-lg"
              style={{
                background: 'radial-gradient(circle at 30% 30%, rgba(0, 255, 255, 0.2), transparent 70%)'
              }}
              animate={{
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>
          
          {/* Middle Panel - Application Layer with Enhanced Glow */}
          <motion.div
            className="absolute w-28 h-24 rounded-lg"
            style={{
              background: 'linear-gradient(145deg, #16213e, #0f3460)',
              border: '1px solid rgba(0, 255, 255, 0.4)',
              backdropFilter: 'blur(5px)',
              transform: `translate(${-compression}px, ${-compression}px) translateX(${middlePanelX}px)`,
              zIndex: 2
            }}
            animate={{
              x: middlePanelX,
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3), 0 0 20px rgba(0, 255, 255, 0.3)'
            }}
          >
            {/* Glow effect for middle panel */}
            <motion.div
              className="absolute inset-0 rounded-lg"
              style={{
                background: 'radial-gradient(circle at 70% 30%, rgba(0, 255, 255, 0.25), transparent 70%)'
              }}
              animate={{
                opacity: [0.25, 0.6, 0.25],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.3 }}
            />
          </motion.div>
          
          {/* Front Panel - Interface Layer with Control Grid and Enhanced Effects */}
          <motion.div
            className="absolute w-32 h-28 rounded-lg flex items-center justify-center"
            style={{
              background: 'linear-gradient(145deg, rgba(240, 240, 245, 0.9), rgba(255, 255, 255, 0.8))',
              border: '2px solid rgba(0, 255, 255, 0.5)',
              backdropFilter: 'blur(10px)',
              transform: `scale(${frontPanelScale})`,
              opacity: frontPanelOpacity,
              zIndex: 3
            }}
            animate={{
              scale: frontPanelScale,
              opacity: frontPanelOpacity,
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25), 0 0 25px rgba(0, 255, 255, 0.4), inset 0 0 15px rgba(255, 255, 255, 0.3)'
            }}
          >
            {/* Enhanced Minimalist Control Panel Grid */}
            <div className="grid grid-cols-3 grid-rows-3 gap-1.5 w-20 h-20 p-2">
              {[...Array(9)].map((_, index) => (
                <motion.div
                  key={index}
                  className="rounded-sm flex items-center justify-center relative"
                  style={{
                    background: index === 4 ? 'rgba(177, 18, 38, 0.9)' : // Red accent for center
                               index < activeGridItems ? 'rgba(0, 0, 0, 0.8)' : // Activated items
                               'rgba(0, 0, 0, 0.3)', // Inactive items
                    border: index === 4 ? '1px solid #ff2a4d' : '1px solid rgba(0, 255, 255, 0.3)',
                    boxShadow: index === 4 ? '0 0 10px rgba(177, 18, 38, 0.6)' : 
                              index < activeGridItems ? '0 0 8px rgba(0, 255, 255, 0.4)' : 'none'
                  }}
                  animate={{
                    background: index === 4 ? 'rgba(177, 18, 38, 0.9)' :
                               index < activeGridItems ? 'rgba(0, 0, 0, 0.8)' :
                               'rgba(0, 0, 0, 0.3)',
                    scale: index === 4 && gridActivation > 0.8 ? [1, 1.2, 1] : 1,
                    boxShadow: index === 4 ? '0 0 15px rgba(177, 18, 38, 0.8)' : 
                              index < activeGridItems ? '0 0 12px rgba(0, 255, 255, 0.6)' : 'none'
                  }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.15
                  }}
                >
                  {index === 4 && (
                    <motion.div 
                      className="w-1.5 h-1.5 rounded-full bg-white"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.8, 1, 0.8]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                  {index < activeGridItems && index !== 4 && (
                    <motion.div 
                      className="absolute inset-0 rounded-sm"
                      style={{ background: 'radial-gradient(circle, rgba(0, 255, 255, 0.3) 0%, transparent 70%)' }}
                      animate={{ opacity: [0.3, 0.7, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.1 }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
            
            {/* Enhanced Scan Line Effect with Glow */}
            {scanLinePosition > 0 && scanLinePosition < 100 && (
              <motion.div
                className="absolute left-0 right-0 h-1 rounded-full"
                style={{
                  background: 'linear-gradient(to right, transparent, rgba(177, 18, 38, 0.9), rgba(0, 255, 255, 0.8), transparent)',
                  top: `${scanLinePosition}%`,
                  boxShadow: '0 0 15px rgba(177, 18, 38, 0.7), 0 0 10px rgba(0, 255, 255, 0.5)'
                }}
                animate={{
                  top: `${scanLinePosition}%`,
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ duration: 0.1 }}
              />
            )}
            
            {/* Enhanced Data Flow Lines with Particle Effects */}
            {dataFlowIntensity > 0 && (
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-full h-px"
                    style={{
                      background: 'linear-gradient(to right, transparent, rgba(0, 255, 255, 0.6), transparent)',
                      top: `${15 + i * 20}%`,
                      boxShadow: '0 0 8px rgba(0, 255, 255, 0.4)'
                    }}
                    animate={{
                      x: ['-100%', '100%'],
                      opacity: [0, dataFlowIntensity * 0.6, 0]
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.4,
                      repeat: Infinity
                    }}
                  >
                    {/* Data flow particles */}
                    <motion.div
                      className="absolute w-2 h-2 rounded-full"
                      style={{ 
                        background: 'rgba(0, 255, 255, 0.8)',
                        left: '20%',
                        boxShadow: '0 0 6px rgba(0, 255, 255, 0.6)'
                      }}
                      animate={{
                        x: [0, 200, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{
                        duration: 2,
                        delay: i * 0.4 + 0.2,
                        repeat: Infinity
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            )}
            
            {/* Stability Lock Glow Effect */}
            {stabilityGlow > 0.5 && (
              <motion.div
                className="absolute inset-0 rounded-lg"
                style={{
                  border: '2px solid rgba(0, 255, 255, 0.4)',
                  boxShadow: '0 0 20px rgba(0, 255, 255, 0.3), inset 0 0 15px rgba(0, 255, 255, 0.2)'
                }}
                animate={{
                  scale: [1, 1.03, 1],
                  opacity: [0.4, 0.8, 0.4],
                  borderColor: 'rgba(0, 255, 255, 0.7)'
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity
                }}
              />
            )}
          </motion.div>
        </div>
        
        {/* Enhanced Subtle Shadow Overlay for Depth */}
        <motion.div 
          className="absolute inset-0 rounded-2xl"
          style={{
            background: 'radial-gradient(circle at 30% 30%, rgba(0,0,0,0.2) 0%, transparent 60%)'
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        
        {/* Enhanced Red Accent Bottom Line with Pulse */}
        <motion.div
          className="absolute bottom-2 left-4 right-4 h-1 rounded-full"
          style={{ 
            background: 'linear-gradient(to right, transparent, #B11226, #ff2a4d, transparent)',
            boxShadow: '0 0 10px rgba(177, 18, 38, 0.6)'
          }}
          animate={{
            width: stabilityGlow > 0.7 ? ['70%', '100%', '70%'] : '80%',
            opacity: stabilityGlow > 0.7 ? [0.8, 1, 0.8] : 0.8,
            boxShadow: stabilityGlow > 0.7 ? '0 0 15px rgba(177, 18, 38, 0.8)' : '0 0 10px rgba(177, 18, 38, 0.6)'
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        
        {/* Premium Border with Connection Points */}
        <motion.div 
          className="absolute inset-0 rounded-2xl border-2 pointer-events-none"
          style={{ 
            borderColor: 'rgba(0, 255, 255, 0.4)',
            background: 'linear-gradient(45deg, transparent 40%, rgba(0, 255, 255, 0.1) 50%, transparent 60%)'
          }}
          animate={{
            borderColor: 'rgba(0, 255, 255, 0.7)',
            boxShadow: '0 0 20px rgba(0, 255, 255, 0.4), inset 0 0 15px rgba(255, 255, 255, 0.1)',
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{ duration: 0.5 }}
        >
          {/* Animated corner indicators */}
          <motion.div 
            className="absolute top-2 left-2 w-2 h-2 rounded-full"
            style={{ background: 'rgba(0, 255, 255, 0.8)' }}
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.8, 1, 0.8],
              boxShadow: '0 0 8px rgba(0, 255, 255, 0.8)'
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div 
            className="absolute top-2 right-2 w-2 h-2 rounded-full"
            style={{ background: 'rgba(0, 255, 255, 0.8)' }}
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.8, 1, 0.8],
              boxShadow: '0 0 8px rgba(0, 255, 255, 0.8)'
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.div 
            className="absolute bottom-2 left-2 w-2 h-2 rounded-full"
            style={{ background: 'rgba(0, 255, 255, 0.8)' }}
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.8, 1, 0.8],
              boxShadow: '0 0 8px rgba(0, 255, 255, 0.8)'
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
          <motion.div 
            className="absolute bottom-2 right-2 w-2 h-2 rounded-full"
            style={{ background: 'rgba(0, 255, 255, 0.8)' }}
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.8, 1, 0.8],
              boxShadow: '0 0 8px rgba(0, 255, 255, 0.8)'
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdvancedComputerApplicationLogo;