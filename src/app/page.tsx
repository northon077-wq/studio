'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Flame, Rocket, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#4A1D1F] via-[#4A2E1F] to-[#804D25] py-20 text-white">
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
              <Link href="#">
                <Rocket className="mr-3 h-5 w-5 transform group-hover:-translate-y-1 group-hover:rotate-12 transition-transform duration-300" />
                COMEÇAR AVENTURA AGORA
                <ArrowRight className="ml-3 h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
      
      {/* The plans section can be re-added here later if needed */}
    </div>
  );
}
