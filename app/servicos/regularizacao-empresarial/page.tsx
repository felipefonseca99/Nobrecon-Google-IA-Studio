'use client';

import { motion } from 'motion/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { AlertCircle, FileCheck, Landmark, Scale, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function RegularizacaoEmpresarial() {
  return (
    <main className="bg-white min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 text-red-600 text-sm font-bold mb-6">
                <AlertCircle size={16} />
                <span>Resolução de Pendências</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Sua empresa <span className="text-primary">100% em dia</span> com a lei
              </h1>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Pendências fiscais, cadastros desatualizados ou falta de alvarás podem travar seu negócio. Regularize sua situação com rapidez e segurança jurídica total.
              </p>
              <Link href="#contato" className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:brightness-110 transition-all shadow-xl shadow-primary/20 inline-flex items-center gap-2">
                Solicitar diagnóstico <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square rounded-[40px] overflow-hidden shadow-2xl"
            >
               <Image src="https://picsum.photos/seed/legal-1/800/800" alt="Legal Regularization" fill className="object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Common Problems */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">O que podemos resolver?</h2>
            <p className="text-gray-500 mt-4">Soluções definitivas para os problemas mais comuns das empresas brasileiras.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: FileCheck, title: 'Pendências no CNPJ', desc: 'Resolução de omissões de declarações e débitos na Receita Federal.' },
              { icon: Landmark, title: 'Alvarás e Licenças', desc: 'Emissão e renovação de licenças de funcionamento, sanitárias e bombeiros.' },
              { icon: Scale, title: 'Alterações Contratuais', desc: 'Mudança de sócios, endereço, atividade (CNAE) ou capital social.' }
            ].map((item, i) => (
              <div key={i} className="p-10 rounded-[40px] bg-white border border-gray-100 hover:border-primary/20 transition-all shadow-sm hover:shadow-xl group">
                <div className="size-16 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Importance */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
               <div className="relative aspect-video rounded-[32px] overflow-hidden">
                <Image src="https://picsum.photos/seed/legal-2/800/450" alt="Legal compliance" fill className="object-cover" referrerPolicy="no-referrer" />
               </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-4xl font-bold">Por que é perigoso adiar?</h2>
              <div className="space-y-6">
                {[
                  'Impedimento de emitir Notas Fiscais',
                  'Bloqueio de contas bancárias e crédito corporativo',
                  'Multas pesadas de órgãos fiscalizadores',
                  'Impossibilidade de participar de licitações',
                  'Responsabilidade pessoal dos sócios por dívidas'
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="size-6 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center shrink-0 mt-1">
                      <div className="size-2 rounded-full bg-red-500" />
                    </div>
                    <span className="text-gray-400 leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-gray-500 font-italic text-sm">Regularize hoje e volte a operar com tranquilidade.</p>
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
