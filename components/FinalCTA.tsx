'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-[#0a0a0a] rounded-[48px] p-12 md:p-24 text-center overflow-hidden shadow-2xl"
        >
          {/* Subtle glow effect */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 size-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-8 max-w-3xl mx-auto tracking-tight">
              Pronto para elevar o nível <br className="hidden md:block" /> do seu negócio?
            </h2>
            
            <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
              Agende uma consultoria diagnóstica gratuita e descubra como a contabilidade estratégica pode ser o seu maior diferencial competitivo.
            </p>

            <div className="flex flex-col items-center">
              <Link href="/#contato" className="bg-primary text-white px-12 py-5 rounded-2xl font-bold text-lg md:text-xl hover:brightness-110 transition-all shadow-[0_0_40px_rgba(242,125,38,0.2)]">
                Falar com a Nobrecon
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

