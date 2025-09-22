'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Plano Básico',
    price: 'R$29,90',
    features: [
      'Acesso a 10 leituras mensais',
      'Recomendações personalizadas',
      'Acesso antecipado a lançamentos',
    ],
    cta: 'Assine Agora',
  },
  {
    name: 'Plano Vip',
    price: 'R$49,90',
    features: [
      'Leituras ilimitadas',
      'Recomendações personalizadas avançadas',
      'Acesso exclusivo a conteúdo raro',
      'Downloads para leitura offline',
    ],
    cta: 'Seja VIP',
    featured: true,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] w-full text-white">
        <Image
          src="https://picsum.photos/seed/comic-hero/1920/1080"
          alt="Abstract comic book art"
          data-ai-hint="comic art"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <motion.h1 
            className="font-headline text-5xl md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            ComicVerse Hub
          </motion.h1>
          <motion.p 
            className="mt-4 max-w-2xl text-lg md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Sua jornada definitiva pelo universo dos quadrinhos e mangás.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="#planos">Conheça os Planos</Link>
            </Button>
          </motion.div>
        </div>
      </section>
      
      <section id="planos" className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold sm:text-5xl">Nossos Planos</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Escolha o plano perfeito para você e mergulhe em novas aventuras.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`rounded-xl border p-8 shadow-lg ${plan.featured ? 'border-primary' : 'border-border'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <h3 className="font-headline text-3xl font-bold">{plan.name}</h3>
              <p className="mt-4 text-4xl font-bold">{plan.price}<span className="text-lg font-normal text-muted-foreground">/mês</span></p>
              <ul className="mt-8 space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className={`mt-10 w-full ${plan.featured ? '' : 'bg-accent text-accent-foreground hover:bg-accent/90'}`}>
                <Link href="#">{plan.cta}</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
