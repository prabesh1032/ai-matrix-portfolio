import { Variants } from 'framer-motion';

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export const glowHover: Variants = {
  rest: { scale: 1, boxShadow: "0 0 0px rgba(0, 191, 255, 0)" },
  hover: { 
    scale: 1.02, 
    boxShadow: "0 0 20px rgba(0, 191, 255, 0.4)",
    borderColor: "rgba(0, 191, 255, 0.8)",
    transition: { duration: 0.3 }
  }
};

export const botMessageVariant: Variants = {
  hidden: { opacity: 0, x: -20, scale: 0.9 },
  visible: { 
    opacity: 1, 
    x: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 120 } 
  }
};

export const userMessageVariant: Variants = {
  hidden: { opacity: 0, x: 20, scale: 0.9 },
  visible: { 
    opacity: 1, 
    x: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 120 } 
  }
};

export const float: Variants = {
  hidden: { y: 0 },
  visible: {
    y: [-20, 20, -20],
    rotate: [0, 5, -5, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};