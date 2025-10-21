'use client';

import { useState } from 'react';
import { IconSparkles } from '@tabler/icons-react';
import { imageGen } from '@/services/imageGen';

interface GenerateFormProps {
     isOpen: boolean;
     onImagesGenerated: (imageUrls: string[]) => void;
     onGenerateStart: () => void;
}

export default function GenerateForm({ isOpen, onImagesGenerated, onGenerateStart }: GenerateFormProps) {
     const [inputValue, setInputValue] = useState('');
     const [isGenerating, setIsGenerating] = useState(false);

     const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          if (!inputValue.trim() || isGenerating) return;

          setIsGenerating(true);
          onGenerateStart();

          try {
               console.log('Form submitted:', inputValue);
               const result = await imageGen(inputValue);
               console.log('Result:', result);

               // The result should contain the image URLs
               if (result && result.images && Array.isArray(result.images)) {
                    const imageUrls = result.images.map((img: { url: string }) => img.url).filter(Boolean);
                    if (imageUrls.length > 0) {
                         onImagesGenerated(imageUrls);
                         setIsGenerating(false);
                    } else {
                         console.error('No valid image URLs found in result:', result);
                         setIsGenerating(false);
                    }
               } else {
                    console.error('No images found in result:', result);
                    setIsGenerating(false);
               }
          } catch (error) {
               console.error('Error generating image:', error);
               setIsGenerating(false);
          }
     };

     const handleClick = (e: React.MouseEvent) => {
          e.stopPropagation();
     };

     return (
          <div
               className={`fixed bottom-0 left-0 right-0 bg-black border-t border-none p-4 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-y-0' : 'translate-y-full'
                    }`}
               style={{ transform: isOpen ? 'translateY(-100px)' : 'translateY(100%)' }}
               onClick={handleClick}
          >
               <div className="max-w-md mx-auto">
                    <form onSubmit={handleSubmit} className="flex items-center gap-3 bg-gray-900 rounded-full p-2">
                         <div className="flex-1">
                              <input
                                   type="text"
                                   placeholder="Describe your image..."
                                   value={inputValue}
                                   onChange={(e) => setInputValue(e.target.value)}
                                   className="w-full px-4 py-3 bg-transparent rounded-full focus:outline-none focus:border-none text-white placeholder-gray-400"
                                   style={{ border: 'none', outline: 'none' }}
                                   maxLength={500}
                              />
                         </div>
                         <button
                              type="submit"
                              disabled={isGenerating || !inputValue.trim()}
                              className={`p-3 rounded-full transition-colors duration-200 shadow-lg shadow-black ${isGenerating || !inputValue.trim()
                                   ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                   : 'bg-white text-black hover:bg-gray-200'
                                   }`}
                         >
                              {isGenerating ? (
                                   <div className="animate-spin w-7 h-7 border-2 border-gray-400 border-t-transparent rounded-full"></div>
                              ) : (
                                   <IconSparkles className="w-7 h-7" />
                              )}
                         </button>
                    </form>
               </div>
          </div>
     );
}