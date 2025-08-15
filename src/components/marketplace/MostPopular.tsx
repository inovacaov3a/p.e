import { PromptCard } from "./PromptCard";
import { HorizontalCarousel } from "@/components/ui/carousel";
import { PromptCard as PromptCardType } from "@/types/marketplace";
import { TrendingUp } from "lucide-react";

interface MostPopularProps {
  prompts: PromptCardType[];
}

export const MostPopular: React.FC<MostPopularProps> = ({ prompts }) => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-8">
          <h2 className="text-3xl font-bold text-primary">Most Popular</h2>
          <TrendingUp className="h-6 w-6 text-primary" />
        </div>

        {/* Horizontal Carousel */}
        <HorizontalCarousel className="mb-8">
          {prompts.map((prompt) => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              className="min-w-[280px] flex-shrink-0"
              onClick={() => {
                // TODO: Navigate to prompt detail page
                console.log("Navigate to prompt:", prompt.id);
              }}
            />
          ))}
        </HorizontalCarousel>
      </div>
    </section>
  );
};