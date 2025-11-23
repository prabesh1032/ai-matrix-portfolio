import React from 'react';
import { Terminal } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-900 py-8 text-center">
      <div className="flex flex-col items-center justify-center">
        <Terminal className="text-gray-600 mb-4 w-6 h-6" />
        <p className="font-orbitron text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} AI Matrix Portfolio. All Systems Nominal.
        </p>
        <p className="font-mono text-gray-700 text-xs mt-2">
          Built with React • Tailwind • Gemini API
        </p>
      </div>
    </footer>
  );
};

export default Footer;
