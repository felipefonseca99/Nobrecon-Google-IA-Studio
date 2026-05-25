'use client';

import { Building2, Landmark, Building, Store, Factory, Warehouse } from 'lucide-react';
import { motion } from 'motion/react';

const partners = [
  { name: 'Empresa Cliente', icon: Building2 },
  { name: 'Empresa Cliente', icon: Landmark },
  { name: 'Empresa Cliente', icon: Building },
  { name: 'Empresa Cliente', icon: Store },
  { name: 'Empresa Cliente', icon: Factory },
  { name: 'Empresa Cliente', icon: Warehouse },
];

// Double the array for seamless infinite scroll
const allPartners = [...partners, ...partners, ...partners];

export default function Partners() {
  return (
    <section className="relative overflow-hidden py-8">
      <div className="flex -mx-8 px-8">
        <motion.div 
          className="flex items-center gap-6 w-max"
          animate={{
            x: [0, -1344] // Approximate width of one set (6 * (208 + 24))
          }}
          transition={{
            duration: 30,
            ease: "linear",
            repeat: Infinity
          }}
        >
          {allPartners.map((partner, index) => (
            <div 
              key={index}
              className="flex-none w-52 bg-card-bg p-7 rounded-2xl shadow-soft border border-gray-50 flex items-center gap-4 transition-all group cursor-default"
            >
              <div className="size-11 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:text-primary transition-colors">
                <partner.icon size={24} />
              </div>
              <span className="text-sm font-bold text-gray-500 tracking-tight">{partner.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg-main to-transparent pointer-events-none z-20"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg-main to-transparent pointer-events-none z-20"></div>
    </section>
  );
}
