'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/hooks/use-cart';
import type { CartItem } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"

export function CartItemComponent({ item }: { item: CartItem }) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    if (value >= 0) {
      updateQuantity(item.id, value);
    }
  };

  return (
    <div className="flex items-start gap-4">
      <div className="relative h-24 w-16 flex-shrink-0 overflow-hidden rounded-md">
        <Image
          src={item.coverImage}
          alt={item.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1">
        <Link href={`/product/${item.slug}`} className="font-semibold hover:underline">
          {item.name}
        </Link>
        <p className="text-sm text-muted-foreground">{item.author}</p>
        <p className="font-mono text-sm font-medium">{formatPrice(item.price)}</p>
        <div className="mt-2 flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
          >
            <Minus className="h-3.5 w-3.5" />
            <span className="sr-only">Decrease quantity</span>
          </Button>
          <Input
            type="number"
            value={item.quantity}
            onChange={handleQuantityChange}
            className="h-7 w-12 text-center"
            min="0"
          />
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="sr-only">Increase quantity</span>
          </Button>
        </div>
      </div>
      <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-destructive"
            onClick={() => removeFromCart(item.id)}
          >
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Remove item</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Remove from cart</p>
        </TooltipContent>
      </Tooltip>
      </TooltipProvider>
    </div>
  );
}
