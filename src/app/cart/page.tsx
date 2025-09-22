'use client';

import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CartItemComponent } from '@/components/cart/CartItem';
import { formatPrice } from '@/lib/utils';
import { CreditCard, ShoppingCart } from 'lucide-react';

export default function CartPage() {
  const { cart, totalItems, cartTotal } = useCart();

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold sm:text-5xl">Your Shopping Cart</h1>
        <p className="mt-2 text-muted-foreground">Review your items before you proceed to checkout.</p>
      </div>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col gap-6">
                  {cart.map((item, index) => (
                    <>
                      <CartItemComponent key={item.id} item={item} />
                      {index < cart.length - 1 && <Separator />}
                    </>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild size="lg" className="w-full">
                  <Link href="/checkout">
                    <CreditCard className="mr-2 h-4 w-4" />
                    Proceed to Checkout
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      ) : (
        <Card className="py-20 text-center">
          <CardContent>
            <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
            <h2 className="mt-6 font-headline text-3xl">Your Cart is Empty</h2>
            <p className="mt-2 text-muted-foreground">
              Add some amazing comics to your cart to see them here.
            </p>
            <Button asChild className="mt-6">
              <Link href="/#products">Start Shopping</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
