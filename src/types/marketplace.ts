export interface PromptCard {
  id: string;
  title: string;
  image: string;
  price: number;
  likes: number;
  downloads: number;
  creator: {
    id: string;
    name: string;
    avatar: string;
  };
  tags: string[];
}

export interface Creator {
  id: string;
  name: string;
  avatar: string;
  followers: number;
  totalSales: number;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  count: number;
}

export interface MarketplaceData {
  hero: {
    title: string;
    subtitle: string;
    showcaseImages: string[];
  };
  mostPopular: PromptCard[];
  topCreators: Creator[];
  explore: {
    categories: Category[];
    featured: PromptCard[];
  };
}