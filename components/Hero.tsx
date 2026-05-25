'use client';

import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const words = ['Inovadora', 'Inteligente', 'Personalizada', 'Estratégica'];
    const handleTyping = () => {
      const currentWord = words[index];
      
      if (isDeleting) {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
        setTypingSpeed(30);
      } else {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
        setTypingSpeed(100);
      }

      if (!isDeleting && displayText === currentWord) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, index, typingSpeed, mounted]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 bg-[#0a0a0a] overflow-hidden">
      {/* Background Effect - "Curtain" style */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#333_0%,transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_0%,transparent_15%,transparent_85%,#000_100%)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8 tracking-tight max-w-5xl mx-auto">
            Contabilidade <br className="block md:hidden" />
            <span className="text-primary">
              {displayText}
              <span className="animate-pulse ml-1">|</span>
            </span> <br />
            que vai além <br className="block md:hidden" />
            das guias e impostos.
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
            Facilitamos sua gestão contábil com clareza, inovação e proximidade. Você foca no crescimento. <span className="text-white font-bold">Nós garantimos a estrutura.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-20">
            <Link href="/#contato" className="w-full sm:w-auto bg-primary text-white px-8 py-4 md:px-10 md:py-5 rounded-full font-bold text-base md:text-lg hover:brightness-110 transition-all shadow-[0_0_30px_rgba(242,125,38,0.3)] inline-block text-center">
              Quero meu diagnóstico gratuito
            </Link>
            <Link href="/#solucoes" className="w-full sm:w-auto text-white font-bold text-base md:text-lg flex items-center gap-2 hover:text-primary transition-colors group">
              Conhecer soluções
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          {/* Stats below hero content */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 max-w-4xl mx-auto pt-12 border-t border-white/10">
            <div className="text-center">
              <p className="text-white text-4xl md:text-5xl font-bold mb-2">
                <Counter value={1000} suffix="+" />
              </p>
              <p className="text-gray-500 text-sm uppercase tracking-widest font-bold">CNPJ constituídos</p>
            </div>
            <div className="text-center border-x-0 sm:border-x border-white/10 px-4">
              <p className="text-white text-4xl md:text-5xl font-bold mb-2">
                <Counter value={700} suffix="+" />
              </p>
              <p className="text-gray-500 text-sm uppercase tracking-widest font-bold">Clientes satisfeitos</p>
            </div>
            <div className="text-center">
              <p className="text-white text-4xl md:text-5xl font-bold mb-2">
                <Counter value={98} suffix="%" />
              </p>
              <p className="text-gray-500 text-sm uppercase tracking-widest font-bold">Comentários Positivos</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


function Counter({ value, duration = 1500, suffix = "" }: { value: number, duration?: number, suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      setCount(Math.floor(percentage * value));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  return (
    <span>{count.toLocaleString('pt-BR')}{suffix}</span>
  );
}
