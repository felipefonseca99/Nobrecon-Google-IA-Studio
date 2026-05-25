'use client';

import { motion } from 'motion/react';

export default function CTA() {
  return (
    <section className="bg-dark-card rounded-bento p-16 md:p-32 text-center relative overflow-hidden shadow-2xl">
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 size-96 bg-primary/10 blur-[120px] rounded-full"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-10">
          Pronto para elevar o nível do seu negócio?
        </h2>
        <p className="text-xl text-gray-400 mb-14 font-body font-light">
          Agende uma consultoria diagnóstica gratuita e descubra como a contabilidade estratégica pode ser o seu maior diferencial competitivo.
        </p>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary text-white px-16 py-6 rounded-2xl font-bold text-xl hover:brightness-110 transition-all shadow-2xl shadow-primary/30"
        >
          Falar com a Nobrecon
        </motion.button>
      </motion.div>
    </section>
  );
}
