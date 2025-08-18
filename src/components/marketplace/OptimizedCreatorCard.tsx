import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Users, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Creator {
  id: string;
  name: string;
  avatar: string;
  followers: number;
  totalSales: number;
  badge?: string;
}

interface OptimizedCreatorCardProps {
  creator: Creator;
  className?: string;
  onClick?: () => void;
}

export const OptimizedCreatorCard: React.FC<OptimizedCreatorCardProps> = ({
  creator,
  className,
  onClick
}) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getBadgeColor = (badge?: string) => {
    switch (badge?.toLowerCase()) {
      case 'master': return 'bg-gradient-to-r from-purple-500 to-purple-600';
      case 'elite': return 'bg-gradient-to-r from-blue-500 to-blue-600';
      case 'pro': return 'bg-gradient-marketplace';
      default: return 'bg-muted';
    }
  };

  return (
    <div 
      className={cn(
        "group relative bg-card rounded-lg p-4 shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer",
        "hover:-translate-y-1 border border-border/50 hover:border-primary/20",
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
      {/* Creator Info */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative">
          <img
            src={creator.avatar}
            alt={creator.name}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-border group-hover:ring-primary/50 transition-all duration-300"
            loading="lazy"
          />
          {creator.badge && (
            <div className="absolute -bottom-1 -right-1">
              <Badge className={cn("text-xs px-1.5 py-0.5 text-white", getBadgeColor(creator.badge))}>
                {creator.badge}
              </Badge>
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-card-foreground truncate group-hover:text-primary transition-colors duration-200">
            {creator.name}
          </h3>
          <p className="text-sm text-muted-foreground">Creator</p>
        </div>
      </div>

      {/* Stats */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-3 w-3" />
            <span>Followers</span>
          </div>
          <span className="font-medium text-card-foreground">
            {formatNumber(creator.followers)}
          </span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <TrendingUp className="h-3 w-3" />
            <span>Profile Views</span>
          </div>
          <span className="font-medium text-primary">
            {formatNumber(creator.totalSales)}
          </span>
        </div>
      </div>

      {/* Hover effect decoration */}
      <div className="absolute inset-0 rounded-lg bg-gradient-marketplace opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
    </div>
  );
};