import React, { useState, useEffect } from 'react';
import { BROKER_INFO, getWhatsAppUrl } from '../data/siteContent';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'REGIÃO', href: '#regiao' },
    { label: 'INFRAESTRUTURA', href: '#infraestrutura' },
    { label: 'GALERIA', href: '#galeria' },
    { label: 'OPORTUNIDADES', href: '#oportunidades' },
    { label: 'RITA', href: '#rita' },
    { label: 'CONTATO', href: '#contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F3EFE7]/95 backdrop-blur-md border-b border-charcoal/10 shadow-sm py-2.5 sm:py-3'
          : 'bg-gradient-to-b from-[#182421]/80 via-[#182421]/40 to-transparent py-3.5 sm:py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between">
        {/* Brand & Professional ID */}
        <a
          href="#"
          className="group flex flex-col items-start focus:outline-none max-w-[220px] sm:max-w-none"
        >
          <span
            className={`font-display font-extrabold text-sm sm:text-base md:text-lg tracking-wider transition-colors duration-300 truncate w-full ${
              scrolled ? 'text-[#182421]' : 'text-[#F3EFE7]'
            }`}
          >
            {BROKER_INFO.name.toUpperCase()}
          </span>
          <span
            className={`text-[9px] sm:text-[10px] uppercase font-mono tracking-architectural transition-colors duration-300 ${
              scrolled ? 'text-[#66796E]' : 'text-[#F3EFE7]/80'
            }`}
          >
            {BROKER_INFO.title} · CRECI {BROKER_INFO.creci}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-xs font-semibold tracking-architectural transition-all duration-200 relative py-1 hover:text-[#B96A43] ${
                scrolled ? 'text-[#1C1C1A]/80' : 'text-[#F3EFE7]/90'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Header CTA & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-bold tracking-architectural transition-all duration-300 ${
              scrolled
                ? 'bg-[#182421] text-[#F3EFE7] hover:bg-[#B96A43]'
                : 'bg-[#F3EFE7] text-[#182421] hover:bg-[#B96A43] hover:text-white'
            }`}
          >
            <span>CONTATO</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2.5 rounded-sm transition-colors touch-manipulation ${
              scrolled ? 'text-[#182421] hover:bg-black/5' : 'text-[#F3EFE7] hover:bg-white/10'
            }`}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[52px] sm:top-[64px] bg-[#182421]/98 backdrop-blur-xl text-[#F3EFE7] z-50 flex flex-col justify-between px-6 py-8 overflow-y-auto">
          <nav className="flex flex-col gap-1">
            <span className="text-[10px] font-mono uppercase tracking-monumental text-[#B96A43] mb-3 block">
              Menu de Navegação
            </span>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold font-display tracking-architectural py-3.5 border-b border-[#F3EFE7]/10 hover:text-[#B96A43] transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono text-[#F3EFE7]/40">→</span>
              </a>
            ))}
          </nav>

          <div className="pt-6 pb-4 flex flex-col gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-4 bg-[#B96A43] text-white font-bold text-xs tracking-architectural uppercase flex items-center justify-center gap-2 hover:bg-[#A15732] active:scale-[0.99] transition-all shadow-lg min-h-[48px]"
            >
              <span>FALAR COM RITA NO WHATSAPP</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <div className="text-center pt-2 space-y-0.5 font-mono text-[11px] text-[#F3EFE7]/60">
              <p className="font-bold text-[#F3EFE7]/80">{BROKER_INFO.phone}</p>
              <p>CRECI 15.838 · Barreiras — BA</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
