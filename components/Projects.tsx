import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { projects } from '../data';
import { staggerContainer, fadeInUp } from '../utils/animations';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-cyber-black relative overflow-hidden">
      {/* Decorative blurred circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyber-purple/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyber-green/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-orbitron text-center mb-16 neon-text">
            DEPLOYED <span className="text-cyber-purple">PROTOCOLS</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="hologram-card rounded-xl group"
              >
                <div className="relative h-48 overflow-hidden rounded-t-xl">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-cyber-black/50 group-hover:bg-transparent transition-colors duration-300"></div>
                  <div className="absolute top-4 right-4 bg-cyber-black/80 backdrop-blur text-cyber-blue border border-cyber-blue/30 px-3 py-1 rounded text-xs font-mono">
                    v1.{project.id}.0
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-orbitron text-white mb-2 group-hover:text-cyber-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-mono text-cyber-green bg-cyber-green/10 px-2 py-1 rounded border border-cyber-green/20">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center border-t border-gray-800 pt-4">
                    <button className="flex items-center text-sm text-gray-300 hover:text-white transition-colors">
                      <Github className="w-4 h-4 mr-2" /> Code
                    </button>
                    <a href={project.link} className="flex items-center text-sm text-cyber-blue hover:text-cyber-purple transition-colors shadow-cyber-blue">
                      Live Demo <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
