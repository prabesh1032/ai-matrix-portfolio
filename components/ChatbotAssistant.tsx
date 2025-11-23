import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Minimize2 } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { Message } from '../types';
import { botMessageVariant, userMessageVariant } from '../utils/animations';

const ChatbotAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      text: "Greetings. I am MatrixBot. Ask me anything about this developer's work.",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const responseText = await sendMessageToGemini(userMsg.text);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-cyber-blue text-cyber-black rounded-full shadow-[0_0_20px_#00BFFF] flex items-center justify-center z-50 border-2 border-white/20"
        >
          <Bot className="w-8 h-8" />
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              height: isMinimized ? 'auto' : '500px'
            }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className={`fixed bottom-6 right-6 w-80 md:w-96 bg-cyber-black/95 backdrop-blur-xl border border-cyber-blue/50 rounded-2xl shadow-[0_0_40px_rgba(0,191,255,0.2)] z-50 flex flex-col overflow-hidden transition-all duration-300`}
          >
            {/* Header */}
            <div className="bg-cyber-blue/10 p-4 border-b border-cyber-blue/20 flex justify-between items-center cursor-pointer" onClick={() => setIsMinimized(!isMinimized)}>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="font-orbitron text-sm text-cyber-blue font-bold tracking-wider">MATRIX ASSISTANT</span>
              </div>
              <div className="flex space-x-2 text-cyber-blue">
                <button onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }} className="hover:text-white">
                  <Minimize2 size={16} />
                </button>
                <button onClick={() => setIsOpen(false)} className="hover:text-white">
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Body */}
            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-cyber-blue/30">
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      variants={msg.sender === 'bot' ? botMessageVariant : userMessageVariant}
                      initial="hidden"
                      animate="visible"
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex items-start max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${msg.sender === 'user' ? 'bg-cyber-purple/20 border-cyber-purple ml-2' : 'bg-cyber-blue/20 border-cyber-blue mr-2'}`}>
                          {msg.sender === 'user' ? <User size={14} className="text-cyber-purple" /> : <Bot size={14} className="text-cyber-blue" />}
                        </div>
                        <div className={`p-3 rounded-lg text-sm font-sans leading-relaxed ${
                          msg.sender === 'user' 
                            ? 'bg-cyber-purple/10 border border-cyber-purple/30 text-gray-200 rounded-tr-none' 
                            : 'bg-cyber-blue/10 border border-cyber-blue/30 text-gray-200 rounded-tl-none'
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  {isTyping && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                       <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border bg-cyber-blue/20 border-cyber-blue mr-2">
                          <Bot size={14} className="text-cyber-blue" />
                        </div>
                        <div className="bg-cyber-blue/10 border border-cyber-blue/30 px-4 py-3 rounded-lg rounded-tl-none">
                          <div className="flex space-x-1">
                            <div className="w-1.5 h-1.5 bg-cyber-blue rounded-full animate-bounce"></div>
                            <div className="w-1.5 h-1.5 bg-cyber-blue rounded-full animate-bounce delay-75"></div>
                            <div className="w-1.5 h-1.5 bg-cyber-blue rounded-full animate-bounce delay-150"></div>
                          </div>
                        </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Footer */}
                <div className="p-3 border-t border-cyber-blue/20 bg-cyber-black/50">
                  <div className="flex items-center bg-black/40 border border-gray-700 rounded-lg pr-2 focus-within:border-cyber-blue focus-within:ring-1 focus-within:ring-cyber-blue transition-all">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask protocol..."
                      className="flex-1 bg-transparent border-none text-gray-200 text-sm p-3 focus:outline-none placeholder-gray-600"
                    />
                    <button 
                      onClick={handleSend}
                      disabled={!inputValue.trim()}
                      className="text-cyber-blue hover:text-white disabled:text-gray-600 transition-colors p-1"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatbotAssistant;
