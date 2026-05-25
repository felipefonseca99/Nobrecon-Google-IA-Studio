'use client';

import { motion } from 'motion/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { Calendar, TrendingUp, BarChart3, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ContabilidadeEstrategica() {
  return (
    <main className="bg-white min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-[#0a0a0a] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-bold mb-6 border border-primary/20">
                <Calendar size={16} />
                <span>Gestão Mensal Inteligente</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Contabilidade que <span className="text-primary">gera valor</span> para o seu negócio
              </h1>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Esqueça a contabilidade tradicional focada apenas em guias de impostos. Oferecemos uma visão estratégica baseada em dados para potencializar seus lucros e garantir estabilidade financeira.
              </p>
              <Link href="#contato" className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:brightness-110 transition-all shadow-xl shadow-primary/20 inline-flex items-center gap-2">
                Solicitar consultoria <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square rounded-[40px] overflow-hidden shadow-2xl border border-white/5"
            >
              <Image 
                src="https://picsum.photos/seed/contabilidade-hero/800/800"
                alt="Contabilidade Estratégica"
                fill
                className="object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metrics/Stats Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { icon: TrendingUp, title: 'Crescimento Real', desc: 'Análise de indicadores que mostram onde seu lucro está crescendo.' },
              { icon: BarChart3, title: 'Relatórios Claros', desc: 'Transformamos dados complexos em gráficos simples e acionáveis.' },
              { icon: Users, title: 'Suporte Especializado', desc: 'Um time de contadores prontos para tirar suas dúvidas em tempo real.' }
            ].map((item, i) => (
              <div key={i} className="space-y-4">
                <div className="size-16 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto text-primary border border-gray-100">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative aspect-[4/3] rounded-[40px] overflow-hidden shadow-xl">
              <Image 
                src="https://picsum.photos/seed/accounting-detail/1000/750" 
                alt="Detalhes Contábeis" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-gray-900">O que entregamos todos os meses?</h2>
              <div className="grid gap-6">
                {[
                  'Cálculo preciso de todos os impostos e obrigações',
                  'Folha de pagamento e gestão previdenciária',
                  'Balançetes e demonstrações de resultados',
                  'Consultoria preventiva para evitar multas',
                  'Reuniões de alinhamento estratégico',
                  'Monitoramento constante da saúde tributária'
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <CheckCircle2 className="text-primary shrink-0" size={24} />
                    <span className="font-medium text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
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
