'use client';

import { Instagram, Linkedin, Facebook, MapPin, Phone, Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="space-y-8">
            <Link href="/" className="relative h-12 w-64 block">
              <Image 
                src="/logo.svg"
                alt="Nobrecon Logo"
                fill
                className="object-contain"
              />
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Contabilidade estratégica para quem quer crescer com segurança e clareza. Transformamos números em resultados.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, href: 'https://www.instagram.com/nobrecon/' },
                { Icon: Linkedin, href: 'https://www.linkedin.com/company/nobrecon/posts/?feedView=all' },
                { Icon: Facebook, href: 'https://www.facebook.com/nobreconcontabilidade/' }
              ].map(({ Icon, href }, i) => (
                <a 
                  key={i} 
                  className="size-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all border border-white/10" 
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h5 className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-8">SERVIÇOS</h5>
            <ul className="space-y-4 text-sm text-gray-500">
              {[
                { label: 'Planejamento Tributário', href: '/servicos/planejamento-tributario' },
                { label: 'Abertura de Empresa', href: '/servicos/abertura-de-empresa' },
                { label: 'BPO Financeiro', href: '/servicos/bpo-financeiro' },
                { label: 'Regularização Empresarial', href: '/servicos/regularizacao-empresarial' },
                { label: 'Contabilidade Estratégica', href: '/servicos/contabilidade-estrategica' }
              ].map((item) => (
                <li key={item.label}>
                  <Link className="hover:text-white transition-colors" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h5 className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-8">EMPRESA</h5>
            <ul className="space-y-4 text-sm text-gray-500">
              {[
                { label: 'Sobre nós', href: '/#sobre' },
                { label: 'Valores', href: '/#sobre' },
                { label: 'Equipe', href: '/#sobre' },
                { label: 'Depoimentos', href: '/#depoimentos' },
                { label: 'FAQ', href: '/#faq' }
              ].map((item) => (
                <li key={item.label}>
                  <Link className="hover:text-white transition-colors" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h5 className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-8">CONTATO</h5>
            <ul className="space-y-6 text-sm text-gray-500">
              <li className="flex items-start gap-4">
                <MapPin className="text-primary shrink-0" size={18} />
                <span>Av. XV, 164 - Jereissati II, Pacatuba - CE, 61814-328</span>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="text-primary shrink-0" size={18} />
                <span>(85) 3384-1460</span>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="text-primary shrink-0" size={18} />
                <span>contato@nobrecon.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-600 font-medium">
          <p>© 2024 Nobrecon Contabilidade. Todos os direitos reservados.</p>
          <div className="flex gap-8">
            <a className="hover:text-white transition-colors" href="#">Privacidade</a>
            <a className="hover:text-white transition-colors" href="#">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

