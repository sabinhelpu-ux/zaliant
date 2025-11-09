export interface Product {
  id: string;
  title: string;
  game: string;
  description: string;
  features: string[];
  imageUrl: string;
  badge?: "Featured" | "New" | "Undetected";
  lastUpdated: string;
  pricing: {
    duration: string;
    price: number;
    stock: number;
  }[];
}

export const mockProducts: Product[] = [
  {
    id: "1",
    title: "Premium ESP Aimbot",
    game: "Valorant",
    description: "Advanced aim assistance with ESP overlay, configurable settings, and instant updates",
    features: ["Undetected bypass", "Instant updates via loader", "Custom aim smoothing", "ESP overlay"],
    imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=400&fit=crop",
    badge: "Featured",
    lastUpdated: "2024-01-15",
    pricing: [
      { duration: "1 Day", price: 14.99, stock: 50 },
      { duration: "7 Days", price: 34.99, stock: 45 },
      { duration: "30 Days", price: 89.99, stock: 30 },
    ],
  },
  {
    id: "2",
    title: "Radar Hack Pro",
    game: "CS2",
    description: "Professional radar hack with customizable overlay and team info display",
    features: ["Undetected", "Real-time updates", "Custom overlay", "Low resource usage"],
    imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=400&fit=crop",
    badge: "Undetected",
    lastUpdated: "2024-01-14",
    pricing: [
      { duration: "1 Day", price: 9.99, stock: 100 },
      { duration: "7 Days", price: 24.99, stock: 80 },
      { duration: "30 Days", price: 59.99, stock: 50 },
    ],
  },
  {
    id: "3",
    title: "Wallhack Ultimate",
    game: "Apex Legends",
    description: "See through walls with advanced rendering and minimal performance impact",
    features: ["Undetected bypass", "Instant loader", "Low FPS impact", "Custom colors"],
    imageUrl: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&h=400&fit=crop",
    badge: "New",
    lastUpdated: "2024-01-16",
    pricing: [
      { duration: "1 Day", price: 12.99, stock: 75 },
      { duration: "7 Days", price: 29.99, stock: 60 },
      { duration: "30 Days", price: 74.99, stock: 40 },
    ],
  },
  {
    id: "4",
    title: "Triggerbot Elite",
    game: "Fortnite",
    description: "Automatic firing system with human-like delays and configurable settings",
    features: ["Undetected", "Instant updates", "Human delays", "Configurable hotkeys"],
    imageUrl: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&h=400&fit=crop",
    lastUpdated: "2024-01-13",
    pricing: [
      { duration: "1 Day", price: 11.99, stock: 90 },
      { duration: "7 Days", price: 27.99, stock: 70 },
      { duration: "30 Days", price: 69.99, stock: 45 },
    ],
  },
  {
    id: "5",
    title: "Macro Suite Pro",
    game: "Multi-Game",
    description: "Professional macro suite with recording, editing, and playback features",
    features: ["Undetected", "Multi-game support", "Macro recorder", "Cloud sync"],
    imageUrl: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800&h=400&fit=crop",
    badge: "Featured",
    lastUpdated: "2024-01-15",
    pricing: [
      { duration: "7 Days", price: 19.99, stock: 120 },
      { duration: "30 Days", price: 49.99, stock: 100 },
      { duration: "Lifetime", price: 149.99, stock: 25 },
    ],
  },
  {
    id: "6",
    title: "Recoil Control AI",
    game: "Rainbow Six",
    description: "AI-powered recoil control with weapon-specific patterns and auto-detection",
    features: ["Undetected bypass", "AI-powered", "Weapon detection", "Pattern learning"],
    imageUrl: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800&h=400&fit=crop",
    badge: "Undetected",
    lastUpdated: "2024-01-14",
    pricing: [
      { duration: "1 Day", price: 13.99, stock: 60 },
      { duration: "7 Days", price: 32.99, stock: 50 },
      { duration: "30 Days", price: 79.99, stock: 35 },
    ],
  },
];

export interface Order {
  id: string;
  productId: string;
  productTitle: string;
  duration: string;
  price: number;
  licenseKey: string;
  purchaseDate: string;
  expiryDate: string;
  status: "active" | "expired";
}

export interface SupportTicket {
  id: string;
  subject: string;
  orderId?: string;
  message: string;
  status: "open" | "pending" | "resolved";
  createdAt: string;
  responses: {
    author: string;
    message: string;
    timestamp: string;
  }[];
}
