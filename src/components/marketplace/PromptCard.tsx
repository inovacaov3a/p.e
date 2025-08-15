import { Heart, Download } from "lucide-react";
import { PromptCard as PromptCardType } from "@/types/marketplace";
import { cn } from "@/lib/utils";

interface PromptCardProps {
  prompt: PromptCardType;
  className?: string;
  onClick?: () => void;
}

export const PromptCard: React.FC<PromptCardProps> = ({
  prompt,
  className,
  onClick,
}) => {
  return (
    <div
      className={cn(
        "group relative bg-card rounded-lg overflow-hidden shadow-card transition-all duration-300",
        "hover:shadow-card-hover hover:-translate-y-1 cursor-pointer",
        "border border-border/50",
        className
      )}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View prompt: ${prompt.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onClick?.();
        }
      }}
    >
      {/* Image */}
      <div className="aspect-square relative overflow-hidden">
        <img
          src={prompt.image}
          alt={prompt.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="text-center space-y-2">
            <p className="text-sm font-medium text-foreground">${prompt.price}</p>
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Heart className="h-3 w-3" />
                <span>{prompt.likes.toLocaleString()}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Download className="h-3 w-3" />
                <span>{prompt.downloads.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="font-medium text-sm text-foreground truncate mb-2">
          {prompt.title}
        </h3>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img
              src={prompt.creator.avatar}
              alt={prompt.creator.name}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-xs text-muted-foreground truncate">
              {prompt.creator.name}
            </span>
          </div>
          <span className="text-sm font-semibold text-primary">
            ${prompt.price}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mt-2">
          {prompt.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs bg-surface rounded text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};