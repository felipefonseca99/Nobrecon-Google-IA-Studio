'use client';

import { motion } from 'motion/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { FileText, CheckCircle2, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AberturaEmpresa() {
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6">
                <FileText size={16} />
                <span>Soluções para Novos Negócios</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Abra sua empresa com <span className="text-primary">segurança e agilidade</span>
              </h1>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Transformamos o sonho de empreender em realidade. Cuidamos de todo o processo burocrático para que você possa focar 100% na estratégia e no crescimento do seu novo negócio.
              </p>
              <Link href="#contato" className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:brightness-110 transition-all shadow-xl shadow-primary/20 inline-flex items-center gap-2">
                Começar agora <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square rounded-[40px] overflow-hidden shadow-2xl"
            >
              <Image 
                src="https://picsum.photos/seed/abertura-hero/800/800"
                alt="Abertura de Empresa"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-20">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-gray-900">Por que abrir sua empresa com a Nobrecon?</h2>
              <p className="text-gray-600 leading-relaxed">
                O processo de abertura de uma empresa envolve diversas etapas críticas, desde a escolha da natureza jurídica correta até o enquadramento tributário mais vantajoso. Erros nessas etapas podem custar caro no futuro.
              </p>
              <ul className="space-y-4">
                {[
                  'Análise de viabilidade do nome e local',
                  'Definição do melhor regime tributário',
                  'Elaboração de Contrato Social personalizado',
                  'Registro em todos os órgãos competentes',
                  'Suporte na emissão de alvarás e licenças'
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 items-center text-gray-700">
                    <CheckCircle2 className="text-primary shrink-0" size={20} />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-900 rounded-[40px] p-12 text-white">
              <h3 className="text-2xl font-bold mb-8">Etapas do Processo</h3>
              <div className="space-y-12">
                {[
                  { step: '01', title: 'Consultoria Inicial', desc: 'Analisamos seu modelo de negócio para definir a melhor estrutura.' },
                  { step: '02', title: 'Documentação', desc: 'Coletamos e preparamos todos os documentos necessários.' },
                  { step: '03', title: 'Registros', desc: 'Protocolamos nos órgãos oficiais (Junta, Receita, Prefeitura).' },
                  { step: '04', title: 'Pronto para Operar', desc: 'Entregamos seu CNPJ e alvarás para você começar a faturar.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 relative">
                    {i < 3 && <div className="absolute left-6 top-14 bottom-[-32px] w-px bg-white/10" />}
                    <div className="size-12 rounded-full border border-primary text-primary flex items-center justify-center font-bold shrink-0 bg-primary/5">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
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
