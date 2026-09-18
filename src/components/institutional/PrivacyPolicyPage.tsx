import React, { useState } from 'react';
import {
  Lock,
  ShieldCheck,
  Clock,
  Info,
  Database,
  Eye,
  Trash2,
  Cookie,
  Mail,
  Users,
} from 'lucide-react';
import { InstitutionalLayout, InstitutionalPageType } from './InstitutionalLayout';

interface PrivacyPolicyPageProps {
  onNavigate: (page: InstitutionalPageType) => void;
  onBack: () => void;
  onOpenMobileMenu?: () => void;
}

const PRIVACY_SECTIONS = [
  {
    id: 'dados-coletados',
    title: '1. Dados e Informações Coletadas',
    icon: Database,
    description:
      'Esta seção especificará as categorias de dados manipulados para viabilizar o serviço, tais como: identificadores de conta, nome de exibição, preferências e histórico textual das interações geradas.',
  },
  {
    id: 'finalidade-uso',
    title: '2. Finalidade e Base Legal do Uso',
    icon: Eye,
    description:
      'Os dados são processados exclusivamente com o propósito de manter a continuidade da narrativa, personalizar o tom de resposta dos companheiros virtuais e aprimorar a experiência do usuário.',
  },
  {
    id: 'armazenamento',
    title: '3. Armazenamento das Informações',
    icon: Database,
    description:
      'Descreverá a arquitetura e os locais seguros onde as mensagens, memórias e tokens de sessão ficam alocados, priorizando criptografia e isolamento entre contas.',
  },
  {
    id: 'seguranca',
    title: '4. Medidas de Segurança da Informação',
    icon: ShieldCheck,
    description:
      'Protocolos técnicos e organizacionais adotados para prevenir acessos não autorizados, interceptações indevidas ou vazamento acidental de histórico.',
  },
  {
    id: 'compartilhamento',
    title: '5. Compartilhamento e Não Comercialização',
    icon: Users,
    description:
      'Compromisso explícito de que o Enrosco não vende dados pessoais a terceiros nem cede conversas privadas para finalidades publicitárias indiscriminadas.',
  },
  {
    id: 'direitos-usuario',
    title: '6. Direitos do Titular dos Dados',
    icon: Lock,
    description:
      'Garantias em conformidade com as leis de privacidade (como LGPD e regulamentações congêneres), assegurando acesso, confirmação, correção e portabilidade das informações.',
  },
  {
    id: 'cookies-tecnologias',
    title: '7. Cookies e Tecnologias Semelhantes',
    icon: Cookie,
    description:
      'Uso de armazenamento local do navegador (LocalStorage/Cookies de sessão) estritamente necessários para manter a autenticação, preferências visuais e o estado do usuário.',
  },
  {
    id: 'retencao',
    title: '8. Retenção e Ciclo de Vida dos Dados',
    icon: Clock,
    description:
      'Critérios temporais pelos quais os dados permanecem ativos no sistema enquanto a conta estiver em uso, ou conforme exigências legais de guarda de logs.',
  },
  {
    id: 'exclusao',
    title: '9. Exclusão e Término do Tratamento',
    icon: Trash2,
    description:
      'Procedimentos simples e diretos para que o usuário solicite a remoção total de suas conversas, memórias acumuladas e encerramento permanente do perfil.',
  },
  {
    id: 'contato-dpo',
    title: '10. Contato do Encarregado de Dados (DPO)',
    icon: Mail,
    description:
      'Canal de comunicação formal com o responsável pela privacidade da plataforma para esclarecimento de dúvidas e exercício de direitos de titular.',
  },
];

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onNavigate,
  onBack,
  onOpenMobileMenu,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>('dados-coletados');

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(`privacy-sec-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <InstitutionalLayout
      currentPage="privacy"
      onNavigate={onNavigate}
      onBack={onBack}
      onOpenMobileMenu={onOpenMobileMenu}
      title="Política de privacidade"
      subtitle="Conheça a estrutura de governança, sigilo das conversas e respeito aos dados pessoais aplicada na plataforma Enrosco."
      badge="Privacidade & LGPD"
      icon={<Lock className="w-5 h-5 text-rose-400" />}
    >
      {/* Aviso institucional de preparação de compliance */}
      <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
        <Info className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-rose-300">Minuta de Governança de Privacidade:</span>{' '}
          A estrutura a seguir organiza os temas exigidos pelas leis de proteção de dados. Os detalhes técnicos de infraestrutura e termos definitivos de retenção serão formalizados em conjunto com o registro societário antes da operação aberta.
        </div>
      </div>

      {/* Meta informações do documento */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 py-2 border-b border-indigo-500/15">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-slate-500" />
          <span>Versão da estrutura: Minuta de Lançamento 2026</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Foco em privacidade desde a concepção (Privacy by Design)</span>
        </div>
      </div>

      {/* Layout Dividido: Índice Rápido + Seções de Privacidade */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        {/* Índice Rápido Lateral para Desktop */}
        <aside className="lg:col-span-4 hidden lg:block">
          <div className="sticky top-28 p-4 rounded-2xl bg-[#0D142B] border border-indigo-500/20 space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-2 px-1">
              Seções de Privacidade
            </span>
            <nav className="space-y-0.5 max-h-[60vh] overflow-y-auto scrollbar-none text-xs">
              {PRIVACY_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer truncate block ${
                    activeSectionId === sec.id
                      ? 'bg-rose-500/20 text-rose-200 font-semibold border-l-2 border-rose-400'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {sec.title}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Seções com Cartões Estruturados */}
        <div className="lg:col-span-8 space-y-5">
          {PRIVACY_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <section
                key={sec.id}
                id={`privacy-sec-${sec.id}`}
                className="p-5 rounded-2xl bg-[#090D1A]/90 border border-indigo-500/20 text-left space-y-2.5 scroll-mt-24 transition-colors hover:border-indigo-500/35"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-rose-500/15 border border-rose-400/30 flex items-center justify-center text-rose-400 shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <h2 className="text-sm sm:text-base font-bold text-slate-100">
                    {sec.title}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {sec.description}
                </p>

                <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[11px] text-slate-400 leading-relaxed">
                  <span className="font-semibold text-slate-300 block mb-0.5">
                    Definição Final em Preparação:
                  </span>
                  As diretrizes operacionais desta cláusula detalharão minuciosamente os protocolos de segurança e canais de solicitação antes do lançamento comercial pleno.
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </InstitutionalLayout>
  );
};
