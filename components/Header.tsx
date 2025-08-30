
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
          AI Thumbnail Generator
        </h1>
        <p className="text-gray-400 mt-1">Craft compelling thumbnails that boost your clicks.</p>
      </div>
    </header>
  );
};

export default Header;
