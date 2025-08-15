import { MarketplaceData } from "@/types/marketplace";

// Temporary seed data - will be replaced by Supabase
export const marketplaceSeedData: MarketplaceData = {
  hero: {
    title: "CREATE & SELL PROMPTS",
    subtitle: "IMAGES on PROMPTS EASILY with our AI Tool. EARN with your creations on the same place!",
    showcaseImages: [
      "/src/assets/hero-1.jpg",
      "/src/assets/hero-2.jpg", 
      "/src/assets/hero-3.jpg",
      "/src/assets/hero-4.jpg"
    ]
  },
  mostPopular: [
    {
      id: "1",
      title: "Underwater Fantasy Portrait",
      image: "/src/assets/hero-1.jpg",
      price: 12,
      likes: 2547,
      downloads: 892,
      creator: {
        id: "creator1",
        name: "ArtistAlpha",
        avatar: "/src/assets/hero-2.jpg"
      },
      tags: ["portrait", "underwater", "fantasy"]
    },
    {
      id: "2", 
      title: "Coral Dreams",
      image: "/src/assets/hero-2.jpg",
      price: 8,
      likes: 1823,
      downloads: 456,
      creator: {
        id: "creator2",
        name: "DeepSea_Creator",
        avatar: "/src/assets/hero-3.jpg"
      },
      tags: ["surreal", "coral", "portrait"]
    },
    {
      id: "3",
      title: "Mystic Depths",
      image: "/src/assets/hero-3.jpg", 
      price: 15,
      likes: 3241,
      downloads: 1024,
      creator: {
        id: "creator3",
        name: "OceanMystic",
        avatar: "/src/assets/hero-4.jpg"
      },
      tags: ["skull", "mystical", "underwater"]
    },
    {
      id: "4",
      title: "Aquatic Goddess",
      image: "/src/assets/hero-4.jpg",
      price: 10,
      likes: 2156,
      downloads: 678,
      creator: {
        id: "creator4", 
        name: "WaterWitch",
        avatar: "/src/assets/hero-1.jpg"
      },
      tags: ["goddess", "aquatic", "portrait"]
    },
    {
      id: "5",
      title: "Deep Sea Vision",
      image: "/src/assets/hero-1.jpg",
      price: 18,
      likes: 4512,
      downloads: 1345,
      creator: {
        id: "creator5",
        name: "VisionaryDepths", 
        avatar: "/src/assets/hero-2.jpg"
      },
      tags: ["vision", "deep", "surreal"]
    }
  ],
  topCreators: [
    {
      id: "creator1",
      name: "User#12341241", 
      avatar: "/src/assets/hero-1.jpg",
      followers: 12500,
      totalSales: 89600,
      badge: "Pro"
    },
    {
      id: "creator2",
      name: "User#12341241",
      avatar: "/src/assets/hero-2.jpg", 
      followers: 8900,
      totalSales: 67300,
      badge: "Elite"
    },
    {
      id: "creator3",
      name: "User#12341241",
      avatar: "/src/assets/hero-3.jpg",
      followers: 15200,
      totalSales: 124500,
      badge: "Master"
    },
    {
      id: "creator4", 
      name: "User#12341241",
      avatar: "/src/assets/hero-4.jpg",
      followers: 6700,
      totalSales: 45200
    },
    {
      id: "creator5",
      name: "User#12341241",
      avatar: "/src/assets/hero-1.jpg",
      followers: 11300,
      totalSales: 78900,
      badge: "Pro"
    }
  ],
  explore: {
    categories: [
      { id: "logo", name: "Logo", count: 1250 },
      { id: "portrait", name: "Portrait", count: 3400 },
      { id: "asmr", name: "ASMR", count: 890 },
      { id: "effects", name: "Effects", count: 2100 },
      { id: "landscapes", name: "Landscapes", count: 1800 },
      { id: "characters", name: "Characters", count: 2900 },
      { id: "surreal", name: "Surreal", count: 1600 }
    ],
    featured: [
      {
        id: "f1",
        title: "Ocean Dreams",
        image: "/src/assets/hero-1.jpg",
        price: 14,
        likes: 1892,
        downloads: 567,
        creator: {
          id: "creator1",
          name: "DreamWeaver",
          avatar: "/src/assets/hero-2.jpg"
        },
        tags: ["ocean", "dreams", "surreal"]
      },
      {
        id: "f2", 
        title: "Coral Kingdom",
        image: "/src/assets/hero-2.jpg",
        price: 11,
        likes: 2341,
        downloads: 712,
        creator: {
          id: "creator2",
          name: "CoralArtist", 
          avatar: "/src/assets/hero-3.jpg"
        },
        tags: ["coral", "kingdom", "underwater"]
      }
    ]
  }
};