import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  rotateIntensity?: number; // Maximum rotation in degrees
  translateIntensity?: number; // Maximum translation offset
}

export default function TiltCard({
  children,
  className = "",
  delay = 0,
  rotateIntensity = 8,
  translateIntensity = 12
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Normalized motion values from 0 to 1 for precise mapping
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // Configure high-fidelity spring settings for zero jitter and supreme fluid feel
  const springX = useSpring(mouseX, { stiffness: 90, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 22 });

  // Transformed angles and coordinates
  const rotateX = useTransform(springY, [0, 1], [rotateIntensity, -rotateIntensity]);
  const rotateY = useTransform(springX, [0, 1], [-rotateIntensity, rotateIntensity]);
  const translateX = useTransform(springX, [0, 1], [-translateIntensity, translateIntensity]);
  const translateY = useTransform(springY, [0, 1], [-translateIntensity, translateIntensity]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalized position relative to active dimensions
    const currentX = (e.clientX - rect.left) / width;
    const currentY = (e.clientY - rect.top) / height;
    
    mouseX.set(currentX);
    mouseY.set(currentY);
  };

  const handleMouseLeave = () => {
    // Reset to mid-point origin instantly but animate with springs
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1.2,
        delay: delay,
        ease: [0.16, 1, 0.3, 1] // Custom ease-out
      }}
      style={{
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
        x: translateX,
        y: translateY,
      }}
      className={`perspective-1000 ${className}`}
      id="tilt-card-wrapper"
    >
      <div 
        style={{ transform: "translateZ(40px)" }} 
        className="h-full w-full transform-gpu"
      >
        {children}
      </div>
    </motion.div>
  );
}
