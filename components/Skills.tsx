import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data';
import { glowHover, fadeInUp, staggerContainer } from '../utils/animations';

const Skills: React.FC = () => {
  const categories = ['frontend', 'backend', 'ai', 'tools'];

  return (
    <section id="skills" className="py-20 bg-matrix-grid bg-[length:40px_40px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-orbitron text-center mb-16 neon-text">
            <span className="text-cyber-green">SYSTEM</span> CAPABILITIES
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <motion.div key={category} variants={fadeInUp} className="space-y-4">
                <h3 className="text-xl font-orbitron text-cyber-blue uppercase tracking-widest border-b border-cyber-blue/30 pb-2 mb-4">
                  {category}
                </h3>
                <div className="space-y-4">
                  {skills.filter(s => s.category === category).map((skill) => (
                    <motion.div 
                      key={skill.name}
                      variants={glowHover}
                      initial="rest"
                      whileHover="hover"
                      className="bg-cyber-dark/80 p-4 border border-gray-800 rounded relative overflow-hidden group"
                    >
                      <div className="flex justify-between items-center mb-2 z-10 relative">
                        <span className="text-gray-200 font-sans font-medium">{skill.name}</span>
                        <span className="text-cyber-green font-mono text-xs">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className={`h-full ${category === 'ai' ? 'bg-cyber-purple' : 'bg-cyber-blue'} shadow-[0_0_10px_currentColor]`}
                        />
                      </div>
                      <div className="absolute inset-0 bg-cyber-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
