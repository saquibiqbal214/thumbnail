
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800/50 border-t border-gray-700 mt-12">
      <div className="container mx-auto px-4 py-4 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} AI Thumbnail Generator. Powered by Google Gemini.</p>
      </div>
    </footer>
  );
};

export default Footer;
