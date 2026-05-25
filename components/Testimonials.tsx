'use client';

import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Alan Barbosa',
    company: 'Gerente - Zanti',
    text: '"Conheci a Nobrecon há 3 anos, e na época, já sentimos empatia pelo escritório e pelos funcionários. Nós acreditamos muito no trabalho e no atendimento da Nobrecon. Sempre fomos tratados com individualidade, respeitando nossos conhecimentos e um atendimento totalmente humanizado."',
    image: 'https://picsum.photos/seed/alan-barbosa/200/200'
  },
  {
    name: 'Carlos Yuri',
    company: 'CEO - ItrêsDigital',
    text: '"Eu sempre esbarrava na burocracia exigida pela minha cidade para Emissão de Nota Fiscal dos serviços prestados. Foi então que o Marlyson e a Nobrecon apareceram e deixei toda a parte burocrática com a equipe deles, além de me oferecerem soluções bem mais práticas."',
    image: 'https://picsum.photos/seed/carlos-yuri/200/200'
  },
  {
    name: 'Tacielle e Marcondes',
    company: 'Sócios - Caunt Jeans',
    text: '"Empreender, definitivamente, não é uma tarefa fácil. E é ainda mais difícil ter prosperidade nos negócios se não houver uma boa gestão, há 4 anos contamos com a equipe da Nobrecon contabilidade para nos auxiliar e orientar nessa tarefa e graças a Deus tem dado muito certo."',
    image: 'https://picsum.photos/seed/tacielle-marcondes/200/200'
  },
  {
    name: 'Ricardo Mendes',
    company: 'CEO, TechFlow Solutions',
    text: '"A Nobrecon mudou nossa percepção sobre contabilidade. Hoje temos clareza total dos nossos números e segurança para investir em novos projetos."',
    image: 'https://picsum.photos/seed/ricardo/200/200'
  },
  {
    name: 'Ana Paula Silva',
    company: 'Fundadora, L\'Art Boutique',
    text: '"O atendimento boutique faz toda a diferença. Sinto que meu contador realmente entende os desafios do meu mercado de varejo premium."',
    image: 'https://picsum.photos/seed/ana/200/200'
  }
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 mb-10">
        <div className="text-center">
          <span className="text-primary text-xs font-bold uppercase tracking-[0.3em] mb-4 inline-block">• DEPOIMENTOS</span>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            Quem confia na Nobrecon <span className="text-primary">cresce com segurança.</span>
          </h2>
        </div>
      </div>

      <div className="relative">
        {/* Gradient Overlays for smooth fade */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

        <motion.div 
          className="flex gap-5 w-max px-8"
          animate={{ x: [0, -2000] }}
          transition={{ 
            duration: 60, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          {/* Repeat testimonials multiple times for seamless loop */}
          {[...testimonials, ...testimonials, ...testimonials].map((t, index) => (
            <div 
              key={index}
              className="bg-gray-50/50 p-5 md:p-6 rounded-[20px] border border-gray-100 flex flex-col w-[280px] md:w-[340px] shrink-0 hover:shadow-md transition-all group relative"
            >
              <Quote className="absolute top-4 right-4 text-primary/10 size-8 md:size-10" />
              
              <div className="flex gap-1 text-primary mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-600 mb-5 leading-relaxed text-xs md:text-sm flex-grow italic font-medium">
                {t.text}
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-200/50">
                <div className="relative size-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image src={t.image} alt={t.name} fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-gray-900 text-xs md:text-sm leading-tight">{t.name}</p>
                  <p className="text-gray-400 text-[10px] md:text-[11px] font-medium mt-0.5">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
