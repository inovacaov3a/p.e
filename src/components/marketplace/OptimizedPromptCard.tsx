import React from 'react';
import { Heart, Download, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { PromptCard as PromptCardType } from '@/types/marketplace';

interface OptimizedPromptCardProps {
  prompt: PromptCardType;
  className?: string;
  onClick?: () => void;
  lazy?: boolean;
}

export const OptimizedPromptCard: React.FC<OptimizedPromptCardProps> = ({
  prompt,
  className,
  onClick,
  lazy = true
}) => {
  return (
    <div 
      className={cn(
        "group relative bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer",
        "hover:-translate-y-1 hover:scale-[1.02]",
        className
      )}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={prompt.image}
          alt={prompt.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading={lazy ? "lazy" : "eager"}
        />
        
        {/* Overlay with stats */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
            <div className="flex items-center gap-4 text-white text-sm">
              <div className="flex items-center gap-1">
                <Heart className="h-4 w-4" />
                <span>{prompt.likes.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Download className="h-4 w-4" />
                <span>{prompt.downloads.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Price Badge */}
        <div className="absolute top-3 right-3">
          <Badge className="bg-gradient-marketplace text-black font-semibold">
            ${prompt.price}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="font-semibold text-card-foreground line-clamp-2 group-hover:text-primary transition-colors duration-200">
          {prompt.title}
        </h3>

        {/* Creator */}
        <div className="flex items-center gap-2">
          <img
            src={prompt.creator.avatar}
            alt={prompt.creator.name}
            className="w-6 h-6 rounded-full object-cover"
            loading="lazy"
          />
          <span className="text-sm text-muted-foreground">{prompt.creator.name}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {prompt.tags.slice(0, 3).map((tag) => (
            <Badge 
              key={tag} 
              variant="outline" 
              className="text-xs border-border/50 hover:border-primary/50 transition-colors"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span>4.8</span>
          </div>
          <span className="text-sm text-muted-foreground">
            {prompt.downloads} downloads
          </span>
        </div>
      </div>
    </div>
  );
};