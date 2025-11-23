import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Cpu, Database, ChevronRight } from 'lucide-react';
import { float } from '../utils/animations';

const AIChatHero: React.FC = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [typingIndex, setTypingIndex] = useState(0);
  const phrases = [
    "INITIALIZING NEURAL LINK...",
    "LOADING CREATIVE MODULES...",
    "ACCESSING PORTFOLIO DATA...",
    "SYSTEM ONLINE."
  ];
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    const handleTyping = () => {
      const currentPhrase = phrases[currentPhraseIndex];
      
      if (!isDeleting) {
        setDisplayedText(currentPhrase.substring(0, typingIndex + 1));
        setTypingIndex(prev => prev + 1);

        if (typingIndex === currentPhrase.length) {
          if (currentPhraseIndex === phrases.length - 1) return; // Stop at last phrase
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setDisplayedText(currentPhrase.substring(0, typingIndex - 1));
        setTypingIndex(prev => prev - 1);

        if (typingIndex === 0) {
          setIsDeleting(false);
          setCurrentPhraseIndex(prev => prev + 1);
        }
      }
    };

    const speed = isDeleting ? 30 : 50;
    const timer = setTimeout(handleTyping, speed);

    return () => clearTimeout(timer);
  }, [typingIndex, isDeleting, currentPhraseIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Dynamic Background Image */}
      <div 
        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop")' }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-black via-cyber-black/80 to-cyber-black z-0"></div>
      
      {/* Animated Matrix Grid Overlay */}
      <div className="absolute inset-0 bg-matrix-grid bg-[length:50px_50px] opacity-20 pointer-events-none z-0"></div>
      
      {/* Scanline Effect */}
      <div className="scanline"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-block px-3 py-1 border border-cyber-blue/30 rounded-full bg-cyber-blue/5 backdrop-blur-sm mb-4">
            <span className="flex items-center text-xs font-mono text-cyber-blue tracking-wider">
              <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse mr-2"></span>
              AVAILABILITY: ONLINE
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-orbitron font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-blue to-cyber-purple glitch" data-text="MATRIX ARCHITECT">
            MATRIX ARCHITECT
          </h1>
          
          <div className="h-16 flex items-center">
            <p className="font-mono text-cyber-green text-lg md:text-xl">
              {'> '}{displayedText}<span className="animate-pulse">_</span>
            </p>
          </div>

          <p className="text-gray-400 text-lg max-w-lg leading-relaxed font-sans">
            Crafting immersive digital realities with next-gen code. 
            Specialized in React ecosystems, generative AI integration, 
            and futuristic UI/UX design.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#projects" className="group relative px-8 py-3 bg-cyber-blue text-cyber-black font-bold font-orbitron rounded overflow-hidden">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative flex items-center">
                VIEW PROTOCOLS <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a href="#contact" className="group px-8 py-3 bg-transparent border border-cyber-purple text-cyber-purple font-bold font-orbitron rounded hover:bg-cyber-purple/10 transition-all hover:shadow-[0_0_15px_#9D4EDD]">
              INITIATE CONTACT
            </a>
          </div>

          <div className="flex items-center gap-6 pt-8 border-t border-gray-800/50">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white font-orbitron">5+</span>
              <span className="text-xs text-gray-500 font-mono">YEARS EXP</span>
            </div>
            <div className="w-px h-8 bg-gray-800"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white font-orbitron">50+</span>
              <span className="text-xs text-gray-500 font-mono">PROJECTS</span>
            </div>
            <div className="w-px h-8 bg-gray-800"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white font-orbitron">100%</span>
              <span className="text-xs text-gray-500 font-mono">DEPLOYMENT</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Holographic/3D Element */}
        <motion.div 
          variants={float}
          initial="hidden"
          animate="visible"
          className="relative hidden lg:block"
        >
          <div className="relative w-[500px] h-[500px] mx-auto">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyber-blue/20 rounded-full blur-[80px]"></div>
            
            {/* Orbiting Rings */}
            <div className="absolute inset-0 border border-cyber-blue/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-10 border border-cyber-purple/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
            
            {/* Central Holographic Card Stack */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-black/60 backdrop-blur-md border border-cyber-blue/50 rounded-xl transform rotate-[-6deg] z-10 shadow-[0_0_30px_rgba(0,191,255,0.3)] flex flex-col items-center justify-center p-6 text-center group hover:rotate-0 transition-transform duration-500">
               <div className="w-20 h-20 bg-cyber-blue/10 rounded-full flex items-center justify-center mb-4 border border-cyber-blue group-hover:scale-110 transition-transform">
                 <Cpu className="w-10 h-10 text-cyber-blue" />
               </div>
               <h3 className="text-xl font-orbitron text-white mb-2">AI CORE</h3>
               <p className="text-xs text-gray-400 font-mono">Neural network integration active. Learning capacity at 99.9%.</p>
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-cyber-dark/80 backdrop-blur-md border border-cyber-purple/50 rounded-xl transform rotate-[6deg] z-0 shadow-[0_0_30px_rgba(157,78,221,0.3)] translate-x-12 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 bg-cyber-purple/10 rounded-full flex items-center justify-center mb-4 border border-cyber-purple">
                 <Database className="w-8 h-8 text-cyber-purple" />
               </div>
               <h3 className="text-lg font-orbitron text-white mb-2">DATA SYNC</h3>
               <p className="text-xs text-gray-400 font-mono">Real-time pipeline established.</p>
            </div>
            
             {/* Floating Code Snippets */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
               className="absolute -right-4 top-20 bg-black/80 border border-cyber-green/50 p-2 rounded text-xs font-mono text-cyber-green"
             >
                &lt;System status="ready" /&gt;
             </motion.div>
             <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
               className="absolute -left-8 bottom-32 bg-black/80 border border-cyber-blue/50 p-2 rounded text-xs font-mono text-cyber-blue"
             >
                import {'{ Future }'} from 'now';
             </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIChatHero;