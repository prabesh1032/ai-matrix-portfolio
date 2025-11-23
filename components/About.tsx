import React from 'react';
import { motion } from 'framer-motion';
import { User, Cpu } from 'lucide-react';
import { staggerContainer, fadeInUp } from '../utils/animations';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-cyber-black relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="space-y-8"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-orbitron text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple neon-text">
            <span className="text-white">&lt;</span> IDENTITY <span className="text-white">/&gt;</span>
          </motion.h2>

          {/* Message 1: User asks */}
          <motion.div variants={fadeInUp} className="flex justify-end mb-8">
            <div className="bg-cyber-dark border border-gray-700 rounded-l-xl rounded-tr-xl p-4 max-w-lg shadow-[0_0_10px_rgba(255,255,255,0.1)] mr-4">
              <p className="text-gray-300 font-sans">Who are you and what do you do?</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center border border-gray-500">
              <User className="text-white w-6 h-6" />
            </div>
          </motion.div>

          {/* Message 2: Bot answers */}
          <motion.div variants={fadeInUp} className="flex justify-start mb-8">
            <div className="w-10 h-10 rounded-full bg-cyber-blue/20 flex items-center justify-center border border-cyber-blue mr-4 shadow-[0_0_15px_#00BFFF]">
              <Cpu className="text-cyber-blue w-6 h-6" />
            </div>
            <div className="bg-cyber-blue/10 border border-cyber-blue/30 rounded-r-xl rounded-tl-xl p-6 max-w-2xl shadow-[0_0_15px_rgba(0,191,255,0.1)] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyber-blue/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <p className="text-cyber-blue font-orbitron text-sm mb-2 opacity-70">SYSTEM RESPONSE:</p>
              <p className="text-gray-200 leading-relaxed font-sans">
                I am a passionate Senior Frontend Engineer obsessed with creating immersive digital experiences. 
                My core functions involve blending clean code with futuristic design to build scalable, high-performance web applications.
                I specialize in React ecosystems, generative AI integration, and cutting-edge UI/UX.
              </p>
            </div>
          </motion.div>

           {/* Message 3: User asks */}
           <motion.div variants={fadeInUp} className="flex justify-end mb-8">
            <div className="bg-cyber-dark border border-gray-700 rounded-l-xl rounded-tr-xl p-4 max-w-lg shadow-[0_0_10px_rgba(255,255,255,0.1)] mr-4">
              <p className="text-gray-300 font-sans">What drives you?</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center border border-gray-500">
              <User className="text-white w-6 h-6" />
            </div>
          </motion.div>

           {/* Message 4: Bot answers */}
           <motion.div variants={fadeInUp} className="flex justify-start">
            <div className="w-10 h-10 rounded-full bg-cyber-blue/20 flex items-center justify-center border border-cyber-blue mr-4 shadow-[0_0_15px_#00BFFF]">
              <Cpu className="text-cyber-blue w-6 h-6" />
            </div>
            <div className="bg-cyber-blue/10 border border-cyber-blue/30 rounded-r-xl rounded-tl-xl p-6 max-w-2xl shadow-[0_0_15px_rgba(0,191,255,0.1)] relative">
              <p className="text-cyber-blue font-orbitron text-sm mb-2 opacity-70">SYSTEM RESPONSE:</p>
              <p className="text-gray-200 leading-relaxed font-sans">
                Innovation. I constantly update my neural networks with the latest tech stacks. 
                Whether it's optimizing rendering performance or integrating the latest Gemini models, I thrive on solving complex problems.
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default About;
