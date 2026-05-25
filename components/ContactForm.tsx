'use client';

import { motion } from 'motion/react';
import { ChevronRight, Lock, CheckCircle2, Star, ShieldCheck, Users } from 'lucide-react';
import Image from 'next/image';
import { useState, FormEvent } from 'react';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    empresa: '',
    faturamento: ''
  });

  const handleScrollToForm = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    const formElement = document.getElementById('contato');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API Submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <>
      {/* Primeia Dobra: Apresentação e Confiança */}
      <section className="py-24 lg:py-32 bg-white overflow-hidden border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  <Star size={12} className="fill-primary" />
                  <span>Atendimento Alta Performance</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 tracking-tight">
                  Sua empresa guiada por <br />
                  <span className="text-primary">inteligência e resultado</span>
                </h2>
                
                <p className="text-gray-650 text-lg md:text-xl leading-relaxed max-w-xl">
                  Unimos tecnologia de ponta com assessoria consultiva especializada para transformar a gestão contábil, financeira e fiscal do seu negócio.
                </p>
              </div>

              {/* Diferenciais Rápidos */}
              <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-base">Controle Absoluto</h4>
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">Conformidade fiscal perfeita para máxima economia de impostos.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary shrink-0">
                    <Users size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-base">Atendimento Humanizado</h4>
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">Equipe de especialistas sênior que conversa de verdade com você.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={handleScrollToForm}
                  className="bg-primary text-white px-10 py-4.5 rounded-full font-bold text-base md:text-lg hover:brightness-110 transition-all shadow-xl shadow-primary/20 inline-flex items-center gap-3 cursor-pointer"
                >
                  Continuar para o formulário
                  <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-[48px] overflow-hidden aspect-[4/5] w-full max-w-[600px] shadow-2xl group mx-auto"
            >
              <Image 
                src="/regenerated_image_1777464465742.png"
                alt="Equipe Nobrecon"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 bg-[#121212]/95 backdrop-blur-xl p-3 md:p-5 rounded-[24px] md:rounded-[32px] flex items-center justify-between gap-3 md:gap-4 border border-white/5 shadow-2xl">
                <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
                  <div className="size-9 md:size-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Users size={16} className="text-primary" />
                  </div>
                  <div className="text-left min-w-0">
                    <p className="text-white font-bold text-xs md:text-[16px] leading-tight truncate">Equipe Nobrecon</p>
                    <p className="text-gray-400 text-[9px] md:text-[10px] mt-0.5 leading-tight">
                      Especialistas em contabilidade estratégica
                    </p>
                  </div>
                </div>
                <button 
                  onClick={handleScrollToForm}
                  className="bg-primary text-black px-4 py-2 md:px-7 md:py-3 rounded-full font-bold text-[10px] md:text-sm hover:brightness-110 transition-all whitespace-nowrap shadow-lg shadow-primary/20 shrink-0 cursor-pointer"
                >
                  Iniciar Ficha
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Segunda Dobra: Formulário Dedicado de Contato */}
      <section id="contato" className="py-24 lg:py-32 bg-gray-50 scroll-mt-24 transition-colors duration-500">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900">
              Solicite seu <span className="text-primary">Diagnóstico Gratuito</span>
            </h2>
            <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
              Preencha suas informações abaixo. Um de nossos assessores especializados fará uma pré-análise do seu perfil societário e comercial sem qualquer custo.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 md:p-14 rounded-[40px] border border-gray-100 shadow-xl shadow-gray-200/50 relative overflow-hidden"
          >
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 px-4 space-y-6"
              >
                <div className="size-20 bg-emerald-550/10 rounded-full flex items-center justify-center mx-auto text-emerald-500">
                  <CheckCircle2 size={64} className="stroke-[1.5]" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-3xl font-bold text-gray-900">Solicitação Concluída!</h3>
                  <p className="text-gray-500 text-lg max-w-md mx-auto leading-relaxed">
                    Olá <strong className="text-gray-800">{formData.nome}</strong>, obrigado pelo interesse! Nossa equipe já foi notificada e entrará em contato em breve através do WhatsApp fornecido.
                  </p>
                </div>
                <div className="p-4 bg-gray-55/50 border border-gray-100 rounded-2xl max-w-xs mx-auto text-xs text-gray-550">
                  Nosso tempo médio de resposta é de menos de 15 minutos em horário comercial.
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1 block">Nome completo</label>
                  <input 
                    type="text" 
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    placeholder="Seu nome"
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white text-gray-850"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1 block">WhatsApp</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="(85) 99999-9999"
                      className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white text-gray-850"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1 block">Nome da Empresa</label>
                    <input 
                      type="text" 
                      required
                      value={formData.empresa}
                      onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                      placeholder="Sua empresa ou segmento"
                      className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white text-gray-850"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1 block">Faturamento médio mensal aproximado</label>
                  <div className="relative">
                    <select 
                      required
                      value={formData.faturamento}
                      onChange={(e) => setFormData({ ...formData, faturamento: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white appearance-none cursor-pointer text-gray-850"
                    >
                      <option value="">Selecione uma faixa de faturamento</option>
                      <option value="0-20k">Até R$ 20.000</option>
                      <option value="20k-50k">R$ 20.000 a R$ 50.000</option>
                      <option value="50k-200k">R$ 50.000 a R$ 200.000</option>
                      <option value="200k-500k">R$ 200.000 a R$ 500.000</option>
                      <option value="500k+">Acima de R$ 500.000</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <ChevronRight size={18} className="rotate-90" />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-4 md:py-5 rounded-full font-bold text-base md:text-lg flex items-center justify-center gap-2 hover:brightness-105 transition-all shadow-xl shadow-primary/20 mt-4 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span>Enviando dados...</span>
                  ) : (
                    <>
                      Enviar e receber diagnóstico grátis
                      <ChevronRight size={18} className="md:w-5 md:h-5" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-gray-405 text-sm mt-6">
                  <Lock size={14} className="text-gray-400" />
                  <span className="text-gray-400 text-xs">Seus dados de faturamento estão seguros e sob total confidencialidade.</span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
