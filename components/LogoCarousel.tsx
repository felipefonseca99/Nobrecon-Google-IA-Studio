'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const logos = [
  { name: 'Hidromares', url: 'https://picsum.photos/seed/logo1/200/80' },
  { name: 'Indorama', url: 'https://picsum.photos/seed/logo2/200/80' },
  { name: 'Kain', url: 'https://picsum.photos/seed/logo3/200/80' },
  { name: 'Senador', url: 'https://picsum.photos/seed/logo4/200/80' },
  { name: 'TransFerrari', url: 'https://picsum.photos/seed/logo5/200/80' },
  { name: 'Velans', url: 'https://picsum.photos/seed/logo6/200/80' },
];

export default function LogoCarousel() {
  return (
    <div className="py-12 bg-[#f4f4f4] border-y border-gray-200 overflow-hidden relative">
      {/* Gradient Overlays for smooth fade */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#f4f4f4] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#f4f4f4] to-transparent z-10" />

      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 overflow-hidden">
          <motion.div 
            className="flex items-center gap-16 w-max"
            animate={{ x: [0, -1000] }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {/* Double the logos for infinite effect */}
            {[...logos, ...logos, ...logos].map((logo, i) => (
              <div key={i} className="grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100 shrink-0">
                <Image 
                  src={logo.url} 
                  alt={logo.name} 
                  width={140} 
                  height={50} 
                  className="h-10 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </motion.div>
        </div>

        <div className="shrink-0 text-center md:text-right border-l-0 md:border-l border-gray-300 pl-0 md:pl-12 py-2">
          <p className="text-gray-500 text-sm md:text-base">
            Atendemos clientes do <br className="hidden md:block" />
            seu segmento?
          </p>
        </div>
      </div>
    </div>
  );
}
