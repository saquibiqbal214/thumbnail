
import React from 'react';
import SpinnerIcon from './icons/SpinnerIcon';
import DownloadIcon from './icons/DownloadIcon';

interface ThumbnailDisplayProps {
  isLoading: boolean;
  image: string | null;
  error: string | null;
}

const ThumbnailDisplay: React.FC<ThumbnailDisplayProps> = ({ isLoading, image, error }) => {
  const handleDownload = () => {
    if (image) {
      const link = document.createElement('a');
      link.href = image;
      link.download = 'ai-thumbnail.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  
  if (isLoading) {
    return (
      <div className="text-center text-gray-400">
        <SpinnerIcon className="w-12 h-12 mx-auto animate-spin text-indigo-400" />
        <p className="mt-4 font-semibold">Crafting your thumbnail...</p>
        <p className="text-sm">This can take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full aspect-video bg-red-900/20 border-2 border-dashed border-red-500 rounded-lg flex flex-col items-center justify-center text-center p-4">
        <p className="font-bold text-red-400">Generation Failed</p>
        <p className="text-sm text-red-300 mt-2">{error}</p>
      </div>
    );
  }

  if (image) {
    return (
      <div className="w-full aspect-video rounded-lg overflow-hidden relative group shadow-2xl">
        <img src={image} alt="Generated Thumbnail" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button
                onClick={handleDownload}
                className="flex items-center bg-white/20 backdrop-blur-sm text-white font-bold py-3 px-6 rounded-md hover:bg-white/30 transition-all transform group-hover:scale-100 scale-90 duration-300"
            >
                <DownloadIcon className="w-5 h-5 mr-2" />
                Download
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full aspect-video bg-gray-700/50 border-2 border-dashed border-gray-600 rounded-lg flex flex-col items-center justify-center text-center p-4">
      <p className="font-semibold text-gray-400">Your generated thumbnail will appear here</p>
      <p className="text-sm text-gray-500 mt-1">Fill out the form to get started</p>
    </div>
  );
};

export default ThumbnailDisplay;
