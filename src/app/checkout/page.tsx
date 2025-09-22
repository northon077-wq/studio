import { CheckoutForm } from '@/components/checkout/CheckoutForm';

export default function CheckoutPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold sm:text-5xl">Checkout</h1>
        <p className="mt-2 text-muted-foreground">
          Almost there! Please fill in your details to complete the order.
        </p>
      </div>
      <CheckoutForm />
    </div>
  );
}
