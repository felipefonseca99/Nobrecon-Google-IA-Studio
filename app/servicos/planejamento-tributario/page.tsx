'use client';

import { motion } from 'motion/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { ShieldCheck, Target, Zap, Microscope, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function PlanejamentoTributario() {
  return (
    <main className="bg-white min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6">
                <ShieldCheck size={16} />
                <span>Eficiência Fiscal</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Pague menos impostos de forma <span className="text-primary">100% legal</span>
              </h1>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                O Brasil possui uma das maiores cargas tributárias do mundo. Nosso planejamento inteligente analisa cada detalhe da sua operação para encontrar brechas legais e regimes que maximizam sua economia.
              </p>
              <Link href="#contato" className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:brightness-110 transition-all shadow-xl shadow-primary/20 inline-flex items-center gap-2">
                Começar análise <ArrowRight size={20} />
              </Link>
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-xl mt-12"
              >
                <Image src="https://picsum.photos/seed/tax-1/600/800" alt="Tax Analysis" fill className="object-cover" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-xl"
              >
                <Image src="https://picsum.photos/seed/tax-2/600/800" alt="Finance Focus" fill className="object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nossa Metodologia</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Um processo rigoroso de análise para garantir a menor carga tributária possível para sua empresa.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Microscope, title: 'Diagnóstico', desc: 'Análise retroativa dos últimos 5 anos de impostos pagos.' },
              { icon: Target, title: 'Simulação', desc: 'Comparamos Simples, Lucro Presumido e Lucro Real.' },
              { icon: Zap, title: 'Execução', desc: 'Implementamos as mudanças com total segurança jurídica.' },
              { icon: ShieldCheck, title: 'Monitoramento', desc: 'Acompanhamento mensal para manter a conformidade.' }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white border border-gray-100 hover:border-primary/20 transition-all hover:shadow-xl hover:shadow-primary/5 group">
                <div className="size-14 rounded-2xl bg-gray-50 text-gray-400 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparisons */}
      <section className="py-24 bg-gray-900 text-white rounded-[60px] mx-4">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">Por que planejar agora?</h2>
              <div className="space-y-6">
                {[
                  'Redução imediata da carga tributária mensal',
                  'Recuperação de créditos fiscais pagos indevidamente',
                  'Blindagem contra autuações e multas',
                  'Aumento da competitividade no mercado',
                  'Mais fluxo de caixa livre para reinvestimento'
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="size-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-gray-300 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-12 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="text-primary font-bold text-lg mb-2">Pequenas mudanças, grandes resultados.</p>
                <p className="text-gray-400 text-sm">Empresas que realizam planejamento tributário economizam, em média, de 20% a 35% em impostos anuais.</p>
              </div>
            </div>
            <div className="relative aspect-video rounded-3xl overflow-hidden">
               <Image src="https://picsum.photos/seed/tax-plan/800/450" alt="Planning results" fill className="object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      <section id="contato">
        <ContactForm />
      </section>
      
      <Footer />
    </main>
  );
}
