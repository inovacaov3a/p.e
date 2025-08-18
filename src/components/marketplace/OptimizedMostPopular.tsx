import React from 'react';
import { TrendingUp } from 'lucide-react';
import { EmblaCarousel } from '@/components/ui/embla-carousel';
import { OptimizedPromptCard } from './OptimizedPromptCard';
import { PromptCard as PromptCardType } from '@/types/marketplace';

interface OptimizedMostPopularProps {
  prompts: PromptCardType[];
}

export const OptimizedMostPopular: React.FC<OptimizedMostPopularProps> = ({ prompts }) => {
  const slides = prompts.map((prompt) => (
    <OptimizedPromptCard
      key={prompt.id}
      prompt={prompt}
      className="w-[320px]"
      onClick={() => {
        // TODO: Navigate to prompt detail page
        console.log("Navigate to prompt:", prompt.id);
      }}
    />
  ));

  return (
    <section className="h-section-popular py-8">
      <div className="max-w-[1400px] mx-auto px-4 h-full flex flex-col">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold text-foreground">Most Popular</h2>
          <TrendingUp className="h-6 w-6 text-primary" />
        </div>

        {/* Horizontal Scroll Container - Trackpad/Mouse Wheel Support */}
        <div 
          className="flex-1 overflow-x-auto overflow-y-hidden scrollbar-hide"
          style={{
            scrollBehavior: 'smooth',
            WebkitOverflowScrolling: 'touch'
          }}
          onWheel={(e) => {
            // Enable horizontal scroll with trackpad/mouse wheel
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
            e.preventDefault();
            e.currentTarget.scrollLeft += e.deltaY;
          }}
        >
          <div className="flex gap-4 h-full" style={{ width: 'max-content' }}>
            {slides.map((slide, index) => (
              <div key={index} className="flex-shrink-0">
                {slide}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};