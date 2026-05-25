'use client';

import { motion } from 'motion/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { PieChart, Wallet, CreditCard, Receipt, ArrowRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function BPOFinanceiro() {
  return (
    <main className="bg-white min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gray-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-bold mb-6 border border-primary/20">
                <PieChart size={16} />
                <span>Terceirização Financeira</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Assumimos seu <span className="text-primary">financeiro</span>, você foca no seu negócio
              </h1>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Terceirize a gestão do seu caixa de forma profissional. Tenha controle total sobre contas a pagar, receber e relatórios de fluxo de caixa sem precisar contratar uma equipe interna.
              </p>
              <Link href="#contato" className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:brightness-110 transition-all shadow-xl shadow-primary/20 inline-flex items-center gap-2">
                Conhecer planos <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
              <div className="relative aspect-square rounded-[40px] overflow-hidden border border-white/10 shadow-2xl bg-gray-800">
                <Image 
                  src="https://picsum.photos/seed/bpo-1/800/800"
                  alt="BPO Financeiro"
                  fill
                  className="object-cover opacity-90"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Gestão Completa e Transparente</h2>
            <p className="text-gray-500">Tudo o que cuidamos para você dormir tranquilo.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Receipt, title: 'Contas a Pagar', desc: 'Agendamento e controle de todos os seus compromissos financeiros.' },
              { icon: Wallet, title: 'Contas a Receber', desc: 'Emissão de notas fiscais, boletos e cobrança ativa de inadimplentes.' },
              { icon: CreditCard, title: 'Conciliação Bancária', desc: 'Conferência detalhada de todos os lançamentos bancários diariamente.' },
              { icon: PieChart, title: 'Relatórios de Gestão', desc: 'DRE e Fluxo de Caixa enviados periodicamente com análises expert.' }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-[32px] bg-gray-50 border border-gray-100 flex flex-col items-center text-center">
                <div className="size-16 rounded-2xl bg-white flex items-center justify-center mb-6 text-primary shadow-sm">
                  <item.icon size={32} />
                </div>
                <h3 className="font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-24 bg-primary/5">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-gray-900">As vantagens da terceirização financeira</h2>
              <div className="space-y-4">
                {[
                  'Redução de custos fixos com equipe interna',
                  'Processos padronizados e à prova de erros',
                  'Dados em tempo real para tomada de decisão',
                  'Fim da mistura entre contas pessoais e jurídicas',
                  'Maior clareza sobre a lucratividade real'
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-center bg-white p-4 rounded-2xl shadow-sm">
                    <CheckCircle2 className="text-primary" size={20} />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-[40px] overflow-hidden aspect-video shadow-2xl">
              <Image src="https://picsum.photos/seed/bpo-advantages/800/450" alt="BPO Benefits" fill className="object-cover" referrerPolicy="no-referrer" />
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
