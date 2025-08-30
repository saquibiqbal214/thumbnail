
import React, { useState } from 'react';
import type { ThumbnailOptions } from '../types';
import SparklesIcon from './icons/SparklesIcon';

interface ThumbnailFormProps {
  onGenerate: (options: ThumbnailOptions) => void;
  isLoading: boolean;
}

const styleOptions = [
  "Vibrant & Energetic",
  "Minimalist & Clean",
  "Cinematic & Dramatic",
  "Futuristic & Techy",
  "Friendly & Approachable",
  "Bold & Graphic",
];

const ThumbnailForm: React.FC<ThumbnailFormProps> = ({ onGenerate, isLoading }) => {
  const [topic, setTopic] = useState('');
  const [text, setText] = useState('');
  const [style, setStyle] = useState(styleOptions[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim() && text.trim()) {
      onGenerate({ topic, text, style });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 h-full flex flex-col">
      <div>
        <label htmlFor="topic" className="block text-sm font-medium text-gray-300 mb-2">
          Thumbnail Topic
        </label>
        <input
          type="text"
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., 'The Future of Artificial Intelligence'"
          className="w-full bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-md p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          required
        />
      </div>
      <div>
        <label htmlFor="text" className="block text-sm font-medium text-gray-300 mb-2">
          Text to Display
        </label>
        <input
          type="text"
          id="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g., 'AI REVOLUTION'"
          className="w-full bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-md p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          required
        />
      </div>
      <div>
        <label htmlFor="style" className="block text-sm font-medium text-gray-300 mb-2">
          Visual Style
        </label>
        <select
          id="style"
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          className="w-full bg-gray-700 text-white border border-gray-600 rounded-md p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition appearance-none"
          style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em' }}
        >
          {styleOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <div className="flex-grow"></div>
      <button
        type="submit"
        disabled={isLoading || !topic.trim() || !text.trim()}
        className="w-full flex items-center justify-center bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:from-purple-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
      >
        <SparklesIcon className="w-5 h-5 mr-2" />
        {isLoading ? 'Generating...' : 'Generate Thumbnail'}
      </button>
    </form>
  );
};

export default ThumbnailForm;
