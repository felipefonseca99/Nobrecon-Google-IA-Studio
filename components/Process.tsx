'use client';

import { motion } from 'motion/react';
import { FileText, ShieldCheck, Calendar, PieChart, AlertCircle, Headphones } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Diagnóstico Estratégico',
    description: 'Analisamos a situação fiscal, tributária e financeira da sua empresa — sem custo e sem compromisso.'
  },
  {
    number: '02',
    title: 'Planejamento Personalizado',
    description: 'Criamos um plano com soluções específicas para o seu perfil e objetivos de crescimento.'
  },
  {
    number: '03',
    title: 'Acompanhamento Contínuo',
    description: 'Suporte próximo, relatórios periódicos e consultoria ativa para você evoluir com segurança.'
  }
];

const icons = [
  { icon: FileText, label: 'Abertura de empresa' },
  { icon: ShieldCheck, label: 'Planejamento tributário' },
  { icon: Calendar, label: 'Contabilidade mensal' },
  { icon: PieChart, label: 'BPO financeiro' },
  { icon: AlertCircle, label: 'Regularização empresarial' },
  { icon: Headphones, label: 'Consultoria contábil' }
];

export default function Process() {
  return (
    <section id="servicos" className="py-24 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <span className="text-primary text-sm font-bold uppercase tracking-[0.3em] mb-6 inline-block">• NOSSO PROCESSO</span>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
            Como a Nobrecon <span className="text-primary">resolve na prática</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Em apenas 3 passos, transformamos a gestão contábil da sua empresa em um motor de crescimento sustentável.
          </p>
        </div>

        {/* Icons Grid */}
        <div className="flex flex-wrap justify-center gap-8 mb-24">
          {icons.map((item, index) => (
            <div key={index} className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-3 rounded-full hover:bg-white/10 transition-colors">
              <item.icon size={18} className="text-primary" />
              <span className="text-sm font-bold text-gray-300">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative group p-10 rounded-[40px] bg-white/5 border border-white/10 hover:border-primary/30 transition-all"
            >
              <div className="text-primary text-6xl font-bold mb-8 opacity-20 group-hover:opacity-100 transition-opacity">{step.number}</div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
