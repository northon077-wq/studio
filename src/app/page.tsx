'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Flame, Rocket, ArrowRight, CheckCircle, BookOpen, Users, Palette } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';

export default function Home() {
  const plans = [
    {
      name: 'Plano Básico',
      price: 'R$19,90',
      period: '/mês',
      description: 'Acesso a uma vasta coleção de HQs e mangás.',
      features: [
        'Leia até 50 HQs por mês',
        'Recomendações personalizadas',
        'Acesso em 1 dispositivo',
        'Suporte por e-mail',
      ],
      cta: 'Começar com Básico',
      featured: false,
    },
    {
      name: 'Plano Vip',
      price: 'R$39,90',
      period: '/mês',
      description: 'A experiência completa para o verdadeiro fã.',
      features: [
        'Leitura ilimitada',
        'Acesso antecipado a lançamentos',
        'Leia offline em até 5 dispositivos',
        'Suporte prioritário 24/7',
        'Sem anúncios',
      ],
      cta: 'Tornar-se Vip',
      featured: true,
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#1E1E2E] via-[#1A1A2A] to-[#2A2A3A] py-20 text-white">
        <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full border border-white/10"></div>
        <div className="absolute -right-20 top-24 h-40 w-40 border border-white/10 transform rotate-45"></div>
        <div className="absolute -bottom-24 left-1/4 h-48 w-48 rounded-full bg-white/5"></div>
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="secondary" className="bg-primary text-primary-foreground py-1.5 px-4 rounded-full font-semibold">
              <Sparkles className="mr-2 h-4 w-4" />
              NOVO! Coleção Épica Disponível
            </Badge>
          </motion.div>
          
          <motion.h1 
            className="font-headline text-5xl md:text-6xl lg:text-7xl mt-6 font-bold flex items-center justify-center flex-wrap gap-x-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Seu Universo de HQs e Mangás Está a Um Clique de Distância!
            <Zap className="h-10 w-10 text-primary fill-primary" />
          </motion.h1>

          <motion.p 
            className="mt-6 max-w-xl mx-auto text-lg text-white/80 flex items-center justify-center gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Flame className="h-5 w-5 text-accent" />
            Não perca mais tempo - mergulhe nas histórias épicas que você ama, agora mesmo!
            <Flame className="h-5 w-5 text-accent" />
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-10"
          >
            <Button asChild size="lg" className="group bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full px-8 py-6 text-lg font-bold shadow-lg hover:shadow-primary/50 transition-all duration-300">
              <Link href="#plans">
                <Rocket className="mr-3 h-5 w-5 transform group-hover:-translate-y-1 group-hover:rotate-12 transition-transform duration-300" />
                COMEÇAR AVENTURA AGORA
                <ArrowRight className="ml-3 h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl font-bold mb-4">Tudo que você precisa em um só lugar</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-12">Explore um universo de vantagens criadas para você. De coleções vastas a recomendações inteligentes, sua próxima leitura favorita está aqui.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="flex flex-col items-center">
                    <div className="bg-primary/10 p-4 rounded-full mb-4">
                        <BookOpen className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Vasta Coleção</h3>
                    <p className="text-muted-foreground">Acesse milhares de HQs e mangás, dos clássicos aos lançamentos.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-primary/10 p-4 rounded-full mb-4">
                        <Palette className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Arte Deslumbrante</h3>
                    <p className="text-muted-foreground">Desfrute de uma experiência de leitura em alta definição.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-primary/10 p-4 rounded-full mb-4">
                        <Zap className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Recomendações</h3>
                    <p className="text-muted-foreground">Nossa IA encontra os títulos que você vai amar.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-primary/10 p-4 rounded-full mb-4">
                        <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Comunidade</h3>
                    <p className="text-muted-foreground">Conecte-se com outros fãs e discuta suas obras favoritas.</p>
                </div>
            </div>
        </div>
      </section>

      <section id="plans" className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">Escolha seu plano</h2>
            <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
              Acesse um universo de histórias com um plano que cabe no seu bolso.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`w-full max-w-sm transform transition-all duration-300 ${
                  plan.featured ? 'border-primary border-2 shadow-primary/20 shadow-2xl -translate-y-4' : 'border-border'
                }`}
              >
                {plan.featured && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">Mais Popular</Badge>
                )}
                <CardHeader className="text-center pt-8">
                  <CardTitle className="font-headline text-3xl">{plan.name}</CardTitle>
                  <CardDescription className="pt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="my-4">
                    <span className="font-bold text-5xl">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 text-left my-8">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button asChild size="lg" className={`w-full ${plan.featured ? '' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>
                    <Link href="/checkout">{plan.cta}</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <section id="cta" className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-4xl font-bold">Pronto para a Aventura?</h2>
          <p className="mt-2 text-lg opacity-80 max-w-xl mx-auto">
            Junte-se a milhares de fãs. Sua próxima grande história está esperando por você.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8 rounded-full px-8 py-6 text-lg font-bold">
            <Link href="#plans">
              Comece Agora
              <ArrowRight className="ml-2"/>
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
