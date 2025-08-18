import React from 'react';
import { Crown } from 'lucide-react';
import { EmblaCarousel } from '@/components/ui/embla-carousel';
import { OptimizedCreatorCard } from './OptimizedCreatorCard';

interface Creator {
  id: string;
  name: string;
  avatar: string;
  followers: number;
  totalSales: number;
  badge?: string;
}

interface OptimizedTopCreatorsProps {
  creators: Creator[];
}

export const OptimizedTopCreators: React.FC<OptimizedTopCreatorsProps> = ({ creators }) => {
  return (
    <section className="h-section-creators py-6 bg-muted/20">
      <div className="max-w-[1400px] mx-auto px-4 h-full flex flex-col">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold text-foreground">Top Creators</h2>
          <Crown className="h-6 w-6 text-primary" />
        </div>

        {/* Fixed Width Grid - No Carousel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {creators.map((creator) => (
            <OptimizedCreatorCard
              key={creator.id}
              creator={creator}
              className="w-full"
              onClick={() => {
                // TODO: Navigate to creator profile
                console.log("Navigate to creator:", creator.id);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};