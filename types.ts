export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: 'monitor' | 'pen-tool' | 'video' | 'share-2' | 'bar-chart' | 'layout';
}

export interface PricingTier {
  id: string;
  name: string;
  description?: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  cta: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Social Media' | 'Branding' | 'Video' | 'Web';
  imageUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}
