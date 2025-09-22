'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Sparkles, Zap, BookOpen, Users, Palette, ArrowRight, CheckCircle, Rocket, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


export default function Home() {
  const plans = [
    {
      name: 'Plano Básico',
      price: 'R$9,99',
      period: 'Vitalício',
      description: 'Acesso a todos os HQs e mangás para sempre.',
      features: [
        'Acesso a todos os HQs e mangás',
        'Recomendações personalizadas',
        'Pagamento único',
        'Suporte por e-mail',
      ],
      cta: 'Adquirir Acesso Vitalício',
      featured: false,
    },
    {
      name: 'Plano Vip',
      price: 'R$16,99',
      period: 'Vitalício',
      description: 'A experiência completa para o verdadeiro fã.',
      features: [
        'Tudo do Plano Básico',
        'Atualizações semanais de HQs e mangás',
        'Acesso antecipado a lançamentos',
      ],
      cta: 'Tornar-se Vip',
      featured: true,
    },
  ];

  const testimonials = [
    {
      name: 'Carlos Silva',
      avatar: 'https://picsum.photos/seed/avatar1/100/100',
      comment:
        'A melhor plataforma para ler HQs! Acesso a um catálogo gigante por um preço justo. As recomendações da IA são incríveis e sempre acertam em cheio.',
    },
    {
      name: 'Mariana Oliveira',
      avatar: 'https://picsum.photos/seed/avatar2/100/100',
      comment:
        'O Plano Vip vale cada centavo. Receber HQs e mangás novos toda semana é fantástico. O ComicVerse virou meu companheiro diário de aventuras!',
    },
    {
      name: 'Pedro Almeida',
      avatar: 'https://picsum.photos/seed/avatar3/100/100',
      comment:
        'Finalmente um serviço que entende os fãs de quadrinhos. O design é lindo e a leitura em alta definição é perfeita. Recomendo para todo mundo!',
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-background to-card pt-20 pb-28 text-white">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-primary/20 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl"></div>
        </div>
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="border-primary bg-primary/10 py-1.5 px-4 rounded-full font-bold text-primary">
              <Sparkles className="mr-2 h-4 w-4 text-accent" />
              Sua Aventura Começa Agora
            </Badge>
          </motion.div>
          
          <motion.h1 
            className="font-headline text-5xl md:text-7xl lg:text-8xl mt-6 font-bold tracking-tighter"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            O Universo dos Quadrinhos na Palma da Sua Mão
          </motion.h1>

          <motion.p 
            className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Explore um cosmos de HQs e mangás. Dos clássicos atemporais aos lançamentos mais quentes, sua próxima leitura épica está a um clique de distância.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-10"
          >
            <Button asChild size="lg" className="group rounded-full px-8 py-6 text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300">
              <Link href="#plans">
                <Rocket className="mr-3 h-5 w-5 transform group-hover:-translate-y-1 group-hover:rotate-12 transition-transform duration-300" />
                EXPLORAR PLANOS
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-20 bg-card/50">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl font-bold mb-4">Tudo que um Herói Precisa</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-12">Desbloqueie superpoderes para sua leitura. De um arsenal de títulos a uma comunidade de aliados, prepare-se para a ação.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="flex flex-col items-center">
                    <div className="bg-primary/10 p-4 rounded-full mb-4 ring-2 ring-primary/20">
                        <BookOpen className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-headline font-bold mb-2">Arsenal Infinito</h3>
                    <p className="text-muted-foreground">Milhares de HQs e mangás para sua jornada.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-primary/10 p-4 rounded-full mb-4 ring-2 ring-primary/20">
                        <Palette className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-headline font-bold mb-2">Visão de Herói</h3>
                    <p className="text-muted-foreground">Leitura em alta definição para imersão total.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-primary/10 p-4 rounded-full mb-4 ring-2 ring-primary/20">
                        <Zap className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-headline font-bold mb-2">Oráculo Digital</h3>
                    <p className="text-muted-foreground">Nossa IA prevê os títulos que você vai amar.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-primary/10 p-4 rounded-full mb-4 ring-2 ring-primary/20">
                        <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-headline font-bold mb-2">QG dos Fãs</h3>
                    <p className="text-muted-foreground">Conecte-se com outros heróis e forme sua liga.</p>
                </div>
            </div>
        </div>
      </section>

      <section id="plans" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">Escolha seu Poder</h2>
            <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
              Cada herói precisa de seu equipamento. Escolha o plano que te levará à vitória.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`w-full max-w-sm transform transition-all duration-300 group ${
                  plan.featured ? 'border-primary border-2 shadow-primary/20 shadow-2xl -translate-y-4' : 'border-border hover:border-primary/50'
                }`}
              >
                {plan.featured && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary font-bold">Mais Popular</Badge>
                )}
                <CardHeader className="text-center pt-8">
                  <CardTitle className="font-headline text-3xl">{plan.name}</CardTitle>
                  <CardDescription className="pt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="my-4">
                    <span className="font-bold font-headline text-5xl">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 text-left my-8">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2">
                        <CheckCircle className={`h-5 w-5 ${plan.featured ? 'text-primary' : 'text-green-500'}`} />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button asChild size="lg" className={`w-full font-bold ${plan.featured ? '' : 'bg-secondary text-secondary-foreground hover:bg-primary/90'}`}>
                    <Link href="/checkout">{plan.cta}</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">O que nossos Leitores Dizem</h2>
            <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
              A confiança de nossa comunidade é nossa maior medalha de honra.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col">
                  <CardContent className="pt-6 flex-grow">
                    <div className="flex items-center mb-4">
                      <Avatar className="h-12 w-12 mr-4">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-bold text-lg">{testimonial.name}</h4>
                        <div className="flex text-yellow-400">
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                  </CardContent>
                </Card>
              </motion.div>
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
          <Button asChild size="lg" variant="secondary" className="mt-8 rounded-full px-8 py-6 text-lg font-bold bg-background/80 text-foreground hover:bg-background">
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
