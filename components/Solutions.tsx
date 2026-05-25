'use client';

import { motion, AnimatePresence } from 'motion/react';
import { FileText, Calendar, ShieldCheck, PieChart, AlertCircle, ChevronRight, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const solutions = [
  { 
    id: 'abertura',
    title: 'Abertura de Empresa', 
    icon: FileText,
    desc: 'Processo ágil e seguro para formalizar seu negócio sem dores de cabeça. Cuidamos de toda a burocracia para você focar no que importa.',
    image: 'https://picsum.photos/seed/abertura/800/1000',
    href: '/servicos/abertura-de-empresa'
  },
  { 
    id: 'contabilidade',
    title: 'Contabilidade Mensal Estratégica', 
    icon: Calendar,
    desc: 'Muito além de impostos. Oferecemos clareza financeira e suporte contínuo para a saúde do seu negócio.',
    image: 'https://picsum.photos/seed/contabilidade/800/1000',
    href: '/servicos/contabilidade-estrategica'
  },
  { 
    id: 'planejamento',
    title: 'Planejamento Tributário Inteligente', 
    icon: ShieldCheck,
    desc: 'Análise profunda para reduzir sua carga tributária dentro da legalidade, maximizando seus lucros.',
    image: 'https://picsum.photos/seed/tributario/800/1000',
    href: '/servicos/planejamento-tributario'
  },
  { 
    id: 'bpo',
    title: 'BPO Financeiro', 
    icon: PieChart,
    desc: 'Terceirize sua gestão financeira e tenha relatórios precisos, fluxo de caixa organizado e mais tempo livre.',
    image: 'https://picsum.photos/seed/financeiro/800/1000',
    href: '/servicos/bpo-financeiro'
  },
  { 
    id: 'regularizacao',
    title: 'Regularização Empresarial', 
    icon: AlertCircle,
    desc: 'Pendências fiscais, trabalhistas ou societárias resolvidas com eficiência e total discrição.',
    image: 'https://picsum.photos/seed/regularizacao/800/1000',
    href: '/servicos/regularizacao-empresarial'
  },
];

export default function Solutions() {
  const [activeId, setActiveId] = useState(solutions[0].id);
  const activeSolution = solutions.find(s => s.id === activeId) || solutions[0];

  return (
    <section className="py-24 bg-white overflow-hidden" id="solucoes">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Chegou a hora do seu negócio <span className="text-primary">crescer de verdade!</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Soluções personalizadas para cada fase do seu negócio. Da abertura à consolidação, estamos ao seu lado com estratégia e expertise.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {solutions.map((item) => {
              const isActive = activeId === item.id;
              return (
                <div 
                  key={item.id} 
                  onClick={() => setActiveId(item.id)}
                  className={`flex flex-col gap-4 p-6 rounded-3xl border transition-all group cursor-pointer ${
                    isActive 
                    ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5' 
                    : 'border-gray-100 hover:border-primary/20 hover:bg-gray-50/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center gap-4 sm:gap-6">
                      <div className={`size-12 shrink-0 rounded-2xl flex items-center justify-center transition-colors ${
                        isActive ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-primary/10 group-hover:text-primary'
                      }`}>
                        <item.icon size={24} />
                      </div>
                      <span className={`text-lg font-bold transition-colors ${isActive ? 'text-primary' : 'text-gray-700'}`}>
                        {item.title}
                      </span>
                    </div>
                    <ChevronRight className={`transition-all ${isActive ? 'text-primary translate-x-1' : 'text-gray-300 opacity-0 group-hover:opacity-100'}`} size={20} />
                  </div>
                  
                  {isActive && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4"
                    >
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                      <Link 
                        href={item.href}
                        className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all"
                      >
                        Saiba mais sobre este serviço <ArrowRight size={16} />
                      </Link>
                    </motion.div>
                  )}
                </div>
              );
            })}

            <div className="pt-8">
              <Link href="/#contato" className="w-full sm:w-auto bg-primary text-white px-8 py-3.5 md:px-10 md:py-4 rounded-full font-bold text-base md:text-lg hover:brightness-110 transition-all shadow-xl shadow-primary/20 inline-block text-center text-nowrap">
                Quero falar com um especialista
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="relative rounded-[40px] overflow-hidden aspect-[4/5] shadow-2xl"
              >
                <Image 
                  src={activeSolution.image}
                  alt={activeSolution.title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Overlay Text */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-10">
                  <motion.div
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.1 }}
                  >
                    <h4 className="text-white text-2xl font-bold mb-2">{activeSolution.title}</h4>
                    <p className="text-gray-300 text-sm leading-relaxed mb-6">
                      {activeSolution.desc}
                    </p>
                    <Link 
                      href={activeSolution.href}
                      className="inline-flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-full font-bold text-xs hover:bg-primary hover:text-white transition-all shadow-lg"
                    >
                      Ver detalhes <ArrowRight size={14} />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

