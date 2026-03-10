'use client';

import React, { ReactNode, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
  delay?: number;
  fullHeight?: boolean;
}

export default function SectionWrapper({
  children,
  id,
  className = '',
  delay = 0,
  fullHeight = false,
}: SectionWrapperProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    once: false,  // Trigger animation every time section enters view
    amount: 0.2,  // Trigger when 20% of section is visible
  });

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`${fullHeight ? 'min-h-screen' : ''} ${className}`}
      initial={{
        opacity: 0,
        y: 60,
        filter: 'blur(10px)',
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
            }
          : {
              opacity: 0,
              y: 60,
              filter: 'blur(10px)',
            }
      }
      transition={{
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94], // Custom ease (smooth)
        delay: delay,
      }}
    >
      {children}
    </motion.section>
  );
}