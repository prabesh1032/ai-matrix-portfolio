import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareQuote, Star } from 'lucide-react';
import { testimonials } from '../data';
import { staggerContainer, fadeInUp, glowHover } from '../utils/animations';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-cyber-black relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-blue/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-orbitron neon-text mb-4">
              USER <span className="text-cyber-green">ENDORSEMENTS</span>
            </h2>
            <div className="h-1 w-24 bg-cyber-green mx-auto rounded-full shadow-[0_0_10px_#1AFFA3]"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                className="relative"
              >
                <motion.div 
                  variants={glowHover}
                  initial="rest"
                  whileHover="hover"
                  className="bg-cyber-dark/60 border border-gray-800 p-8 rounded-xl relative overflow-hidden group backdrop-blur-sm"
                >
                  {/* Holographic sheen */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyber-blue/5 via-transparent to-cyber-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Quote Icon */}
                  <div className="absolute top-4 right-4 text-gray-800 group-hover:text-cyber-blue/20 transition-colors">
                    <MessageSquareQuote size={48} />
                  </div>

                  <div className="flex items-center space-x-4 mb-6 relative z-10">
                    <div className="relative">
                      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-cyber-blue/50 p-0.5">
                        <img src={item.avatar} alt={item.name} className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-300" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-cyber-black rounded-full flex items-center justify-center border border-cyber-green">
                         <div className="w-3 h-3 bg-cyber-green rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-white font-orbitron tracking-wide">{item.name}</h3>
                      <p className="text-cyber-blue text-xs font-mono">{item.role}</p>
                    </div>
                  </div>

                  <div className="relative z-10">
                     <div className="flex space-x-1 mb-3">
                       {[...Array(5)].map((_, i) => (
                         <Star key={i} size={14} className="text-cyber-green fill-cyber-green" />
                       ))}
                     </div>
                    <p className="text-gray-300 font-sans italic leading-relaxed">
                      "{item.text}"
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Stats Bar */}
          <motion.div variants={fadeInUp} className="mt-20 bg-cyber-dark/30 border border-gray-800 rounded-2xl p-8 backdrop-blur-md">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                   <h4 className="text-3xl font-orbitron text-white mb-2">500+</h4>
                   <p className="text-xs text-cyber-blue font-mono uppercase">Commits</p>
                </div>
                <div>
                   <h4 className="text-3xl font-orbitron text-white mb-2">99%</h4>
                   <p className="text-xs text-cyber-purple font-mono uppercase">Uptime</p>
                </div>
                <div>
                   <h4 className="text-3xl font-orbitron text-white mb-2">100+</h4>
                   <p className="text-xs text-cyber-green font-mono uppercase">Coffee</p>
                </div>
                 <div>
                   <h4 className="text-3xl font-orbitron text-white mb-2">24/7</h4>
                   <p className="text-xs text-gray-400 font-mono uppercase">Support</p>
                </div>
             </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;