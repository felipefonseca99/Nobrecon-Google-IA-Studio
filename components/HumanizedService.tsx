'use client';

import { motion } from 'motion/react';
import { Headphones, TrendingUp, ShieldCheck, ChevronRight } from 'lucide-react';
import Image from 'next/image';

const features = [
  { 
    icon: Headphones, 
    title: 'Atendimento próximo e direto', 
    desc: 'Canal direto com o seu contador responsável, sempre que precisar.' 
  },
  { 
    icon: TrendingUp, 
    title: 'Acompanhamento estratégico', 
    desc: 'Reuniões periódicas e relatórios que guiam suas decisões de negócio.' 
  },
  { 
    icon: ShieldCheck, 
    title: 'Compromisso com resultado', 
    desc: 'Metas claras, entrega consistente e total transparência no processo.' 
  }
];

const teamImages = [
  '/regenerated_image_1777465850843.png',
  '/regenerated_image_1777465852205.png',
  '/regenerated_image_1777465853919.png',
  '/regenerated_image_1777465855577.png',
  '/regenerated_image_1777465856448.png',
  '/regenerated_image_1777465857682.png',
  '/regenerated_image_1777465858652.png',
  '/regenerated_image_1777465859696.png',
  '/regenerated_image_1777465860602.png'
];

export default function HumanizedService() {
  return (
    <section className="py-24 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-3 gap-4"
          >
            {teamImages.map((src, i) => (
              <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group">
                <Image 
                  src={src}
                  alt={`Team Member ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
              Atendimento humanizado <span className="text-primary">de verdade.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
              Na Nobrecon, você não é apenas mais um CNPJ. Acreditamos que contabilidade vai além de obrigações fiscais. Ela precisa ser <span className="text-white font-medium">próxima, clara e estratégica.</span>
            </p>

            <div className="space-y-8 mb-12">
              {features.map((item, index) => (
                <div key={index} className="flex items-start gap-6 group">
                  <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-primary/5 border border-primary/20 p-6 rounded-2xl mb-12">
              <p className="text-gray-300 text-sm italic">
                &quot;Você não contrata apenas um contador. <span className="text-primary font-bold">Você ganha um parceiro de crescimento.</span>&quot;
              </p>
            </div>

            <button className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:brightness-110 transition-all shadow-xl shadow-primary/20">
              Conheça nossa equipe
              <ChevronRight size={20} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
