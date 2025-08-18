import React, { useEffect, useState } from "react";
import { MarketplaceHeader } from "@/components/layout/MarketplaceHeader";
import { OptimizedHero } from "@/components/marketplace/OptimizedHero";
import { OptimizedMostPopular } from "@/components/marketplace/OptimizedMostPopular";
import { OptimizedTopCreators } from "@/components/marketplace/OptimizedTopCreators";
import { OptimizedExplore } from "@/components/marketplace/OptimizedExplore";
import { MarketplaceData } from "@/types/marketplace";

// Enhanced metadata for SEO
const SEO_DATA = {
  title: "PromptEmpire - AI Marketplace | Create & Sell Prompts",
  description: "Create stunning AI-generated images with professional prompts. Join PromptEmpire's marketplace to sell your prompts and earn money from your creativity.",
  keywords: "AI prompts, marketplace, create prompts, sell prompts, AI art, image generation, prompt engineering",
  ogImage: "/og-marketplace.jpg"
};

const OptimizedMarketplace = () => {
  const [data, setData] = useState<MarketplaceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Set page metadata for SEO
    document.title = SEO_DATA.title;
    
    const metaDescription = document.querySelector('meta[name="description"]') || document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    metaDescription.setAttribute('content', SEO_DATA.description);
    if (!document.querySelector('meta[name="description"]')) {
      document.head.appendChild(metaDescription);
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]') || document.createElement('meta');
    metaKeywords.setAttribute('name', 'keywords');
    metaKeywords.setAttribute('content', SEO_DATA.keywords);
    if (!document.querySelector('meta[name="keywords"]')) {
      document.head.appendChild(metaKeywords);
    }

    // Open Graph meta tags
    const ogTitle = document.querySelector('meta[property="og:title"]') || document.createElement('meta');
    ogTitle.setAttribute('property', 'og:title');
    ogTitle.setAttribute('content', SEO_DATA.title);
    if (!document.querySelector('meta[property="og:title"]')) {
      document.head.appendChild(ogTitle);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') || document.createElement('meta');
    ogDescription.setAttribute('property', 'og:description');
    ogDescription.setAttribute('content', SEO_DATA.description);
    if (!document.querySelector('meta[property="og:description"]')) {
      document.head.appendChild(ogDescription);
    }
  }, []);

  useEffect(() => {
    const fetchMarketplaceData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Load seed data efficiently
        const { marketplaceSeedData } = await import("@/data/marketplace.seed");
        setData(marketplaceSeedData);
      } catch (err) {
        console.error("Failed to load marketplace data:", err);
        setError("Failed to load marketplace data. Please try refreshing the page.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchMarketplaceData();
  }, []);

  // Loading state with better UX
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <MarketplaceHeader currentPage="marketplace" />
        <div className="max-w-[1400px] mx-auto px-4">
          {/* Hero Skeleton */}
          <div className="h-section-hero bg-gradient-marketplace rounded-2xl mx-4 mt-6 animate-pulse">
            <div className="h-full w-full bg-black/10 flex items-center px-6">
              <div className="space-y-4 w-1/2">
                <div className="h-12 bg-black/20 rounded-lg"></div>
                <div className="h-6 bg-black/20 rounded w-3/4"></div>
                <div className="flex gap-4">
                  <div className="h-12 bg-black/20 rounded-lg w-32"></div>
                  <div className="h-12 bg-black/20 rounded-lg w-40"></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Sections Skeletons */}
          <div className="space-y-8 mt-8">
            <div className="h-section-popular bg-card rounded-lg animate-pulse"></div>
            <div className="h-section-creators bg-card rounded-lg animate-pulse"></div>
            <div className="h-section-explore bg-card rounded-lg animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !data) {
    return (
      <div className="min-h-screen bg-background">
        <MarketplaceHeader currentPage="marketplace" />
        <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-center h-[50vh]">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-destructive">Oops! Something went wrong</h2>
            <p className="text-muted-foreground">
              {error || "Failed to load marketplace data"}
            </p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with centered logo and left navigator */}
      <MarketplaceHeader currentPage="marketplace" />
      
      {/* Main Content */}
      <main>
        {/* Hero Section - 342px height */}
        <OptimizedHero
          title={data.hero.title}
          subtitle={data.hero.subtitle}
          showcaseImages={data.hero.showcaseImages}
        />
        
        {/* Most Popular Section - 690px height */}
        <OptimizedMostPopular prompts={data.mostPopular} />
        
        {/* Top Creators Section - 320px height */}
        <OptimizedTopCreators creators={data.topCreators} />
        
        {/* Explore Section - 1000px height with infinite scroll */}
        <OptimizedExplore
          categories={data.explore.categories}
          featured={data.explore.featured}
        />
      </main>

      {/* Structured Data for SEO */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Marketplace",
            "name": "PromptEmpire",
            "description": "AI Prompt Marketplace for creators and buyers",
            "url": "https://promptempire.com/marketplace",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://promptempire.com/marketplace?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })
        }}
      />
    </div>
  );
};

export default OptimizedMarketplace;