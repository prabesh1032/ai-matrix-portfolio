import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../utils/animations';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 relative">
       {/* Background gradient */}
       <div className="absolute inset-0 bg-gradient-to-t from-black via-cyber-dark to-black opacity-80 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Info Side */}
          <motion.div variants={fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-orbitron mb-8 neon-text">
              ESTABLISH <span className="text-cyber-green">CONNECTION</span>
            </h2>
            <p className="text-gray-400 mb-8 font-sans leading-relaxed">
              Open to new alliances, freelance missions, and full-time deployments. 
              Signal me via the encrypted channel below or use standard protocol methods.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-4 bg-cyber-blue/5 border border-cyber-blue/20 rounded-lg hover:border-cyber-blue/50 transition-colors">
                <Mail className="text-cyber-blue" />
                <span className="text-gray-300 font-mono">dev.unit@example.com</span>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-cyber-green/5 border border-cyber-green/20 rounded-lg hover:border-cyber-green/50 transition-colors">
                <MapPin className="text-cyber-green" />
                <span className="text-gray-300 font-mono">San Francisco, CA (Grid 774)</span>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div variants={fadeInUp}>
            <form className="bg-cyber-dark/50 p-8 rounded-2xl border border-gray-800 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
              <div className="mb-6">
                <label htmlFor="name" className="block text-sm font-orbitron text-cyber-blue mb-2">USER ID</label>
                <input 
                  type="text" 
                  id="name"
                  className="w-full bg-black/40 border border-gray-700 rounded p-3 text-white focus:border-cyber-blue focus:shadow-[0_0_10px_rgba(0,191,255,0.3)] focus:outline-none transition-all"
                  placeholder="Enter Name"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-orbitron text-cyber-blue mb-2">EMAIL ADDRESS</label>
                <input 
                  type="email" 
                  id="email"
                  className="w-full bg-black/40 border border-gray-700 rounded p-3 text-white focus:border-cyber-blue focus:shadow-[0_0_10px_rgba(0,191,255,0.3)] focus:outline-none transition-all"
                  placeholder="Enter Email"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-orbitron text-cyber-blue mb-2">DATA PACKET</label>
                <textarea 
                  id="message"
                  rows={4}
                  className="w-full bg-black/40 border border-gray-700 rounded p-3 text-white focus:border-cyber-blue focus:shadow-[0_0_10px_rgba(0,191,255,0.3)] focus:outline-none transition-all"
                  placeholder="Type message..."
                ></textarea>
              </div>
              <button 
                type="button" 
                className="w-full py-3 bg-cyber-blue/10 hover:bg-cyber-blue/20 text-cyber-blue border border-cyber-blue font-orbitron rounded transition-all duration-300 flex items-center justify-center hover:shadow-[0_0_15px_#00BFFF]"
              >
                <Send className="w-4 h-4 mr-2" /> TRANSMIT
              </button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
