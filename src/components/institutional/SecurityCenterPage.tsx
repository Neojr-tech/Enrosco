import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  EyeOff,
  UserCheck,
  AlertTriangle,
  Ban,
  Trash2,
  Info,
  CheckCircle2,
  ChevronRight,
  Shield,
} from 'lucide-react';
import { InstitutionalLayout, InstitutionalPageType } from './InstitutionalLayout';

interface SecurityCenterPageProps {
  onNavigate: (page: InstitutionalPageType) => void;
  onBack: () => void;
  onOpenMobileMenu?: () => void;
}

export const SecurityCenterPage: React.FC<SecurityCenterPageProps> = ({
  onNavigate,
  onBack,
  onOpenMobileMenu,
}) => {
  const [activeSection, setActiveSection] = useState<string>('geral');
  const [reportModalOpen, setReportModalOpen] = useState<boolean>(false);
  const [reportFeedback, setReportFeedback] = useState<string | null>(null);

  const handleSimulateReport = (e: React.FormEvent) => {
    e.preventDefault();
    setReportFeedback('Canal de denúncia registrado estruturalmente. Obrigado por ajudar a manter o Enrosco seguro.');
    setTimeout(() => {
      setReportModalOpen(false);
      setReportFeedback(null);
    }, 2800);
  };

  return (
    <InstitutionalLayout
      currentPage="security"
      onNavigate={onNavigate}
      onBack={onBack}
      onOpenMobileMenu={onOpenMobileMenu}
      title="Central de segurança"
      subtitle="Conheça nossos pilares de proteção à privacidade, segurança de dados, diretrizes éticas e ferramentas para um convívio digital saudável e confiável."
      badge="Proteção & Privacidade"
      icon={<ShieldCheck className="w-5 h-5 text-emerald-400" />}
    >
      {/* Aviso institucional inicial */}
      <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
        <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-emerald-300">Compromisso com a integridade:</span>{' '}
          Esta página reúne as diretrizes fundamentais de segurança e procedimentos de proteção ao usuário. A estrutura está preparada para receber as certificações e termos complementares conforme novas etapas da plataforma forem implementadas.
        </div>
      </div>

      {/* 4 Pilares de Segurança em Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {/* 1. Segurança da Conta */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0D142B] border border-indigo-500/20 text-left">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3">
            <UserCheck className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-100 mb-1">
            Segurança da Conta
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Seus dados cadastrais e preferências são de seu controle exclusivo. Recomendamos manter credenciais seguras e não compartilhar dados sensíveis (senhas, documentos ou dados financeiros) durante conversas interativas.
          </p>
        </div>

        {/* 2. Proteção de Dados e Sigilo */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0D142B] border border-indigo-500/20 text-left">
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-3">
            <Lock className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-100 mb-1">
            Proteção de Dados
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            As conversas e as memórias afetivas são armazenadas de maneira isolada e protegida. O Enrosco não comercializa informações pessoais de usuários nem utiliza dados privados para finalidades alheias à experiência na plataforma.
          </p>
        </div>

        {/* 3. Privacidade e Discrição */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0D142B] border border-indigo-500/20 text-left">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3">
            <EyeOff className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-100 mb-1">
            Privacidade Absoluta
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Seus relacionamentos no Enrosco são estritamente individuais. Nenhum outro usuário tem acesso aos diálogos que você mantém com seus companheiros virtuais, garantindo discrição em todas as sessões.
          </p>
        </div>

        {/* 4. Comportamento Seguro */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0D142B] border border-indigo-500/20 text-left">
          <div className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-3">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-100 mb-1">
            Comportamento Seguro (18+)
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            O Enrosco é desenhado para adultos. Não toleramos qualquer tipo de exploração prejudicial, assédio, incitação à violência ou tentativa de violação dos termos éticos de uso da inteligência artificial.
          </p>
        </div>
      </div>

      {/* Ferramentas do Usuário: Bloqueio, Denúncia e Exclusão */}
      <div className="space-y-4 pt-2">
        <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400">
          Ferramentas de Proteção do Usuário
        </h3>

        {/* Card: Denúncia de Conteúdo Inadequado */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#090D1A]/80 border border-indigo-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-300 flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-100">
                Denúncia de Conteúdo ou Comportamento Inadequado
              </h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xl">
                Se você presenciar qualquer comportamento incoerente, nocivo ou resposta imprópria gerada durante conversas, você pode reportar para aprimoramento dos filtros éticos da inteligência artificial.
              </p>
            </div>
          </div>
          <button
            onClick={() => setReportModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-400/30 text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            Fazer Denúncia
          </button>
        </div>

        {/* Card: Bloqueio de Personagens */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#090D1A]/80 border border-indigo-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0 mt-0.5">
              <Ban className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-100">
                Bloqueio de Personagens
              </h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xl">
                Você pode ocultar ou bloquear qualquer avatar indesejado a partir do painel de perfil dele. O companheiro deixará de ser exibido nas suas sugestões e conversas prioritárias.
              </p>
            </div>
          </div>
          <div className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] text-slate-400 shrink-0">
            Disponível no Perfil
          </div>
        </div>

        {/* Card: Exclusão de Conta e Dados */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#090D1A]/80 border border-indigo-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-red-500/20 text-red-300 flex items-center justify-center shrink-0 mt-0.5">
              <Trash2 className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-100">
                Exclusão de Conta e Remoção de Dados
              </h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xl">
                Em conformidade com as boas práticas e legislação de proteção de dados, você tem o direito de solicitar a limpeza completa do histórico de mensagens, memórias acumuladas e encerramento da conta a qualquer momento.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('privacy')}
            className="px-3.5 py-2 rounded-xl bg-[#0D142B] hover:bg-[#131D3E] text-slate-300 hover:text-white border border-indigo-500/30 text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            Ver Detalhes na Privacidade
          </button>
        </div>
      </div>

      {/* Modal Estrutural de Denúncia */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-[#0D142B] border border-rose-400/30 rounded-2xl p-5 shadow-2xl">
            <h3 className="text-sm font-bold text-slate-100 mb-2 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              Canal de Denúncia Ética
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Descreva brevemente a conduta ou conteúdo inadequado identificado para que possamos aprimorar a segurança.
            </p>

            {reportFeedback ? (
              <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{reportFeedback}</span>
              </div>
            ) : (
              <form onSubmit={handleSimulateReport} className="space-y-3">
                <div>
                  <label className="text-[11px] font-medium text-slate-300 block mb-1">
                    Tipo de ocorrência:
                  </label>
                  <select className="w-full px-3 py-2 rounded-xl bg-[#090D1A] border border-indigo-500/30 text-xs text-slate-200 focus:outline-none focus:border-rose-400">
                    <option value="conteudo">Resposta inadequada ou ofensiva</option>
                    <option value="comportamento">Incoerência com as diretrizes 18+</option>
                    <option value="privacidade">Dúvida sobre privacidade de dados</option>
                    <option value="outro">Outra situação</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-slate-300 block mb-1">
                    Detalhes (opcional):
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Descreva o que ocorreu..."
                    className="w-full px-3 py-2 rounded-xl bg-[#090D1A] border border-indigo-500/30 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-rose-400 resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setReportModalOpen(false)}
                    className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-rose-500 to-purple-600 hover:opacity-90 text-white text-xs font-bold transition-opacity cursor-pointer"
                  >
                    Enviar Denúncia
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </InstitutionalLayout>
  );
};
