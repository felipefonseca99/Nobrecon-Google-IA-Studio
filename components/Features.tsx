'use client';

import { motion } from 'motion/react';
import { Check, TrendingUp } from 'lucide-react';
import Image from 'next/image';

const featureList = [
  'Planejamento tributário estratégico',
  'Organização financeira inteligente',
  'Atendimento próximo e consultivo',
  'Tecnologia para simplificar sua rotina'
];

export default function Features() {
  return (
    <section id="beneficios" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Conquiste resultados com contabilidade <span className="text-primary">inteligente.</span>
            </h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Somos parceiros estratégicos que transformam obrigações fiscais em vantagens competitivas para o seu negócio.
            </p>

            <ul className="space-y-5 mb-12">
              {featureList.map((item, index) => (
                <li key={index} className="flex items-center gap-4 group">
                  <div className="size-6 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <button className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:brightness-110 transition-all shadow-xl shadow-primary/20">
              Fale com um especialista
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[40px] overflow-hidden aspect-[4/5] shadow-2xl">
              <Image 
                src="https://picsum.photos/seed/woman1/800/1000"
                alt="Contabilidade Inteligente"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Overlay/Badge */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 sm:bottom-10 sm:left-10 sm:translate-x-0 bg-white/90 backdrop-blur-md p-4 sm:p-6 rounded-2xl shadow-xl border border-white/20 w-[85%] sm:w-auto">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="size-10 sm:size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <TrendingUp size={20} className="sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Redução tributária média</p>
                    <p className="text-gray-900 text-2xl sm:text-3xl font-bold">32%</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Background decorative element */}
            <div className="absolute -top-10 -right-10 size-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
