'use client';

import { motion } from 'motion/react';
import { TrendingUp, ShieldCheck, Users } from 'lucide-react';

const stats = [
  { 
    value: '+R$10bi', 
    label: 'em impostos analisados', 
    sub: 'nas empresas atendidas',
    icon: TrendingUp 
  },
  { 
    value: '0%', 
    label: 'de inadimplência fiscal', 
    sub: 'nos últimos 3 anos',
    icon: ShieldCheck 
  },
  { 
    value: '+98%', 
    label: 'de clientes satisfeitos', 
    sub: 'com renovação de contrato',
    icon: Users 
  },
];

export default function Stats() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Sucesso em <span className="text-primary">números</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Resultados concretos que traduzem o nosso compromisso com cada empresa que atendemos no Ceará e em todo o Brasil.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 hover:border-primary/20 transition-all group text-center flex flex-col items-center"
              >
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <stat.icon size={20} />
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</p>
                <p className="text-gray-900 font-bold text-sm mb-1">{stat.label}</p>
                <p className="text-gray-400 text-xs">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
      </div>
    </section>
  );
}
