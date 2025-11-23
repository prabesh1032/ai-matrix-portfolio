import React from 'react';
import Navbar from './components/Navbar';
import AIChatHero from './components/AIChatHero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatbotAssistant from './components/ChatbotAssistant';

function App() {
  return (
    <div className="bg-cyber-black min-h-screen text-white font-sans selection:bg-cyber-blue/30 selection:text-white overflow-x-hidden">
      <Navbar />
      
      <main>
        <AIChatHero />
        <About />
        <Skills />
        <Projects />
        <Testimonials />
        <Experience />
        <Contact />
      </main>

      <Footer />
      <ChatbotAssistant />
    </div>
  );
}

export default App;