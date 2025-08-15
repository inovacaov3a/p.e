import { CreatorCard } from "./CreatorCard";
import { HorizontalCarousel } from "@/components/ui/carousel";
import { Creator } from "@/types/marketplace";
import { Crown } from "lucide-react";

interface TopCreatorsProps {
  creators: Creator[];
}

export const TopCreators: React.FC<TopCreatorsProps> = ({ creators }) => {
  return (
    <section className="py-16 bg-surface">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-8">
          <h2 className="text-3xl font-bold text-primary">Top Creators</h2>
          <Crown className="h-6 w-6 text-primary" />
        </div>

        {/* Horizontal Carousel */}
        <HorizontalCarousel className="mb-8">
          {creators.map((creator) => (
            <CreatorCard
              key={creator.id}
              creator={creator}
              onClick={() => {
                // TODO: Navigate to creator profile page
                console.log("Navigate to creator:", creator.id);
              }}
            />
          ))}
        </HorizontalCarousel>
      </div>
    </section>
  );
};