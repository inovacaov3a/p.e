import { Creator } from "@/types/marketplace";
import { cn } from "@/lib/utils";

interface CreatorCardProps {
  creator: Creator;
  className?: string;
  onClick?: () => void;
}

export const CreatorCard: React.FC<CreatorCardProps> = ({
  creator,
  className,
  onClick,
}) => {
  return (
    <div
      className={cn(
        "group relative bg-card rounded-lg p-4 shadow-card transition-all duration-300",
        "hover:shadow-card-hover hover:-translate-y-1 cursor-pointer",
        "border border-border/50 min-w-[200px]",
        className
      )}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View creator profile: ${creator.name}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onClick?.();
        }
      }}
    >
      {/* Creator Avatar */}
      <div className="flex items-center space-x-3 mb-3">
        <img
          src={creator.avatar}
          alt={creator.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-border"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm text-foreground truncate">
            {creator.name}
          </h3>
          {creator.badge && (
            <span className="inline-block px-2 py-1 text-xs bg-primary text-primary-foreground rounded-full">
              {creator.badge}
            </span>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="space-y-2 text-xs text-muted-foreground">
        <div className="flex justify-between">
          <span>Followers</span>
          <span className="font-medium text-foreground">
            {creator.followers.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Total Sales</span>
          <span className="font-medium text-foreground">
            ${creator.totalSales.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
};