import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { experiences } from '../data';
import { fadeInUp, staggerContainer } from '../utils/animations';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-cyber-dark relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-orbitron text-center mb-16 neon-text">
            EXECUTION <span className="text-cyber-blue">LOGS</span>
          </motion.h2>

          <div className="relative border-l-2 border-cyber-blue/30 ml-4 md:ml-10 space-y-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={exp.id} 
                variants={fadeInUp}
                className="relative pl-8 md:pl-12"
              >
                {/* Node on timeline */}
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyber-black border-2 border-cyber-blue shadow-[0_0_10px_#00BFFF]"></div>
                
                <div className="bg-cyber-black/50 border border-gray-800 p-6 rounded-lg hover:border-cyber-blue/50 transition-colors duration-300 shadow-lg relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Briefcase size={64} />
                  </div>
                  
                  <span className="inline-block px-3 py-1 bg-cyber-blue/10 text-cyber-blue text-xs font-mono rounded mb-2 border border-cyber-blue/20">
                    {exp.period}
                  </span>
                  
                  <h3 className="text-xl font-orbitron text-white">{exp.role}</h3>
                  <h4 className="text-lg text-cyber-purple font-medium mb-3">{exp.company}</h4>
                  
                  <p className="text-gray-400 font-sans leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
