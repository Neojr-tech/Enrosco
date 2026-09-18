import React from 'react';
import {
  ArrowLeft,
  HelpCircle,
  LifeBuoy,
  ShieldCheck,
  Gift,
  FileText,
  Lock,
  ChevronRight,
  Menu,
} from 'lucide-react';
import { EnroscoLogo } from '../EnroscoLogo';

export type InstitutionalPageType =
  | 'faq'
  | 'help'
  | 'security'
  | 'referral'
  | 'terms'
  | 'privacy';

interface InstitutionalLayoutProps {
  currentPage: InstitutionalPageType;
  onNavigate: (page: InstitutionalPageType) => void;
  onBack: () => void;
  onOpenMobileMenu?: () => void;
  title: string;
  subtitle?: string;
  badge?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const INSTITUTIONAL_ITEMS: {
  id: InstitutionalPageType;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  shortDesc: string;
}[] = [
  {
    id: 'faq',
    title: 'Perguntas frequentes',
    icon: HelpCircle,
    shortDesc: 'Dúvidas comuns sobre funcionamento, personagens e planos',
  },
  {
    id: 'help',
    title: 'Central de ajuda',
    icon: LifeBuoy,
    shortDesc: 'Artigos, guias práticos e tópicos de suporte',
  },
  {
    id: 'security',
    title: 'Central de segurança',
    icon: ShieldCheck,
    shortDesc: 'Proteção de dados, privacidade e comportamento seguro',
  },
  {
    id: 'referral',
    title: 'Indique e ganhe',
    icon: Gift,
    shortDesc: 'Convide amigos para o Enrosco e receba benefícios',
  },
  {
    id: 'terms',
    title: 'Termos de uso',
    icon: FileText,
    shortDesc: 'Condições gerais de utilização e diretrizes da plataforma',
  },
  {
    id: 'privacy',
    title: 'Política de privacidade',
    icon: Lock,
    shortDesc: 'Tratamento de dados, conformidade e direitos do usuário',
  },
];

export const InstitutionalLayout: React.FC<InstitutionalLayoutProps> = ({
  currentPage,
  onNavigate,
  onBack,
  onOpenMobileMenu,
  title,
  subtitle,
  badge,
  icon,
  children,
}) => {
  return (
    <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto relative z-10 bg-[#070A17] text-slate-100 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Header Sticky com Ação de Voltar e Identidade */}
      <header className="sticky top-0 z-30 bg-[#090D1A]/90 backdrop-blur-xl border-b border-indigo-500/20 shadow-md shadow-black/20 px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Botão de Menu Mobile */}
          {onOpenMobileMenu && (
            <button
              onClick={onOpenMobileMenu}
              className="md:hidden p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer shrink-0"
              title="Abrir menu lateral"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          {/* Botão VOLTAR primordial */}
          <button
            id="institutional-back-btn"
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D142B]/90 hover:bg-[#131D3E] border border-indigo-500/25 hover:border-rose-400/40 text-slate-200 hover:text-white text-xs font-semibold transition-all cursor-pointer shadow-xs group shrink-0"
            title="Voltar para a Galeria de Companheiros"
          >
            <ArrowLeft className="w-4 h-4 text-rose-400 group-hover:-translate-x-0.5 transition-transform" />
            <span>Voltar</span>
          </button>

          {/* Breadcrumbs de navegação */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 min-w-0 truncate">
            <button
              onClick={onBack}
              className="hover:text-rose-300 transition-colors cursor-pointer truncate"
            >
              Enrosco
            </button>
            <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
            <span className="text-slate-400 truncate">
              {currentPage === 'referral' ? 'Divulgação' : 'Ajuda e segurança'}
            </span>
            <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
            <span className="text-rose-300 font-medium truncate">{title}</span>
          </div>
        </div>

        {/* Logo compacta Enrosco */}
        <div className="flex items-center gap-2 shrink-0">
          <EnroscoLogo variant="horizontal" size="sm" />
        </div>
      </header>

      {/* Barra de Navegação Rápida entre as 6 Opções Institucionais */}
      <div className="bg-[#090D1A]/60 border-b border-indigo-500/15 px-3 sm:px-6 py-2 overflow-x-auto scrollbar-none">
        <div className="max-w-4xl mx-auto flex items-center gap-1.5 sm:gap-2">
          {INSTITUTIONAL_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            const ItemIcon = item.icon;
            return (
              <button
                key={item.id}
                id={`institutional-tab-${item.id}`}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-rose-500/25 via-purple-600/25 to-indigo-600/25 text-white font-semibold border border-rose-400/40 shadow-xs'
                    : 'bg-[#0D142B]/70 hover:bg-[#131D3E] text-slate-300 hover:text-white border border-indigo-500/20'
                }`}
                title={item.shortDesc}
              >
                <ItemIcon
                  className={`w-3.5 h-3.5 ${
                    isActive ? 'text-rose-400' : 'text-slate-400'
                  }`}
                />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Conteúdo Principal com Largura Confortável de Leitura */}
      <main className="flex-1 px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header da Página */}
          <div className="mb-6 sm:mb-8 pb-5 border-b border-indigo-500/20">
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              {icon && (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500/20 via-purple-600/20 to-indigo-600/20 border border-rose-400/30 flex items-center justify-center text-rose-400 shadow-xs shrink-0">
                  {icon}
                </div>
              )}
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-100 tracking-tight">
                {title}
              </h1>
              {badge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-400/30">
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>

          {/* Corpo da Página */}
          <div className="space-y-6">{children}</div>

          {/* Rodapé da Página Institucional com Botão Voltar Secundário */}
          <div className="mt-12 pt-6 border-t border-indigo-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Plataforma Enrosco · Ambiente seguro e confidencial</span>
            </div>

            <button
              onClick={onBack}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0D142B] hover:bg-[#131D3E] border border-indigo-500/30 hover:border-rose-400/40 text-slate-200 hover:text-white text-xs font-semibold transition-all cursor-pointer shadow-xs group"
            >
              <ArrowLeft className="w-4 h-4 text-rose-400 group-hover:-translate-x-0.5 transition-transform" />
              <span>Voltar para a Galeria</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
