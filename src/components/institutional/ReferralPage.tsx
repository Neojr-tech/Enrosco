import React, { useState } from 'react';
import {
  Gift,
  Copy,
  Check,
  Share2,
  Users,
  Sparkles,
  Award,
  Clock,
  ExternalLink,
  Info,
} from 'lucide-react';
import { InstitutionalLayout, InstitutionalPageType } from './InstitutionalLayout';

interface ReferralPageProps {
  onNavigate: (page: InstitutionalPageType) => void;
  onBack: () => void;
  onOpenMobileMenu?: () => void;
}

export const ReferralPage: React.FC<ReferralPageProps> = ({
  onNavigate,
  onBack,
  onOpenMobileMenu,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Código ilustrativo baseado na conta do usuário
  const referralCode = 'ENROSCO-AMIGO-VIP';
  const referralUrl = `https://enrosco.ai/convite/${referralCode}`;

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(referralCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(referralUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  return (
    <InstitutionalLayout
      currentPage="referral"
      onNavigate={onNavigate}
      onBack={onBack}
      onOpenMobileMenu={onOpenMobileMenu}
      title="Indique e ganhe"
      subtitle="Compartilhe a experiência do Enrosco com amigos e acumule vantagens exclusivas na plataforma."
      badge="Programa de Indicação"
      icon={<Gift className="w-5 h-5 text-rose-400" />}
    >
      {/* Banner Principal Atrativo com Conceito Central */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-500/20 via-purple-600/20 to-indigo-600/20 border border-rose-400/30 p-6 sm:p-8 text-left shadow-xl shadow-purple-950/20">
        {/* Glow de fundo */}
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-rose-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-400/40 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Cresça junto com o Enrosco
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight mb-2">
            Convide amigos para conhecer o Enrosco e receba benefícios conforme as regras do programa.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Compartilhe seu código ou link exclusivo. Quando um amigo se cadastrar para conversar com os companheiros virtuais, ambos participam das vantagens e novidades antecipadas da plataforma.
          </p>
        </div>
      </div>

      {/* Espaço Visual 1: Código e Link de Indicação com Botões de Copiar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card: Código de Indicação */}
        <div className="p-5 rounded-2xl bg-[#0D142B] border border-indigo-500/25 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-rose-400 block mb-1">
              Seu Código Exclusivo
            </span>
            <p className="text-xs text-slate-400 mb-3">
              Informe aos seus amigos para utilizarem durante o cadastro:
            </p>
            <div className="px-4 py-2.5 rounded-xl bg-[#070A17] border border-dashed border-rose-400/40 flex items-center justify-between gap-3">
              <span className="font-mono text-base font-extrabold tracking-wider text-rose-300">
                {referralCode}
              </span>
              <button
                id="copy-referral-code-btn"
                onClick={handleCopyCode}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs font-semibold border border-rose-400/30 transition-all cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar código</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Card: Link Direto de Convite */}
        <div className="p-5 rounded-2xl bg-[#0D142B] border border-indigo-500/25 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-purple-400 block mb-1">
              Link Direto de Convite
            </span>
            <p className="text-xs text-slate-400 mb-3">
              Envie diretamente pelo WhatsApp, Telegram ou redes sociais:
            </p>
            <div className="px-3.5 py-2.5 rounded-xl bg-[#070A17] border border-indigo-500/30 flex items-center justify-between gap-2">
              <span className="text-xs text-slate-300 truncate font-mono">
                {referralUrl}
              </span>
              <button
                id="copy-referral-link-btn"
                onClick={handleCopyLink}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-rose-500 via-purple-600 to-indigo-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Link copiado!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Copiar link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Espaço Visual 2: Métricas de Indicações e Benefícios Recebidos (Placeholders Claros) */}
      <div className="space-y-3">
        <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400">
          Painel de Desempenho das Suas Indicações
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Métrica 1: Quantidade de indicações */}
          <div className="p-4 rounded-2xl bg-[#0D142B] border border-indigo-500/20 text-left">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400 font-medium">
                Amigos Indicados
              </span>
              <Users className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-extrabold text-slate-100">0</div>
            <span className="text-[10px] text-slate-500 mt-1 block">
              Indicações ativas registradas
            </span>
          </div>

          {/* Métrica 2: Benefícios recebidos */}
          <div className="p-4 rounded-2xl bg-[#0D142B] border border-indigo-500/20 text-left">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400 font-medium">
                Benefícios Recebidos
              </span>
              <Award className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-sm font-bold text-rose-300">Em preparação</div>
            <span className="text-[10px] text-slate-500 mt-1 block">
              Calculados conforme regras do programa
            </span>
          </div>

          {/* Métrica 3: Nível do Embaixador */}
          <div className="p-4 rounded-2xl bg-[#0D142B] border border-indigo-500/20 text-left">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400 font-medium">
                Status no Programa
              </span>
              <Sparkles className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-sm font-bold text-slate-100">Membro Inicial</div>
            <span className="text-[10px] text-slate-500 mt-1 block">
              Próximas vantagens serão liberadas aqui
            </span>
          </div>
        </div>
      </div>

      {/* Espaço Visual 3: Como funciona o programa em 3 passos */}
      <div className="p-5 rounded-2xl bg-[#090D1A]/80 border border-indigo-500/20">
        <h4 className="text-xs sm:text-sm font-bold text-slate-200 mb-3">
          Como funciona a indicação:
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-bold flex items-center justify-center mb-1.5">
              1
            </span>
            <p className="font-semibold text-slate-100">Compartilhe seu link</p>
            <p className="text-[11px] text-slate-400 mt-1">
              Copie o código ou link e envie para pessoas que você sabe que vão gostar.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold flex items-center justify-center mb-1.5">
              2
            </span>
            <p className="font-semibold text-slate-100">Seu amigo acessa</p>
            <p className="text-[11px] text-slate-400 mt-1">
              Ele cria a conta e inicia a primeira conversa com um companheiro virtual.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold flex items-center justify-center mb-1.5">
              3
            </span>
            <p className="font-semibold text-slate-100">Ambos aproveitam</p>
            <p className="text-[11px] text-slate-400 mt-1">
              Benefícios e novidades são aplicados conforme o regulamento oficial do programa.
            </p>
          </div>
        </div>
      </div>

      {/* Espaço Visual 4: Histórico de Indicações (Estado de Preparação / Placeholder) */}
      <div className="p-5 rounded-2xl bg-[#0D142B] border border-indigo-500/20 text-left">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-xs sm:text-sm font-bold text-slate-200">
            Histórico de Indicações
          </h4>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            Em tempo real
          </span>
        </div>

        {/* Empty state elegante e honesto */}
        <div className="py-8 px-4 text-center rounded-xl bg-[#070A17]/70 border border-dashed border-indigo-500/20">
          <Clock className="w-7 h-7 text-slate-500 mx-auto mb-2" />
          <p className="text-xs font-semibold text-slate-300">
            Nenhuma indicação registrada até o momento
          </p>
          <p className="text-[11px] text-slate-500 mt-1 max-w-sm mx-auto">
            Assim que seus amigos começarem a se registrar utilizando seu link exclusivo, o status de ativação e as vantagens aparecerão listados aqui.
          </p>
        </div>
      </div>

      {/* Nota de rodapé sobre o programa */}
      <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-start gap-2.5 text-xs text-slate-400">
        <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-slate-300">Termos do Programa:</span> As regras detalhadas, critérios de validação de contas e benefícios do programa Indique e Ganhe serão publicadas e atualizadas antes da vigência plena das campanhas promocionais.
        </div>
      </div>
    </InstitutionalLayout>
  );
};
