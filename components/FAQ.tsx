'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "A Nobrecon atende empresas de quais portes?",
    answer: "Atendemos desde micro e pequenas empresas até indústrias e comércios de médio porte, adaptando nossas soluções para a complexidade de cada negócio."
  },
  {
    question: "Vocês atendem empresas fora de Pacatuba?",
    answer: "Sim! Embora nossa sede seja em Pacatuba-CE, atendemos empresas em todo o estado do Ceará e em diversas regiões do Brasil através de nossa plataforma digital e atendimento online."
  },
  {
    question: "Como funciona o planejamento tributário?",
    answer: "Realizamos uma análise profunda do seu histórico e projeções para identificar a melhor forma de enquadramento (Simples Nacional, Lucro Presumido ou Real), visando a menor carga tributária legal possível."
  },
  {
    question: "O atendimento é presencial ou online?",
    answer: "Oferecemos o melhor dos dois mundos. Temos atendimento online ágil via WhatsApp e reuniões por vídeo, mas também estamos disponíveis para reuniões presenciais em nossa sede ou na sua empresa, conforme a necessidade."
  },
  {
    question: "Quanto custa o serviço?",
    answer: "Nossos honorários são personalizados de acordo com o volume de notas, número de funcionários e complexidade da sua operação. Solicite um diagnóstico gratuito para receber uma proposta sob medida."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-20">
          <span className="text-primary text-sm font-bold uppercase tracking-[0.3em] mb-6 inline-block">• DÚVIDAS FREQUENTES</span>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
            Perguntas mais <span className="text-primary">frequentes</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="border border-gray-100 rounded-2xl overflow-hidden bg-white hover:border-primary/20 transition-all"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between group"
              >
                <span className="font-bold text-lg text-gray-700 group-hover:text-primary transition-colors">{faq.question}</span>
                <ChevronDown 
                  size={20} 
                  className={`text-gray-400 transition-transform duration-300 ${activeIndex === index ? 'rotate-180 text-primary' : ''}`} 
                />
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-8 pb-8 text-gray-500 leading-relaxed border-t border-gray-50 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
