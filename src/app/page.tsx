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
      avatar: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGIwVFBkiHxweHBwgJC4nJyckOTRFNzDiPzRuPlHg/9sAQwEGBgYJCAwRCQkJGDcrGjIwMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIy/8IAEQgAlgDIAwEiAAIRAQMRAD8A9U4Pwxw/DHB+GOB8McPwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McD4Y4HwxwPhjg/DHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwPhjgfDHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4HwxwPhjg/DHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwPhjg/DHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4HwxwPhjg/DHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwPhjg/DHB+GOB8McH4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McH4Y4PwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McH4Y4PwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McD4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McD4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4HwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McD4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4HwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4Y4PwxwfhjgfDHB+GOB8McH4Y4PwxwPhjg/DHB+GOB8McD4-v4ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA',
      testimonial: 'ComicVerse mudou a forma como eu leio HQs. Acesso ilimitado e recomendações que sempre acertam!',
    },
    {
      name: 'Juliana Paes',
      avatar: 'https://picsum.photos/seed/juliana/128/128',
      testimonial: 'O Plano Vip vale cada centavo! Estou sempre em dia com os lançamentos e a qualidade é impecável.',
    },
    {
      name: 'Lucas Martins',
      avatar: 'https://picsum.photos/seed/lucas/128/128',
      testimonial: 'Finalmente um serviço que entende de mangá. A seleção é incrível e o preço é justo. Recomendo!',
    },
  ];


  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 text-center md:py-32 lg:py-40">
           <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10"></div>
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-black/50"></div>
                <img
                    src="https://picsum.photos/seed/hero-bg/1920/1080"
                    alt="Comic book collage"
                    data-ai-hint="comic collage"
                    className="h-full w-full object-cover"
                />
            </div>
          <div className="container relative z-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="outline" className="mb-4 border-accent text-accent">
                <Sparkles className="mr-2 h-4 w-4" />
                Sua Aventura Começa Agora
              </Badge>
              <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
                O Universo dos Quadrinhos na Palma da Sua Mão
              </h1>
              <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
                Acesse milhares de HQs e mangás a qualquer hora, em qualquer lugar. Explore novos mundos e redescubra seus clássicos favoritos com o ComicVerse.
              </p>
              <div className="mt-8 flex justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="#plans">Ver Planos <ArrowRight className="ml-2" /></Link>
                </Button>
                <Button size="lg" variant="outline">
                  Explorar Catálogo
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 md:py-28">
            <div className="container">
                <div className="mb-12 text-center">
                    <Badge variant="secondary" className="mb-2">Funcionalidades Incríveis</Badge>
                    <h2 className="font-headline text-4xl font-bold sm:text-5xl">Por Que Escolher o ComicVerse?</h2>
                    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                        Criamos a plataforma perfeita para os amantes da nona arte.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-lg">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-3">
                                <BookOpen className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="font-headline text-2xl">Acesso Ilimitado</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">Navegue por um catálogo gigantesco com milhares de títulos, dos clássicos aos lançamentos mais recentes.</p>
                        </CardContent>
                    </Card>
                    <Card className="transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-lg">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-3">
                                <Sparkles className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="font-headline text-2xl">Recomendações com IA</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">Nossa inteligência artificial aprende seus gostos e sugere HQs e mangás que você vai amar.</p>
                        </CardContent>
                    </Card>
                    <Card className="transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-lg">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-3">
                                <Rocket className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="font-headline text-2xl">Novidades Constantes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">Com o Plano Vip, receba atualizações semanais e seja o primeiro a ler os novos capítulos e volumes.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        {/* Pricing Section */}
        <section id="plans" className="bg-muted py-20 md:py-28">
          <div className="container">
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Escolha o Plano Perfeito Para Você
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Acesso vitalício, sem mensalidades. Pague uma vez, leia para sempre.
              </p>
            </div>
            <div className="mx-auto grid max-w-4xl items-start gap-8 md:grid-cols-2">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`flex flex-col ${plan.featured ? 'border-primary shadow-primary/30 shadow-lg' : ''}`}
                >
                  <CardHeader className="text-center">
                    {plan.featured && (
                      <Badge variant="default" className="mx-auto mb-2 w-fit">Mais Popular</Badge>
                    )}
                    <CardTitle className="font-headline text-3xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="mb-6 text-center">
                      <span className="font-mono text-5xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>
                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button
                      size="lg"
                      className="w-full"
                      variant={plan.featured ? 'default' : 'outline'}
                    >
                      {plan.cta}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 md:py-28">
            <div className="container">
                <div className="mb-12 text-center">
                    <Badge variant="secondary" className="mb-2">O Que Nossos Leitores Dizem</Badge>
                    <h2 className="font-headline text-4xl font-bold sm:text-5xl">Confiança de Fã Para Fã</h2>
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="flex flex-col">
                            <CardContent className="flex-grow pt-6">
                                <p className="italic">"{testimonial.testimonial}"</p>
                            </CardContent>
                            <CardFooter className="mt-4 flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{testimonial.name}</p>
                                    <div className="flex text-yellow-400">
                                      <Star className="h-4 w-4 fill-current" />
                                      <Star className="h-4 w-4 fill-current" />
                                      <Star className="h-4 w-4 fill-current" />
                                      <Star className="h-4 w-4 fill-current" />
                                      <Star className="h-4 w-4 fill-current" />
                                    </div>
                                </div>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>


        {/* CTA Section */}
        <section className="py-20 text-center">
          <div className="container">
            <h2 className="font-headline text-4xl font-bold">Pronto para Mergulhar?</h2>
            <p className="mt-2 text-muted-foreground">Junte-se à comunidade ComicVerse hoje mesmo.</p>
            <Button size="lg" className="mt-6" asChild>
              <Link href="#plans">Comece Agora <Rocket className="ml-2" /></Link>
            </Button>
          </div>
        </section>
      </main>

    </div>
  );
}
