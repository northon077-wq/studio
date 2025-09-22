'use client';

import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import type { Product } from '@/lib/types';

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();

  return (
    <Button
      variant="outline"
      size="sm"
      className="gap-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
      onClick={() => addToCart(product)}
    >
      <ShoppingCart className="h-4 w-4" />
      <span>Add</span>
    </Button>
  );
}
