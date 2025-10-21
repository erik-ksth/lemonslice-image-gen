'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import BottomBar from '@/components/BottomBar';
import GenerateForm from '@/components/GenerateForm';

const prompts = [
  "A serene mountain landscape at sunset with crystal clear lake reflections",
  "A futuristic city skyline with neon lights reflecting on wet streets",
  "A magical forest with glowing mushrooms and ethereal mist",
  "A vintage car on a winding mountain road at golden hour",
  "An abstract digital artwork with flowing organic shapes in deep blues"
];

export default function Page() {
  const [currentText, setCurrentText] = useState('');
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    let index = 0;
    const currentPrompt = prompts[currentPromptIndex];

    const timer = setInterval(() => {
      if (index <= currentPrompt.length) {
        setCurrentText(currentPrompt.slice(0, index));
        index++;
      } else {
        // Wait a bit, then move to next prompt
        setTimeout(() => {
          setCurrentText('');
          setCurrentPromptIndex((prev) => (prev + 1) % prompts.length);
          index = 0;
        }, 2000);
      }
    }, 50);

    return () => clearInterval(timer);
  }, [currentPromptIndex]);

  const handleGenerateClick = () => {
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
  };

  const handleImagesGenerated = (imageUrls: string[]) => {
    setGeneratedImages(imageUrls);
    setCurrentImageIndex(0);
    setIsFormOpen(false);
    setIsGenerating(false);
  };

  const handleNextImage = () => {
    setCurrentImageIndex(prev => (prev + 1) % generatedImages.length);
  };

  const handleGenerateStart = () => {
    setIsGenerating(true);
  };

  return (
    <div className="min-h-screen bg-black" onClick={isFormOpen ? handleFormClose : undefined}>
      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center p-6 pb-24">
        {generatedImages.length > 0 ? (
          <div className="flex flex-col items-center gap-6">
            <Image
              src={generatedImages[currentImageIndex]}
              alt={`Generated image ${currentImageIndex + 1}`}
              width={800}
              height={600}
              className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
              unoptimized
            />
            <div className="flex gap-4">
              <button
                onClick={handleNextImage}
                className="px-6 py-3 bg-white text-black rounded-full hover:bg-gray-200 transition-colors duration-200 font-medium"
              >
                Next Image
              </button>
            </div>
          </div>
        ) : isGenerating ? (
          <div className="text-gray-400 text-sm leading-relaxed text-center">
            <div className="animate-spin w-8 h-8 border-2 border-gray-400 border-t-transparent rounded-full mx-auto mb-4"></div>
            Generating your image...
          </div>
        ) : (
          <div className="text-gray-400 text-sm leading-relaxed min-h-6 text-center">
            {currentText}
            <span className="animate-pulse">|</span>
          </div>
        )}
      </div>

      {/* Generate Form */}
      <GenerateForm
        isOpen={isFormOpen}
        onImagesGenerated={handleImagesGenerated}
        onGenerateStart={handleGenerateStart}
      />

      {/* Bottom Bar */}
      <BottomBar onGenerateClick={handleGenerateClick} />
    </div>
  );
}