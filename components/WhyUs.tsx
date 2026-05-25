'use client';

import { motion } from 'motion/react';
import { Target, Eye, Zap, Heart, Star, Quote } from 'lucide-react';

const reasons = [
  { icon: Target, label: 'Foco em solução e resultado' },
  { icon: Eye, label: 'Transparência total' },
  { icon: Zap, label: 'Cultura de inovação e agilidade' },
  { icon: Heart, label: 'Atendimento humanizado' },
  { icon: Star, label: 'Overdelivery em cada entrega' }
];

export default function WhyUs() {
  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-12">
              Por que empresas <br />
              escolhem <span className="text-primary">a Nobrecon?</span>
            </h2>

            <ul className="space-y-6">
              {reasons.map((item, index) => (
                <li key={index} className="flex items-center gap-6 group">
                  <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <item.icon size={24} />
                  </div>
                  <span className="text-lg font-bold text-gray-700">{item.label}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-[#0a0a0a] p-16 rounded-[40px] relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-10 right-10 opacity-10">
              <Quote size={120} className="text-primary" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-white text-3xl md:text-4xl font-bold leading-tight mb-10">
                Aqui, você não é mais um <span className="text-primary">CNPJ.</span> <br />
                Você é um projeto de crescimento.
              </h3>
              
              <div className="flex items-center gap-4 pt-10 border-t border-white/10">
                <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <div className="size-8 rounded-full bg-primary" />
                </div>
                <div>
                  <p className="text-white font-bold">Filosofia Nobrecon</p>
                  <p className="text-gray-500 text-sm italic">Contabilidade Estratégica</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
