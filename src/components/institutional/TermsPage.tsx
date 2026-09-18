import React, { useState } from 'react';
import {
  FileText,
  Shield,
  Clock,
  Info,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { InstitutionalLayout, InstitutionalPageType } from './InstitutionalLayout';

interface TermsPageProps {
  onNavigate: (page: InstitutionalPageType) => void;
  onBack: () => void;
  onOpenMobileMenu?: () => void;
}

const SECTIONS = [
  {
    id: 'aceitacao',
    title: '1. Aceitação dos Termos',
    summary:
      'Ao acessar e utilizar a plataforma Enrosco, o usuário declara ter lido, compreendido e concordado com as condições descritas neste documento e na Política de Privacidade.',
  },
  {
    id: 'uso-plataforma',
    title: '2. Uso da Plataforma e Elegibilidade',
    summary:
      'O Enrosco destina-se a pessoas maiores de 18 (dezoito) anos. O serviço oferece experiências interativas simuladas com inteligência artificial para entretenimento e companhia afetiva virtual.',
  },
  {
    id: 'conta-usuario',
    title: '3. Conta do Usuário e Credenciais',
    summary:
      'O usuário é o único responsável pela guarda, confidencialidade e veracidade dos dados associados ao seu perfil e conta na plataforma.',
  },
  {
    id: 'personagens-conteudo',
    title: '4. Personagens e Conteúdo Fictício',
    summary:
      'Todos os companheiros, personalidades, biografias e diálogos no Enrosco são obras fictícias intermediadas por inteligência artificial. Não constituem aconselhamento médico, psicológico ou jurídico.',
  },
  {
    id: 'regras-utilizacao',
    title: '5. Regras de Utilização e Conduta Ética',
    summary:
      'É estritamente proibido utilizar a plataforma para atividades ilícitas, assédio, propagação de ódio, exploração de vulnerabilidades, tentativas de engenharia reversa ou violação de direitos de terceiros.',
  },
  {
    id: 'conteudo-gerado',
    title: '6. Conteúdo Gerado pelas Interações',
    summary:
      'As mensagens e respostas são geradas proceduralmente por algoritmos de linguagem natural. O usuário compreende a natureza dinâmica e estocástica dos modelos de inteligência artificial.',
  },
  {
    id: 'propriedade-intelectual',
    title: '7. Propriedade Intelectual',
    summary:
      'A marca Enrosco, identidade visual, software, modelos, logomarcas, interfaces e códigos-fonte constituem patrimônio exclusivo protegido pela legislação de direitos autorais e propriedade industrial.',
  },
  {
    id: 'suspensao-encerramento',
    title: '8. Suspensão e Encerramento de Contas',
    summary:
      'A plataforma reserva-se o direito de suspender ou desativar o acesso de usuários que violem as diretrizes de conduta ética ou promovam riscos à comunidade e integridade do sistema.',
  },
  {
    id: 'limitacoes-responsabilidade',
    title: '9. Limitações e Responsabilidades Legais',
    summary:
      'O serviço é prestado "no estado em que se encontra" ("as is"), sem garantias de disponibilidade ininterrupta. A plataforma não se responsabiliza por expectativas externas não abrangidas pelo propósito de entretenimento interativo.',
  },
  {
    id: 'alteracoes-termos',
    title: '10. Alterações e Atualizações dos Termos',
    summary:
      'Estes termos poderão ser atualizados periodicamente para refletir melhorias do serviço ou exigências regulatórias, passando a vigorar a partir de sua publicação oficial.',
  },
  {
    id: 'contato',
    title: '11. Canal Institucional e Contato',
    summary:
      'Dúvidas e notificações legais a respeito dos Termos de Uso poderão ser encaminhadas aos canais institucionais oficiais disponibilizados pela plataforma.',
  },
];

export const TermsPage: React.FC<TermsPageProps> = ({
  onNavigate,
  onBack,
  onOpenMobileMenu,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>('aceitacao');

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(`terms-sec-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <InstitutionalLayout
      currentPage="terms"
      onNavigate={onNavigate}
      onBack={onBack}
      onOpenMobileMenu={onOpenMobileMenu}
      title="Termos de uso"
      subtitle="Estrutura e diretrizes gerais que regulam o acesso e a utilização dos serviços e companheiros virtuais do Enrosco."
      badge="Documento Institucional"
      icon={<FileText className="w-5 h-5 text-purple-400" />}
    >
      {/* Aviso Institucional de Minuta / Versão Preliminar */}
      <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
        <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-purple-300">Estrutura Prévia para Homologação:</span>{' '}
          Esta minuta apresenta a organização formal e as seções jurídicas planejadas para o Enrosco. A versão definitiva com os dados societários e foro de comarca será formalizada e publicada previamente ao lançamento comercial.
        </div>
      </div>

      {/* Meta informações do documento */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 py-2 border-b border-indigo-500/15">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-slate-500" />
          <span>Última revisão da estrutura: Versão Preliminar 2026</span>
        </div>
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span>Ambiente monitorado e protegido</span>
        </div>
      </div>

      {/* Layout Dividido: Índice Rápido + Conteúdo Textual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        {/* Índice Rápido Lateral para Desktop */}
        <aside className="lg:col-span-4 hidden lg:block">
          <div className="sticky top-28 p-4 rounded-2xl bg-[#0D142B] border border-indigo-500/20 space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-2 px-1">
              Índice dos Termos
            </span>
            <nav className="space-y-0.5 max-h-[60vh] overflow-y-auto scrollbar-none text-xs">
              {SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer truncate block ${
                    activeSectionId === sec.id
                      ? 'bg-purple-500/20 text-purple-200 font-semibold border-l-2 border-purple-400'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {sec.title}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Conteúdo Formal das 11 Seções */}
        <div className="lg:col-span-8 space-y-5">
          {SECTIONS.map((sec) => (
            <section
              key={sec.id}
              id={`terms-sec-${sec.id}`}
              className="p-5 rounded-2xl bg-[#090D1A]/90 border border-indigo-500/20 text-left space-y-2.5 scroll-mt-24 transition-colors hover:border-indigo-500/35"
            >
              <h2 className="text-sm sm:text-base font-bold text-slate-100 flex items-center justify-between">
                <span>{sec.title}</span>
                <span className="text-[10px] font-normal text-slate-500 uppercase tracking-wider">
                  Cláusula
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {sec.summary}
              </p>

              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[11px] text-slate-400 leading-relaxed">
                <span className="font-semibold text-slate-300 block mb-0.5">
                  Diretriz Preparatória:
                </span>
                Esta cláusula receberá redação jurídica definitiva estabelecendo detalhadamente os direitos, deveres, limites de indenização e procedimentos aplicáveis antes do lançamento público.
              </div>
            </section>
          ))}
        </div>
      </div>
    </InstitutionalLayout>
  );
};
