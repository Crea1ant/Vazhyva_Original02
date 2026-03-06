import { motion } from "motion/react";
import { useState, useEffect } from "react";
import logo from "figma:asset/89de749ee58dfc545447f4bf4a993e0b7a69446a.png";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Stage 0: Logo appears (0-1s)
    const timer1 = setTimeout(() => setStage(1), 1000);
    // Stage 1: Text appears (1-2s)
    const timer2 = setTimeout(() => setStage(2), 2000);
    // Stage 2: Zoom out and complete (2-3s)
    const timer3 = setTimeout(() => setStage(3), 3000);
    // Stage 3: Transition to main site (3-3.5s)
    const timer4 = setTimeout(onComplete, 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: stage === 3 ? 0 : 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-[#1a0f08] flex items-center justify-center overflow-hidden"
    >
      {/* Animated background blocks */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-16 h-16 border-2 border-yellow-400/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            initial={{ opacity: 0, scale: 0, rotate: 0 }}
            animate={{
              opacity: stage >= 1 ? [0, 0.3, 0] : 0,
              scale: stage >= 1 ? [0, 1, 0] : 0,
              rotate: stage >= 1 ? [0, 180, 360] : 0,
            }}
            transition={{
              duration: 2,
              delay: i * 0.05,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <motion.div
        animate={{
          scale: stage === 3 ? 0.3 : stage >= 2 ? 1 : 1.5,
          y: stage === 3 ? -300 : 0,
        }}
        transition={{ duration: 0.5, type: "spring" }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        {/* Logo with build animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotateY: -180 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotateY: 0,
          }}
          transition={{ duration: 1, type: "spring", stiffness: 200 }}
          className="relative"
        >
          {/* Glow effect */}
          <motion.div
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 blur-2xl bg-yellow-400/50 rounded-full"
          />
          
          {/* Logo */}
          <img 
            src={logo} 
            alt="Важива Logo" 
            className="h-40 w-40 object-contain relative z-10"
          />

          {/* Particle effects around logo */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-yellow-400 rounded-sm"
              style={{
                left: "50%",
                top: "50%",
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: stage >= 1 ? [0, 1, 0] : 0,
                scale: stage >= 1 ? [0, 1, 0] : 0,
                x: stage >= 1 ? Math.cos((i * Math.PI * 2) / 8) * 100 : 0,
                y: stage >= 1 ? Math.sin((i * Math.PI * 2) / 8) * 100 : 0,
              }}
              transition={{
                duration: 1.5,
                delay: 0.5 + i * 0.1,
                repeat: Infinity,
                repeatDelay: 0.5,
              }}
            />
          ))}
        </motion.div>

        {/* Text with typewriter effect */}
        {stage >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
            style={{ fontFamily: 'Minecraft, MinecraftRegular, monospace' }}
          >
            <motion.h1 
              className="text-5xl text-yellow-400 font-bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              ⲃⲁⲿυⲃⲁ
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-xl text-yellow-300 mt-2"
            >
              Завантаження світу...
            </motion.p>
            
            {/* Loading bar */}
            <motion.div className="w-64 h-2 bg-[#2a1810] border-2 border-yellow-400 rounded-full mt-4 overflow-hidden">
              <motion.div
                className="h-full bg-yellow-400"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "linear" }}
              />
            </motion.div>
          </motion.div>
        )}
      </motion.div>

      {/* Corner decorations */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-24 h-24 border-4 border-yellow-400"
          style={{
            left: i % 2 === 0 ? "5%" : "auto",
            right: i % 2 === 1 ? "5%" : "auto",
            top: i < 2 ? "5%" : "auto",
            bottom: i >= 2 ? "5%" : "auto",
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: stage >= 1 ? 0.3 : 0,
            scale: stage >= 1 ? 1 : 0,
            rotate: stage >= 1 ? [0, 90, 180, 270, 360] : 0,
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </motion.div>
  );
}