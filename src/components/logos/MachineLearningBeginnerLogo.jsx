import React, { useState, useEffect } from 'react';

const MachineLearningBeginnerLogo = ({ size = 'w-16 h-16' }) => {
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 100);
    }, 50); // Update every 50ms

    return () => clearInterval(interval);
  }, []);

  // Calculate dynamic positions for particles
  const calculateParticleY = (baseY, index, amplitude = 10, frequency = 0.05) => {
    const calculatedY = baseY + Math.sin((animationPhase + index * 20) * frequency) * amplitude;
    return isNaN(calculatedY) ? baseY : calculatedY;
  };

  return (
    <div className={`${size} relative`}>
      {/* Main Container with Premium Background */}
      <div
        className="w-full h-full rounded-2xl overflow-hidden relative"
        style={{
          background: 'linear-gradient(135deg, #1a182e 0%, #2D2A4A 20%, #48426D 40%, #3A345A 70%, #22203A 100%)'
        }}
      >
        {/* Dynamic Background Elements */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          {/* Animated Dots Background */}
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={`dot-${i}`}
              className="absolute rounded-full bg-blue-400/20"
              style={{
                width: `${Math.random() * 8 + 2}px`,
                height: `${Math.random() * 8 + 2}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.3 + Math.random() * 0.4,
                animation: 'pulse 3s infinite alternate'
              }}
            />
          ))}
          
          {/* Animated Grid Lines */}
          <div 
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: `
                linear-gradient(rgba(175, 238, 238, 0.15) 1px, transparent 1px),
                linear-gradient(90deg, rgba(175, 238, 238, 0.15) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
              animation: 'move-bg 20s linear infinite'
            }}
          />
          
          {/* Floating Particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={`particle-${i}`}
              className="absolute rounded-full bg-cyan-300/30"
              style={{
                width: `${Math.random() * 5 + 1}px`,
                height: `${Math.random() * 5 + 1}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.4 + Math.random() * 0.4,
                animation: 'logo-float 6s infinite linear'
              }}
            />
          ))}
          
          {/* Animated Radial Gradient for Depth Effect */}
          <div 
            className="absolute inset-0 rounded-2xl opacity-30"
            style={{
              background: 'radial-gradient(circle at 50% 50%, rgba(175, 238, 238, 0.2) 0%, transparent 70%)',
              animation: 'logo-rotate 30s linear infinite'
            }}
          />
        </div>
        {/* Geometric Triangular Prism with Static Design */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className="relative"
            style={{
              width: '140px',
              height: '140px'
            }}
          >
            {/* SVG for Layered Triangular Prism */}
            <svg 
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 200 200"  // Adjusted viewBox to match size
            >
              {/* Layer 1 - Input/Data Layer (Top) */}
              <g opacity="0.95">
                {/* Top triangular face */}
                <polygon 
                  points="120,35 170,70 120,105 70,70"
                  fill="url(#layerGradient)"
                  stroke="rgba(175, 238, 238, 0.9)"
                  strokeWidth="3"
                  style={{
                    filter: 'drop-shadow(0 0 12px rgba(175, 238, 238, 0.7))'
                  }}
                />
                
                {/* Input data points */}
                <circle 
                  cx="120" 
                  cy="35" 
                  r="8"  // Static radius
                  fill="rgba(175, 238, 238, 0.98)"
                  style={{
                    filter: 'drop-shadow(0 0 15px rgba(175, 238, 238, 0.9))'
                  }}
                />
                <circle 
                  cx="170" 
                  cy="70" 
                  r="6.5"  // Static radius
                  fill="rgba(0, 191, 216, 0.95)"
                  style={{
                    filter: 'drop-shadow(0 0 15px rgba(0, 191, 216, 0.8))'
                  }}
                />
                <circle 
                  cx="70" 
                  cy="70" 
                  r="6.5"  // Static radius
                  fill="rgba(0, 191, 216, 0.95)"
                  style={{
                    filter: 'drop-shadow(0 0 15px rgba(0, 191, 216, 0.8))'
                  }}
                />
                
                {/* Input layer connections */}
                <line 
                  x1="120" 
                  y1="35" 
                  x2="170" 
                  y2="70" 
                  stroke="rgba(175, 238, 238, 0.7)"
                  strokeWidth="2.5"
                  strokeDasharray="4,3"
                />
                <line 
                  x1="120" 
                  y1="35" 
                  x2="70" 
                  y2="70" 
                  stroke="rgba(175, 238, 238, 0.7)"
                  strokeWidth="2.5"
                  strokeDasharray="4,3"
                />
                
                {/* Layer 1 Label - larger font */}
                <text 
                  x="120" 
                  y="15" 
                  textAnchor="middle" 
                  fill="rgba(175, 238, 238, 0.95)"
                  fontSize="10"
                  fontWeight="bold"
                  style={{
                    filter: 'drop-shadow(0 0 6px rgba(175, 238, 238, 0.8))'
                  }}
                >
                  INPUT
                </text>
              </g>
              
              {/* Layer 2 - Processing/Model Layer (Middle) */}
              <g opacity="1">
                {/* Middle triangular face */}
                <polygon 
                  points="120,85 180,120 120,155 60,120"
                  fill="url(#layerGradient)"
                  stroke="rgba(255, 255, 255, 1.0)"
                  strokeWidth="3.5"
                  style={{
                    filter: 'drop-shadow(0 0 18px rgba(255, 255, 255, 0.9))'
                  }}
                />
                
                {/* Central processing core */}
                <circle 
                  cx="120" 
                  cy="120" 
                  r="13"  // Static radius
                  fill="url(#processingGradient)"  // Using gradient instead of solid color
                  style={{
                    filter: 'drop-shadow(0 0 25px rgba(255, 255, 255, 1.0)) drop-shadow(0 0 35px rgba(175, 238, 238, 0.8))'
                  }}
                />
                
                {/* Static rings around the core */}
                <circle 
                  cx="120" 
                  cy="120" 
                  r="18"
                  fill="none"
                  stroke="rgba(175, 238, 238, 0.3)"
                  strokeWidth="1.5"
                  style={{
                    filter: 'blur(1px)'
                  }}
                />
                <circle 
                  cx="120" 
                  cy="120" 
                  r="24"
                  fill="none"
                  stroke="rgba(0, 191, 216, 0.2)"
                  strokeWidth="1"
                  style={{
                    filter: 'blur(1px)'
                  }}
                />
                
                {/* Processing connections */}
                <line 
                  x1="120" 
                  y1="85" 
                  x2="120" 
                  y2="155" 
                  stroke="rgba(255, 255, 255, 0.8)"
                  strokeWidth="3"
                  strokeDasharray="5,4"
                />
                <line 
                  x1="60" 
                  y1="120" 
                  x2="180" 
                  y2="120" 
                  stroke="rgba(255, 255, 255, 0.8)"
                  strokeWidth="3"
                  strokeDasharray="5,4"
                />
                
                {/* Layer 2 Label - larger font */}
                <text 
                  x="120" 
                  y="75" 
                  textAnchor="middle" 
                  fill="rgba(255, 255, 255, 1.0)"
                  fontSize="11"
                  fontWeight="bold"
                  style={{
                    filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.9))'
                  }}
                >
                  PROCESS
                </text>
              </g>
              
              {/* Layer 3 - Output/Result Layer (Bottom) */}
              <g opacity="0.95">
                {/* Bottom triangular face */}
                <polygon 
                  points="120,125 170,160 120,195 70,160"
                  fill="url(#layerGradient)"
                  stroke="rgba(0, 191, 216, 0.9)"
                  strokeWidth="3"
                  style={{
                    filter: 'drop-shadow(0 0 15px rgba(0, 191, 216, 0.7))'
                  }}
                />
                
                {/* Output result points */}
                <circle 
                  cx="120" 
                  cy="195" 
                  r="9"  // Static radius
                  fill="rgba(0, 191, 216, 0.98)"
                  style={{
                    filter: 'drop-shadow(0 0 20px rgba(0, 191, 216, 0.9))'
                  }}
                />
                <circle 
                  cx="170" 
                  cy="160" 
                  r="7.5"  // Static radius
                  fill="rgba(175, 238, 238, 0.95)"
                  style={{
                    filter: 'drop-shadow(0 0 18px rgba(175, 238, 238, 0.8))'
                  }}
                />
                <circle 
                  cx="70" 
                  cy="160" 
                  r="7.5"  // Static radius
                  fill="rgba(175, 238, 238, 0.95)"
                  style={{
                    filter: 'drop-shadow(0 0 18px rgba(175, 238, 238, 0.8))'
                  }}
                />
                
                {/* Output layer connections */}
                <line 
                  x1="120" 
                  y1="195" 
                  x2="170" 
                  y2="160" 
                  stroke="rgba(0, 191, 216, 0.8)"
                  strokeWidth="2.5"
                  strokeDasharray="4,3"
                />
                <line 
                  x1="120" 
                  y1="195" 
                  x2="70" 
                  y2="160" 
                  stroke="rgba(0, 191, 216, 0.8)"
                  strokeWidth="2.5"
                  strokeDasharray="4,3"
                />
                
                {/* Layer 3 Label - larger font */}
                <text 
                  x="120" 
                  y="210" 
                  textAnchor="middle" 
                  fill="rgba(0, 191, 216, 0.95)"
                  fontSize="10"
                  fontWeight="bold"
                  style={{
                    filter: 'drop-shadow(0 0 6px rgba(0, 191, 216, 0.8))'
                  }}
                >
                  OUTPUT
                </text>
              </g>
              
              {/* Animated Data Flow Particles */}
              {/* Vertical flow particles from input to process */}
              {Array.from({ length: 4 }).map((_, i) => (
                <circle
                  key={`flow-particle-1-${i}`}
                  cx={90 + i * 25}
                  cy={calculateParticleY(50, i, 15, 0.08)}
                  r="3.5"  // Animated size
                  fill="rgba(175, 238, 238, 0.9)"
                  style={{
                    filter: 'drop-shadow(0 0 10px rgba(175, 238, 238, 0.8))',
                    animation: `flow-pulse 2s infinite ${i * 0.2}s`
                  }}
                />
              ))}
              
              {/* Horizontal flow particles in process layer */}
              {Array.from({ length: 3 }).map((_, i) => (
                <circle
                  key={`flow-particle-2-${i}`}
                  cx={90 + Math.sin(animationPhase * 0.1 + i) * 20}
                  cy="120"
                  r="4"  // Animated size
                  fill="rgba(255, 255, 255, 0.95)"
                  style={{
                    filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.9))',
                    animation: `flow-pulse 1.5s infinite ${i * 0.3}s`
                  }}
                />
              ))}
              
              {/* Vertical flow particles from process to output */}
              {Array.from({ length: 4 }).map((_, i) => (
                <circle
                  key={`flow-particle-3-${i}`}
                  cx={90 + i * 25}
                  cy={calculateParticleY(190, i, -15, 0.08)}
                  r="3.5"  // Animated size
                  fill="rgba(0, 191, 216, 0.9)"
                  style={{
                    filter: 'drop-shadow(0 0 10px rgba(0, 191, 216, 0.8))',
                    animation: `flow-pulse 2s infinite ${i * 0.2}s`
                  }}
                />
              ))}
              
              {/* Animated Connection Lines Between Layers */}
              <g strokeWidth="2.5" opacity="0.85">  // Static stroke width and opacity
                {/* Center vertical connection with animated flow */}
                <line 
                  x1="120" 
                  y1="35" 
                  x2="120" 
                  y2="195" 
                  stroke="rgba(255, 255, 255, 0.8)"
                  strokeDasharray="3,4"
                  style={{
                    animation: 'dash-animation 1s linear infinite'
                  }}
                />
                
                {/* Diagonal connections for flow visualization */}
                <line 
                  x1="170" 
                  y1="70" 
                  x2="180" 
                  y2="120" 
                  stroke="rgba(175, 238, 238, 0.7)"
                  strokeDasharray="3,3"
                  style={{
                    animation: 'dash-animation 1.2s linear infinite'
                  }}
                />
                <line 
                  x1="70" 
                  y1="70" 
                  x2="60" 
                  y2="120" 
                  stroke="rgba(175, 238, 238, 0.7)"
                  strokeDasharray="3,3"
                  style={{
                    animation: 'dash-animation 1.2s linear infinite'
                  }}
                />
                <line 
                  x1="180" 
                  y1="120" 
                  x2="170" 
                  y2="160" 
                  stroke="rgba(0, 191, 216, 0.7)"
                  strokeDasharray="3,3"
                  style={{
                    animation: 'dash-animation 1.2s linear infinite'
                  }}
                />
                <line 
                  x1="60" 
                  y1="120" 
                  x2="70" 
                  y2="160" 
                  stroke="rgba(0, 191, 216, 0.7)"
                  strokeDasharray="3,3"
                  style={{
                    animation: 'dash-animation 1.2s linear infinite'
                  }}
                />
              </g>
              
              {/* Enhanced Geometric Grid Background - More Prominent */}
              <defs>
                <pattern id="enhanced-grid" width="12" height="12" patternUnits="userSpaceOnUse">  // Smaller grid for more density
                  <path d="M 12 0 L 0 0 0 12" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.0"/>  // Thicker lines and more opacity
                </pattern>
                
                {/* Processing Core Gradient */}
                <radialGradient id="processingGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(255, 255, 255, 1)" />
                  <stop offset="50%" stopColor="rgba(175, 238, 238, 0.9)" />
                  <stop offset="100%" stopColor="rgba(0, 191, 216, 0.8)" />
                </radialGradient>
                
                {/* Animated Gradient for layers */}
                <linearGradient id="layerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(175, 238, 238, 0.5)" />
                  <stop offset="50%" stopColor="rgba(255, 255, 255, 0.5)" />
                  <stop offset="100%" stopColor="rgba(0, 191, 216, 0.5)" />
                </linearGradient>
              </defs>
              <rect width="240" height="240" fill="url(#enhanced-grid)" opacity="0.6"/>  // Larger rect to match new viewBox and more opacity
            </svg>
          </div>
        </div>

        {/* Static Premium Border */}
        <div 
          className="absolute inset-0 rounded-2xl border-3 pointer-events-none"  // Static border thickness
          style={{ 
            borderColor: 'rgba(175, 238, 238, 0.85)',  // Static opacity
            boxShadow: '0 0 60px rgba(0, 191, 216, 0.7), inset 0 0 40px rgba(255, 255, 255, 0.25)'  // Static glow effect
          }}
        />
        
        {/* Static Ring Effect */}
        <div 
          className="absolute inset-1 rounded-2xl border pointer-events-none"
          style={{ 
            borderColor: 'rgba(0, 191, 216, 0.5)'  // Static opacity
          }}
        />
      </div>
    </div>
  );
};

export default MachineLearningBeginnerLogo;