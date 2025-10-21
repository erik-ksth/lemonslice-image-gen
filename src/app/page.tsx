'use client';

import { useState } from 'react';
import Image from 'next/image';
import BottomBar from '@/components/BottomBar';
import GenerateForm from '@/components/GenerateForm';
import SwipableCard from '@/components/swipableCard';
import { Quantum } from 'ldrs/react'
import 'ldrs/react/Quantum.css'

export default function Page() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [visibleCards, setVisibleCards] = useState<string[]>([]);

  const handleGenerateClick = () => {
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
  };

  const handleImagesGenerated = (imageUrls: string[]) => {
    setGeneratedImages(imageUrls);
    setIsFormOpen(false);
    setIsGenerating(false);

    // Initialize visible cards with first 2 images (or all if less than 2)
    const initialCards = imageUrls.slice(0, Math.min(2, imageUrls.length));
    setVisibleCards(initialCards);
  };

  const handleGenerateStart = () => {
    setIsGenerating(true);
  };

  const handleSwipe = (direction: 'left' | 'right') => {
    console.log(`Swiped ${direction}`);

    // Remove the top card and add a new one from the remaining images
    setVisibleCards(prevCards => {
      const remainingImages = generatedImages.filter(img =>
        !prevCards.includes(img)
      );

      if (remainingImages.length === 0) {
        // If no more images, reset to original set
        return generatedImages.slice(0, Math.min(2, generatedImages.length));
      }

      // Remove top card and add next available image
      const newCards = prevCards.slice(1);
      const nextImage = remainingImages[0];
      newCards.push(nextImage);

      return newCards;
    });
  };

  return (
    <div className="min-h-screen bg-black overflow-hidden" onClick={isFormOpen ? handleFormClose : undefined}>
      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center">
        {isGenerating ? (
          <div className="flex flex-col gap-4 items-center justify-center text-gray-400 text-sm leading-relaxed text-center">
            <Quantum
              size="45"
              speed="1.75"
              color="white"
            />
            Generating your image...
          </div>
        ) : visibleCards.length > 0 ? (
          <div className="relative w-screen h-screen mx-auto">
            {visibleCards.map((imageUrl, index) => (
              <SwipableCard
                key={`${imageUrl}-${index}`}
                onSwipe={handleSwipe}
                stackIndex={index}
                totalCards={visibleCards.length}
              >
                <div className="w-screen h-screen bg-white shadow-lg overflow-hidden">
                  <div className="relative h-full">
                    <Image
                      src={imageUrl}
                      alt={`Generated image ${generatedImages.indexOf(imageUrl) + 1}`}
                      width={screen.width}
                      height={screen.height}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>
                </div>
              </SwipableCard>
            ))}
          </div>
        ) : (
          <div className="text-gray-400 text-sm leading-relaxed text-center">
            Generate some images to start swiping!
          </div>
        )}
      </div>

      {/* Generate Form */}
      <div className="relative z-50">
        <GenerateForm
          isOpen={isFormOpen}
          onImagesGenerated={handleImagesGenerated}
          onGenerateStart={handleGenerateStart}
        />
      </div>

      {/* Bottom Bar */}
      <div className="relative z-50">
        <BottomBar onGenerateClick={handleGenerateClick} />
      </div>
    </div>
  );
}