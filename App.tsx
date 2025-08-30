
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ThumbnailForm from './components/ThumbnailForm';
import ThumbnailDisplay from './components/ThumbnailDisplay';
import Footer from './components/Footer';
import { generateThumbnail } from './services/geminiService';
import type { ThumbnailOptions } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateThumbnail = useCallback(async (options: ThumbnailOptions) => {
    setIsLoading(true);
    setGeneratedImage(null);
    setError(null);
    try {
      const imageB64 = await generateThumbnail(options);
      setGeneratedImage(`data:image/png;base64,${imageB64}`);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold mb-4 text-gray-200">1. Describe your Thumbnail</h2>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex-grow">
              <ThumbnailForm onGenerate={handleGenerateThumbnail} isLoading={isLoading} />
            </div>
          </div>
          <div className="flex flex-col">
             <h2 className="text-2xl font-bold mb-4 text-gray-200">2. Get your Result</h2>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex-grow flex items-center justify-center min-h-[360px] lg:min-h-0">
               <ThumbnailDisplay 
                isLoading={isLoading} 
                image={generatedImage} 
                error={error} 
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
