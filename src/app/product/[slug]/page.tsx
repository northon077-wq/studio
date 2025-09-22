import { notFound } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/data';
import { AddToCartButton } from '@/components/shop/AddToCartButton';
import { formatPrice } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="relative h-96 md:h-auto">
            <Image
              src={product.coverImage}
              alt={product.name}
              data-ai-hint={`comic ${product.category}`}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <CardContent className="flex flex-grow flex-col p-6 lg:p-8">
              <div className="flex-grow">
                <Badge variant="outline" className="mb-2">
                  {product.category}
                </Badge>
                <h1 className="font-headline text-4xl font-bold lg:text-5xl">{product.name}</h1>
                <h2 className="mt-2 text-lg text-muted-foreground">{product.author}</h2>
                <Separator className="my-6" />
                <p className="text-base leading-relaxed">{product.description}</p>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <span className="font-mono text-4xl font-bold">{formatPrice(product.price)}</span>
                <div className="w-1/2">
                   <AddToCartButton product={product} />
                </div>
              </div>
            </CardContent>
          </div>
        </div>
      </Card>
    </div>
  );
}
