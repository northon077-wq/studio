'use client';

import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-recommendations';
import type { Recommendation } from '@/lib/types';
import { products } from '@/lib/data';
import { Skeleton } from '../ui/skeleton';
import Image from 'next/image';

export function RecommendationTool() {
  const [preferences, setPreferences] = useState('');
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const viewedTitles = products.slice(0, 3).map((p) => p.name);
      const result = await getPersonalizedRecommendations({
        viewingHistory: viewedTitles,
        preferences: preferences,
        numberOfRecommendations: 3,
      });
      setRecommendations(result.recommendations);
    } catch (e) {
      setError('Could not fetch recommendations. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="bg-muted py-16">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Card className="overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="p-8">
              <CardHeader className="p-0">
                <div className="flex items-center gap-3">
                  <Wand2 className="h-8 w-8 text-accent" />
                  <CardTitle className="font-headline text-3xl">AI-Powered Recommendations</CardTitle>
                </div>
                <CardDescription className="mt-2">
                  Tell us what you like, and our AI will find your next favorite comic.
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-6 p-0">
                <Textarea
                  placeholder="e.g., 'I love dark fantasy with complex characters and beautiful art, like Berserk.' or 'Looking for funny slice-of-life manga.'"
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  rows={4}
                />
              </CardContent>
              <CardFooter className="mt-6 p-0">
                <Button onClick={handleGetRecommendations} disabled={isLoading || !preferences}>
                  {isLoading ? 'Thinking...' : 'Get Recommendations'}
                </Button>
              </CardFooter>
              {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
            </div>
            <div className="bg-background p-8">
                <h3 className="font-headline text-2xl mb-4">Curated For You</h3>
                <div className="space-y-4">
                {isLoading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <Skeleton className="h-24 w-16 rounded" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-40" />
                                <Skeleton className="h-3 w-32" />
                                <Skeleton className="h-3 w-48" />
                            </div>
                        </div>
                    ))
                ) : recommendations.length > 0 ? (
                    recommendations.map((rec, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <div className="relative h-24 w-16 flex-shrink-0">
                                <Image 
                                    src={`https://picsum.photos/seed/rec${index}/400/600`} 
                                    alt={rec.title} 
                                    data-ai-hint="comic cover"
                                    fill
                                    className="object-cover rounded-md"
                                />
                            </div>
                            <div>
                                <h4 className="font-bold">{rec.title}</h4>
                                <p className="text-sm text-muted-foreground">{rec.author}</p>
                                <p className="mt-1 text-sm line-clamp-2">{rec.description}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex h-full min-h-48 items-center justify-center text-center text-muted-foreground">
                        <p>Your personalized recommendations will appear here.</p>
                    </div>
                )}
                </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
