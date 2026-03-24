import { motion } from 'motion/react';

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fef5f0] via-[#ffd4c8] to-[#b8c5d6]"></div>
      
      {/* Large animated gradient orbs */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full blur-[150px]"
        style={{
          background: 'radial-gradient(circle, rgba(255, 163, 132, 0.6) 0%, rgba(224, 120, 86, 0.4) 40%, transparent 70%)',
          top: '-20%',
          left: '-15%',
        }}
        animate={{
          x: [0, 50, -30, 0],
          y: [0, 80, 40, 0],
          scale: [1, 1.2, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(212, 165, 180, 0.5) 0%, rgba(167, 130, 149, 0.3) 40%, transparent 70%)',
          top: '10%',
          right: '-10%',
        }}
        animate={{
          x: [0, -60, -20, 0],
          y: [0, 70, -30, 0],
          scale: [1, 1.3, 1.15, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute w-[650px] h-[650px] rounded-full blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(123, 158, 184, 0.5) 0%, rgba(184, 197, 214, 0.3) 40%, transparent 70%)',
          bottom: '-15%',
          left: '15%',
        }}
        animate={{
          x: [0, 70, 30, 0],
          y: [0, -60, -20, 0],
          scale: [1, 1.25, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(255, 212, 200, 0.4) 0%, rgba(255, 163, 132, 0.25) 40%, transparent 70%)',
          bottom: '20%',
          right: '10%',
        }}
        animate={{
          x: [0, -50, 30, 0],
          y: [0, -80, -40, 0],
          scale: [1, 1.2, 1.15, 1],
        }}
        transition={{
          duration: 23,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[110px]"
        style={{
          background: 'radial-gradient(circle, rgba(224, 120, 86, 0.35) 0%, rgba(255, 163, 132, 0.2) 40%, transparent 70%)',
          top: '40%',
          left: '40%',
        }}
        animate={{
          x: [0, -40, 40, 0],
          y: [0, 50, -30, 0],
          scale: [1, 1.15, 1.25, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      {/* Floating geometric shapes - Circles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`shape-${i}`}
          className="absolute rounded-full"
          style={{
            width: `${30 + Math.random() * 60}px`,
            height: `${30 + Math.random() * 60}px`,
            background: i % 3 === 0 
              ? 'rgba(224, 120, 86, 0.15)' 
              : i % 3 === 1 
              ? 'rgba(167, 130, 149, 0.15)' 
              : 'rgba(123, 158, 184, 0.15)',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            filter: 'blur(3px)',
          }}
          animate={{
            y: [0, -180, 0],
            x: [0, Math.random() * 120 - 60, 0],
            opacity: [0.1, 0.35, 0.1],
            scale: [1, 1.4, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 18 + Math.random() * 18,
            repeat: Infinity,
            delay: Math.random() * 12,
            ease: 'easeInOut',
          }}
        />
      ))}
      
      {/* Floating geometric shapes - Squares */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`square-${i}`}
          className="absolute"
          style={{
            width: `${20 + Math.random() * 40}px`,
            height: `${20 + Math.random() * 40}px`,
            background: i % 2 === 0 
              ? 'rgba(255, 212, 200, 0.12)' 
              : 'rgba(212, 165, 180, 0.12)',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            filter: 'blur(2px)',
            borderRadius: '8px',
          }}
          animate={{
            y: [0, -120, 0],
            x: [0, Math.random() * 80 - 40, 0],
            opacity: [0.08, 0.25, 0.08],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 20 + Math.random() * 15,
            repeat: Infinity,
            delay: Math.random() * 8,
            ease: 'easeInOut',
          }}
        />
      ))}
      
      {/* Floating particles */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{
            background: i % 3 === 0 ? '#e07856' : i % 3 === 1 ? '#a78295' : '#7b9eb8',
            opacity: 0.25,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            boxShadow: `0 0 8px ${i % 3 === 0 ? '#e07856' : i % 3 === 1 ? '#a78295' : '#7b9eb8'}`,
          }}
          animate={{
            y: [0, -220, 0],
            opacity: [0.25, 0.6, 0.25],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: 14 + Math.random() * 14,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: 'easeInOut',
          }}
        />
      ))}
      
      {/* Glowing stars */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute"
          style={{
            width: '3px',
            height: '3px',
            background: 'white',
            borderRadius: '50%',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            boxShadow: '0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(255, 212, 200, 0.4)',
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeInOut',
          }}
        />
      ))}
      
      {/* Grid pattern overlay for depth */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(224, 120, 86, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(224, 120, 86, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />
      
      {/* Radial gradient overlays for more depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#ffa384]/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-[#7b9eb8]/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#ffd4c8]/10 to-transparent"></div>
      
      {/* Additional gradient mesh layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,_var(--tw-gradient-stops))] from-[#d4a5b4]/15 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_var(--tw-gradient-stops))] from-[#b8c5d6]/15 via-transparent to-transparent"></div>
      
      {/* Light rays effect */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          background: `
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 100px,
              rgba(255, 255, 255, 0.05) 100px,
              rgba(255, 255, 255, 0.05) 200px
            )
          `,
        }}
      />
    </div>
  );
}
