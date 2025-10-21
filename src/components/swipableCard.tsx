'use client';

import { useState } from 'react';

interface SwipableCardProps {
     children: React.ReactNode;
     onSwipe?: (direction: 'left' | 'right') => void;
     swipeThreshold?: number;
     stackIndex: number;
     totalCards: number;
}

export default function SwipableCard({
     children,
     onSwipe,
     swipeThreshold = 100,
     stackIndex = 0,
     totalCards
}: SwipableCardProps) {
     const [isDragging, setIsDragging] = useState(false);
     const [startX, setStartX] = useState(0);
     const [translateX, setTranslateX] = useState(0);
     const [rotation, setRotation] = useState(0);

     const handleStart = (clientX: number) => {
          setIsDragging(true);
          setStartX(clientX);
          setRotation(0);
     };

     const handleMove = (clientX: number) => {
          if (!isDragging) return;

          const deltaX = clientX - startX;
          setTranslateX(deltaX);
          setRotation((deltaX / window.innerWidth) * 15); // Max 15 degrees
     };

     const handleEnd = () => {
          if (!isDragging) return;

          setIsDragging(false);
          const deltaX = translateX;

          if (Math.abs(deltaX) > swipeThreshold) {
               onSwipe?.(deltaX > 0 ? 'right' : 'left');

               // Animate off screen
               setTranslateX(deltaX > 0 ? window.innerWidth : -window.innerWidth);
               setRotation(deltaX > 0 ? 15 : -15);

               // Reset after animation
               setTimeout(() => {
                    setTranslateX(0);
                    setRotation(0);
               }, 300);
          } else {
               // Snap back
               setTranslateX(0);
               setRotation(0);
          }
     };

     const isTopCard = stackIndex === 0;
     const offsetY = stackIndex * 4;
     const offsetX = stackIndex * 2;

     return (
          <div
               className={`select-none transition-transform duration-300 ease-out ${isTopCard ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                    }`}
               style={{
                    transform: `translateX(${translateX + offsetX}px) translateY(${offsetY}px) rotate(${rotation}deg)`,
                    zIndex: totalCards - stackIndex,
                    position: 'absolute',
                    inset: 0,
               }}
               onMouseDown={isTopCard ? (e) => { e.preventDefault(); handleStart(e.clientX); } : undefined}
               onMouseMove={isTopCard ? (e) => handleMove(e.clientX) : undefined}
               onMouseUp={isTopCard ? handleEnd : undefined}
               onMouseLeave={isTopCard ? handleEnd : undefined}
               onTouchStart={isTopCard ? (e) => handleStart(e.touches[0].clientX) : undefined}
               onTouchMove={isTopCard ? (e) => handleMove(e.touches[0].clientX) : undefined}
               onTouchEnd={isTopCard ? handleEnd : undefined}
          >
               {children}
          </div>
     );
}