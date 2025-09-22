import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AddToCartButton } from './AddToCartButton';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { Badge } from '../ui/badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex h-full transform flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link href={`/product/${product.slug}`} className="flex-grow">
        <CardHeader className="p-0">
          <div className="relative h-64 w-full">
            <Image
              src={product.coverImage}
              alt={product.name}
              data-ai-hint={`comic ${product.category}`}
              fill
              className="object-cover"
            />
            {product.featured && <Badge className="absolute right-2 top-2 bg-accent text-accent-foreground">Featured</Badge>}
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="mb-2 line-clamp-2 h-14 font-headline text-xl leading-tight">
            {product.name}
          </CardTitle>
          <p className="text-sm text-muted-foreground">{product.author}</p>
        </CardContent>
      </Link>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <p className="font-mono text-lg font-semibold">{formatPrice(product.price)}</p>
        <AddToCartButton product={product} />
      </CardFooter>
    </Card>
  );
}
