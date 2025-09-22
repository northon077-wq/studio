import type { getPersonalizedRecommendations } from "@/ai/flows/personalized-recommendations";
import type { z } from "zod";

export type Product = {
  id: string;
  slug: string;
  name: string;
  author: string;
  price: number;
  description: string;
  category: 'Manga' | 'HQ' | 'Sci-Fi' | 'Fantasy' | 'Superhero';
  coverImage: string;
  featured?: boolean;
};

export type CartItem = {
  id: string;
  name:string;
  author:string;
  price: number;
  coverImage: string;
  quantity: number;
  slug: string;
};

export type Recommendation = Awaited<ReturnType<typeof getPersonalizedRecommendations>>['recommendations'][0];
