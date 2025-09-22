'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCart } from '@/hooks/use-cart';
import { CartItemComponent } from './CartItem';
import { Separator } from '../ui/separator';
import { formatPrice } from '@/lib/utils';

export function CartSheet() {
  const { cart, totalItems, cartTotal } = useCart();

  return (
    <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
      <SheetHeader className="px-6">
        <SheetTitle>Cart ({totalItems})</SheetTitle>
      </SheetHeader>
      <Separator />
      {cart.length > 0 ? (
        <>
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-6 p-6">
              {cart.map((item) => (
                <CartItemComponent key={item.id} item={item} />
              ))}
            </div>
          </ScrollArea>
          <Separator />
          <SheetFooter className="px-6 py-4">
            <div className="w-full space-y-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <SheetClose asChild>
                <Button asChild size="lg" className="w-full">
                  <Link href="/checkout">Continue to Checkout</Link>
                </Button>
              </SheetClose>
              <SheetClose asChild>
                <Button asChild variant="outline" size="lg" className="w-full">
                    <Link href="/cart">View Full Cart</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetFooter>
        </>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
          <h3 className="font-headline text-2xl">Your Cart is Empty</h3>
          <p className="text-muted-foreground">Looks like you haven't added any comics yet.</p>
          <SheetClose asChild>
            <Button asChild>
              <Link href="/#products">Start Shopping</Link>
            </Button>
          </SheetClose>
        </div>
      )}
    </SheetContent>
  );
}
