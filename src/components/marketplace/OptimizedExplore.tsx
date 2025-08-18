import React, { useState, useCallback, useEffect } from 'react';
import { Search, Compass } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { OptimizedPromptCard } from './OptimizedPromptCard';
import { PromptCard as PromptCardType, Category } from '@/types/marketplace';
import { useInView } from 'react-intersection-observer';
interface OptimizedExploreProps {
  categories: Category[];
  featured: PromptCardType[];
}
export const OptimizedExplore: React.FC<OptimizedExploreProps> = ({
  categories,
  featured
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [prompts, setPrompts] = useState<PromptCardType[]>(featured);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const {
    ref: loadMoreRef,
    inView
  } = useInView({
    threshold: 0.1
  });

  // Load more prompts function - simulated for now
  const loadMorePrompts = useCallback(async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simulate loading more prompts (duplicate existing ones for demo)
    const newPrompts = featured.map(prompt => ({
      ...prompt,
      id: `${prompt.id}-page-${page}`
    }));
    setPrompts(prev => [...prev, ...newPrompts]);
    setPage(prev => prev + 1);

    // Stop loading after 3 pages for demo
    if (page >= 3) {
      setHasMore(false);
    }
    setIsLoading(false);
  }, [featured, page, isLoading, hasMore]);

  // Load more when coming into view
  useEffect(() => {
    if (inView && hasMore && !isLoading) {
      loadMorePrompts();
    }
  }, [inView, hasMore, isLoading, loadMorePrompts]);

  // Create two intertwined rows of cards
  const firstRowPrompts = prompts.filter((_, index) => index % 2 === 0);
  const secondRowPrompts = prompts.filter((_, index) => index % 2 === 1);
  return <section className="h-section-explore py-8">
      <div className="max-w-[1400px] mx-auto px-4 h-full flex flex-col">
        {/* Section Header with Icon */}
        <div className="flex items-center gap-3 mb-8">
          <h2 className="text-2xl font-bold text-foreground">Explore</h2>
          <Compass className="h-6 w-6 text-primary" />
        </div>

        {/* Centered Search Bar - larger and positioned in center of section */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-4 w-full max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input placeholder="Search prompts..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-12 pr-4 py-4 text-lg bg-surface border-border rounded-xl" />
            </div>
            {/* Bigger Gray Logo */}
            <img src="https://skcgcvlajekzhppchzsa.supabase.co/storage/v1/object/public/icons.2/marketplace.page_main.top.bar_icon.LOGO.marketplace.gray.svg" alt="PromptEmpire" loading="lazy" className="h-10 w-auto opacity-60 translate-x-20" />
          </div>
        </div>

        {/* Categories Filter */}
        <div className="flex gap-2 mb-8 overflow-x-auto scrollbar-hide">
          {categories.map(category => <button key={category.id} className="flex-shrink-0 px-4 py-2 rounded-full border border-border hover:border-primary/50 bg-surface hover:bg-surface-hover transition-colors duration-200">
              <span className="text-sm font-medium">{category.name}</span>
              <span className="text-xs text-muted-foreground ml-2">({category.count})</span>
            </button>)}
        </div>

        {/* Two Intertwined Rows of Cards */}
        <div className="flex-1 space-y-6">
          {/* First Row */}
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-4 pb-2" style={{
            width: 'max-content'
          }}>
              {firstRowPrompts.map(prompt => <OptimizedPromptCard key={prompt.id} prompt={prompt} className="w-[300px] flex-shrink-0" onClick={() => {
              console.log("Navigate to prompt:", prompt.id);
            }} />)}
              {/* Loading skeleton for first row */}
              {(hasMore || isLoading) && <div className="w-[300px] bg-card rounded-lg overflow-hidden shadow-card flex-shrink-0">
                  <div className="aspect-[4/3] bg-muted animate-pulse" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-muted rounded animate-pulse" />
                    <div className="h-3 bg-muted rounded w-2/3 animate-pulse" />
                    <div className="flex gap-2">
                      <div className="h-6 bg-muted rounded w-16 animate-pulse" />
                      <div className="h-6 bg-muted rounded w-20 animate-pulse" />
                    </div>
                  </div>
                </div>}
            </div>
          </div>

          {/* Second Row - Offset to the right */}
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-4 pb-2" style={{
            width: 'max-content',
            marginLeft: '150px'
          }}>
              {secondRowPrompts.map(prompt => <OptimizedPromptCard key={prompt.id} prompt={prompt} className="w-[300px] flex-shrink-0" onClick={() => {
              console.log("Navigate to prompt:", prompt.id);
            }} />)}
              {/* Loading skeleton for second row */}
              {(hasMore || isLoading) && secondRowPrompts.length > 0 && <div className="w-[300px] bg-card rounded-lg overflow-hidden shadow-card flex-shrink-0">
                  <div className="aspect-[4/3] bg-muted animate-pulse" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-muted rounded animate-pulse" />
                    <div className="h-3 bg-muted rounded w-2/3 animate-pulse" />
                    <div className="flex gap-2">
                      <div className="h-6 bg-muted rounded w-16 animate-pulse" />
                      <div className="h-6 bg-muted rounded w-20 animate-pulse" />
                    </div>
                  </div>
                </div>}
            </div>
          </div>
        </div>

        {/* Intersection Observer Target */}
        <div ref={loadMoreRef} className="h-4" />
      </div>
    </section>;
};