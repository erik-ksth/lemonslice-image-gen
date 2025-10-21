'use client';

import { useState } from 'react';
import { IconHistory, IconPlus, IconSettings2 } from '@tabler/icons-react';

interface BottomBarProps {
     onGenerateClick: () => void;
}

export default function BottomBar({ onGenerateClick }: BottomBarProps) {
     return (
          <div className="fixed w-full bottom-0 left-0 right-0 bg-black border-t border-gray-800 p-4">
               <div className="flex items-center justify-evenly max-w-md mx-auto">
                    {/* History Button */}
                    <button className="p-3 text-gray-400 hover:text-white transition-colors duration-200">
                         <IconHistory className="w-8 h-8" />
                    </button>

                    {/* Generate Button */}
                    <button
                         onClick={onGenerateClick}
                         className="bg-white text-black rounded-full p-4 hover:bg-gray-200 transition-colors duration-200 shadow-lg -mt-20 relative z-10"
                    >
                         <IconPlus className="w-8 h-8" />
                    </button>

                    {/* Placeholder Button */}
                    <button className="p-3 text-gray-400 hover:text-white transition-colors duration-200">
                         <IconSettings2 className="w-8 h-8" />
                    </button>
               </div>
          </div>
     );
}