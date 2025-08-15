import { useState } from "react";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PromptCard } from "./PromptCard";
import { Category, PromptCard as PromptCardType } from "@/types/marketplace";
import { cn } from "@/lib/utils";

interface ExploreProps {
  categories: Category[];
  featured: PromptCardType[];
}

export const Explore: React.FC<ExploreProps> = ({ categories, featured }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-primary">Explore</h2>
          <div className="opacity-50">
            <div className="text-sm text-muted-foreground">
              <span className="text-secondary font-semibold">PROMPT</span>
              <span className="text-primary font-semibold">EMPIRE</span>
            </div>
          </div>
        </div>

        {/* Search and Add Button */}
        <div className="flex gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-surface border-border"
            />
          </div>
          <Button className="bg-gradient-primary hover:shadow-glow-orange">
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Category Chips */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              className={cn(
                "whitespace-nowrap",
                selectedCategory === category.id
                  ? "bg-gradient-primary"
                  : "bg-surface hover:bg-surface-hover"
              )}
              onClick={() => {
                setSelectedCategory(
                  selectedCategory === category.id ? null : category.id
                );
              }}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {/* Repeat pattern to fill grid like in reference */}
          {Array.from({ length: 12 }, (_, index) => {
            const prompt = featured[index % featured.length];
            return (
              <PromptCard
                key={`${prompt.id}-${index}`}
                prompt={prompt}
                onClick={() => {
                  console.log("Navigate to prompt:", prompt.id);
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};