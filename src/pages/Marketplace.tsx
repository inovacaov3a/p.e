import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/marketplace/Hero";
import { MostPopular } from "@/components/marketplace/MostPopular";
import { TopCreators } from "@/components/marketplace/TopCreators";
import { Explore } from "@/components/marketplace/Explore";
import { MarketplaceData } from "@/types/marketplace";

const Marketplace = () => {
  const [data, setData] = useState<MarketplaceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMarketplaceData = async () => {
      try {
        // Load seed data directly for now
        const { marketplaceSeedData } = await import("@/data/marketplace.seed");
        setData(marketplaceSeedData);
      } catch (error) {
        console.error("Failed to load marketplace data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMarketplaceData();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-[50vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-[50vh]">
          <p className="text-muted-foreground">Failed to load marketplace data</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <Hero
          title={data.hero.title}
          subtitle={data.hero.subtitle}
          showcaseImages={data.hero.showcaseImages}
        />
        
        <MostPopular prompts={data.mostPopular} />
        
        <TopCreators creators={data.topCreators} />
        
        <Explore
          categories={data.explore.categories}
          featured={data.explore.featured}
        />
      </main>
    </div>
  );
};

export default Marketplace;