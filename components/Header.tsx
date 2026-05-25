'use client';

import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Início', href: '/' },
    { label: 'Benefícios', href: '/#beneficios' },
    { label: 'Soluções', href: '/#solucoes' },
    { label: 'Sobre', href: '/#sobre' },
    { label: 'FAQ', href: '/#faq' }
  ];

  return (
    <header className="fixed top-0 w-full z-50 pt-6 px-4 pointer-events-none">
      <div className={`max-w-7xl mx-auto px-6 md:px-8 py-3 md:py-4 flex items-center justify-between transition-all duration-500 pointer-events-auto rounded-[24px] md:rounded-full border ${scrolled ? 'bg-black/60 backdrop-blur-xl border-white/10 shadow-2xl' : 'bg-black/20 backdrop-blur-md border-white/5'}`}>
        <div className="flex items-center">
          <Link href="/" className="relative h-8 md:h-10 w-40 md:w-48 block">
            <Image 
              src="/logo.svg"
              alt="Nobrecon Logo"
              fill
              className="object-contain"
              priority
            />
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navItems.map((item) => (
            <Link 
              key={item.label} 
              href={item.href} 
              className="text-xs xl:text-sm font-medium text-gray-300 hover:text-primary transition-colors tracking-wide"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 md:gap-8">
          <Link href="/#contato" className="hidden xl:flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Fale conosco
          </Link>
          
          <Link href="/#contato" className="hidden sm:block bg-primary text-white px-6 md:px-8 py-2.5 md:py-3 rounded-full font-bold text-xs md:text-sm hover:brightness-110 transition-all shadow-lg shadow-primary/20 text-center">
            Diagnóstico grátis
          </Link>
          
          <button 
            className="lg:hidden p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="lg:hidden mt-4 bg-black/90 backdrop-blur-2xl border border-white/10 p-8 rounded-[32px] space-y-4 shadow-2xl pointer-events-auto"
          >
            {navItems.map((item) => (
              <Link 
                key={item.label} 
                href={item.href} 
                className="block text-lg font-normal text-white hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-4">
              <Link href="/#contato" className="text-center py-4 text-white font-bold border border-white/10 rounded-2xl" onClick={() => setIsOpen(false)}>
                Fale conosco
              </Link>
              <Link href="/#contato" className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-sm text-center" onClick={() => setIsOpen(false)}>
                Diagnóstico grátis
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

