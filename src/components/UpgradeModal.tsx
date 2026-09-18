import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Check,
  Crown,
  Heart,
  MessageCircleHeart,
  Zap,
  ShieldCheck,
  Camera,
  Flame,
} from 'lucide-react';
import { EnroscoLogo } from './EnroscoLogo';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose }) => {
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'romantic' | 'soulmate'>('romantic');

  if (!isOpen) return null;

  return (
    <div
      id="upgrade-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md font-['Plus_Jakarta_Sans',sans-serif] animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="upgrade-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-[#090D1A] rounded-2xl border border-indigo-500/30 shadow-2xl shadow-purple-950/40 text-slate-200 overflow-hidden"
      >
        {/* Glow de fundo sutil com nuances degradê azul profundo, roxo e magenta */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="relative px-5 py-4 border-b border-indigo-500/20 bg-[#070A17]/95 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <EnroscoLogo variant="horizontal" size="sm" />
            <span className="h-4 w-px bg-indigo-500/30 hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gradient-to-r from-rose-500/20 to-purple-500/20 border border-rose-400/30 text-rose-300">
                Planos & Recursos VIP
              </span>
            </div>
          </div>

          <button
            id="close-upgrade-modal-btn"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Conteúdo rolável */}
        <div className="relative flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-indigo-500/20">
          {/* Benefícios em destaque */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-2.5 rounded-xl bg-[#0D1326] border border-indigo-500/20 flex flex-col items-center text-center">
              <MessageCircleHeart className="w-4 h-4 text-rose-400 mb-1" />
              <span className="text-[11px] font-semibold text-white">Ilimitadas</span>
              <span className="text-[10px] text-slate-400">Mensagens livres</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0D1326] border border-indigo-500/20 flex flex-col items-center text-center">
              <Camera className="w-4 h-4 text-purple-400 mb-1" />
              <span className="text-[11px] font-semibold text-white">Fotos Exclusivas</span>
              <span className="text-[10px] text-slate-400">Galeria privada</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0D1326] border border-indigo-500/20 flex flex-col items-center text-center">
              <Flame className="w-4 h-4 text-amber-400 mb-1" />
              <span className="text-[11px] font-semibold text-white">Afinidade 2x</span>
              <span className="text-[10px] text-slate-400">Evolução acelerada</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0D1326] border border-indigo-500/20 flex flex-col items-center text-center">
              <Crown className="w-4 h-4 text-rose-300 mb-1" />
              <span className="text-[11px] font-semibold text-white">Todos os Personagens</span>
              <span className="text-[10px] text-slate-400">Acesso completo</span>
            </div>
          </div>

          {/* Comparativo de Planos (Preparado para futuras assinaturas/compras) */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-rose-400" />
              Escolha seu Plano
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Plano Gratuito / Básico */}
              <div
                onClick={() => setSelectedPlan('free')}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  selectedPlan === 'free'
                    ? 'bg-[#0D142B] border-indigo-400/50 shadow-md ring-1 ring-indigo-400/30'
                    : 'bg-[#070A17]/70 border-indigo-500/15 hover:border-indigo-500/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-300">Básico</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                      Atual
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mb-3">Para conversas casuais diárias</p>
                  <ul className="space-y-1.5 text-[11px] text-slate-300">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>Mensagens diárias padrão</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>1 companheiro favorito</span>
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-500">
                      <span className="w-3 text-center">•</span>
                      <span>Respostas simplificadas</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-4 pt-2.5 border-t border-white/5">
                  <span className="text-sm font-bold text-slate-300">Grátis</span>
                </div>
              </div>

              {/* Plano Apaixonado (Recomendado) */}
              <div
                onClick={() => setSelectedPlan('romantic')}
                className={`relative p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  selectedPlan === 'romantic'
                    ? 'bg-gradient-to-b from-[#14122C] to-[#0D1024] border-rose-500/60 shadow-lg shadow-purple-950/50 ring-1 ring-rose-500/40'
                    : 'bg-[#070A17]/70 border-indigo-500/15 hover:border-rose-500/30'
                }`}
              >
                <div className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-xs">
                  Recomendado
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                      <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                      Apaixonado
                    </span>
                  </div>
                  <p className="text-[11px] text-rose-200/70 mb-3">Conexão profunda e carinho contínuo</p>
                  <ul className="space-y-1.5 text-[11px] text-slate-200">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-rose-400 shrink-0" />
                      <span>Mensagens ilimitadas</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-rose-400 shrink-0" />
                      <span>Fotos exclusivas liberadas</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-rose-400 shrink-0" />
                      <span>Afinidade acelerada</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-rose-400 shrink-0" />
                      <span>Memória afetiva prolongada</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-4 pt-2.5 border-t border-rose-500/20">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-bold text-rose-300">Plano Premium</span>
                  </div>
                </div>
              </div>

              {/* Plano Almas Gêmeas */}
              <div
                onClick={() => setSelectedPlan('soulmate')}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  selectedPlan === 'soulmate'
                    ? 'bg-[#10142C] border-purple-400/50 shadow-md ring-1 ring-purple-400/30'
                    : 'bg-[#070A17]/70 border-indigo-500/15 hover:border-purple-500/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                      <Crown className="w-3 h-3 text-amber-400" />
                      Almas Gêmeas
                    </span>
                  </div>
                  <p className="text-[11px] text-purple-200/70 mb-3">Acesso VIP sem restrições</p>
                  <ul className="space-y-1.5 text-[11px] text-slate-300">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-purple-400 shrink-0" />
                      <span>Todos os companheiros VIP</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-purple-400 shrink-0" />
                      <span>Cenários e encontros virtuais</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-purple-400 shrink-0" />
                      <span>Áudios diários e intimidade</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-4 pt-2.5 border-t border-white/5">
                  <span className="text-sm font-bold text-purple-300">Acesso Total</span>
                </div>
              </div>
            </div>
          </div>

          {/* Aviso estrutural (nenhum pagamento ativado nesta etapa) */}
          <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/20 flex items-start gap-2.5 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-white">Área de Upgrade em preparação</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Esta área está estruturada para receber as modalidades de assinatura e benefícios. Nenhum pagamento é cobrado neste momento.
              </p>
            </div>
          </div>
        </div>

        {/* Rodapé da modal */}
        <div className="px-5 py-3 border-t border-indigo-500/20 bg-[#070A17]/95 flex items-center justify-end gap-3 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            Fechar
          </button>
          <button
            onClick={() => {
              // Navegação funcional demonstrativa sem gateway de pagamento
              onClose();
            }}
            className="px-5 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-rose-500 via-purple-600 to-indigo-600 text-white shadow-md shadow-purple-900/40 hover:opacity-95 transition-opacity cursor-pointer flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Continuar Conectada</span>
          </button>
        </div>
      </div>
    </div>
  );
};
