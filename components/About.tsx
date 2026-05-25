'use client';

import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import Image from 'next/image';

const benefits = [
  "Processos 100% Digitais",
  "Consultoria em Tempo Real",
  "Segurança & Compliance",
  "Visão Estratégica"
];

export default function About() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="lg:col-span-7 bg-card-bg p-12 md:p-20 rounded-bento shadow-soft border border-gray-50/50"
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">Inovação e proximidade para o seu negócio</h2>
        <p className="text-gray-600 leading-relaxed mb-10 text-lg font-body font-light">
          A Nobrecon nasceu para desmistificar a contabilidade tradicional. Somos uma empresa moderna, focada em tecnologia e atendimento personalizado para quem busca excelência.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="size-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Check size={14} className="text-primary font-bold" />
              </div>
              <span className="font-semibold text-sm">{benefit}</span>
            </div>
          ))}
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="lg:col-span-5 h-full min-h-[500px] rounded-bento overflow-hidden shadow-soft relative"
      >
        <Image 
          alt="Equipe de profissionais" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeNahZMTiEStX7E7PpyBqxnMAvQFXNutNseUWT_qd8HesuTHGOQ2676NgQAQeK-nADzZvZDunqEXDx81yLh4cTBA9UT569Ze9cCH1drasqZvtI2TMdqyn7thX1AXqdnDLCXbrQZ4qOexS1lS0dTE0Hnh4yeI1rJF-vIif3e90cDIK4LF_lRlL3q4nQdQqzCdKF7dQbj3Yzzv4NRzLgKqdnuSFnOTMMnGrrDgMlMdCBzGCS6pyTjsww7KycOeB-rqyimyp4SxuDYvs"
          fill
          className="object-cover hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </section>
  );
}
