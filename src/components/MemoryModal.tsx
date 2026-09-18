import React, { useState } from 'react';
import { X, Brain, Sparkles, Clock, Heart, BookOpen, BookmarkCheck, Shield, ChevronRight } from 'lucide-react';
import { RelationshipState } from '../types';
import { BOYFRIENDS } from '../data/characters';

interface MemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  relationshipStates: Record<string, RelationshipState>;
  onSelectCharacter?: (id: string) => void;
}

export const MemoryModal: React.FC<MemoryModalProps> = ({
  isOpen,
  onClose,
  relationshipStates,
  onSelectCharacter,
}) => {
  const [activeTab, setActiveTab] = useState<'lembrancas' | 'marcos' | 'fatos'>('lembrancas');

  if (!isOpen) return null;

  // Filtrar companheiros com quem já houve alguma interação
  const activeCharacters = BOYFRIENDS.map((bf) => ({
    bf,
    rel: relationshipStates[bf.id] || {
      level: 1,
      levelName: 'Conhecendo',
      points: 0,
      pointsToNextLevel: 50,
      totalMessagesExchanged: 0,
      streakDays: 0,
      unlockedMilestones: [1],
      lastInteraction: '',
    },
  })).filter((item) => item.rel.points > 0 || item.rel.totalMessagesExchanged > 0);

  return (
    <div
      id="memory-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md font-['Plus_Jakarta_Sans',sans-serif] animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="memory-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[90vh] flex flex-col bg-[#090D1A]/95 border border-indigo-500/30 rounded-2xl shadow-2xl shadow-purple-950/40 overflow-hidden text-slate-100"
      >
        {/* Header do Modal */}
        <div className="p-4 sm:p-5 border-b border-indigo-500/20 flex items-center justify-between bg-gradient-to-r from-rose-500/10 via-purple-600/10 to-indigo-600/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 via-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-purple-950/40">
              <Brain className="w-5 h-5 text-rose-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base sm:text-lg text-slate-100">
                  Memória do Enrosco
                </h3>
                <span className="text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded bg-purple-500/20 border border-purple-400/30 text-purple-300">
                  Contexto
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Informações e lembranças acumuladas das suas interações afetivas
              </p>
            </div>
          </div>

          <button
            id="close-memory-modal-btn"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-white/5 rounded-xl transition-colors cursor-pointer"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Abas de Navegação Interna da Memória */}
        <div className="px-4 pt-3 border-b border-indigo-500/20 flex items-center gap-2 bg-[#0D142B]/50">
          <button
            onClick={() => setActiveTab('lembrancas')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'lembrancas'
                ? 'border-rose-400 text-rose-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span>Lembranças Acumuladas</span>
          </button>
          <button
            onClick={() => setActiveTab('marcos')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'marcos'
                ? 'border-rose-400 text-rose-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Linha do Tempo</span>
          </button>
          <button
            onClick={() => setActiveTab('fatos')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'fatos'
                ? 'border-rose-400 text-rose-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Preferências & Fatos</span>
          </button>
        </div>

        {/* Conteúdo Principal */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* Card Explicativo de Contexto Futuro */}
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-purple-900/20 via-indigo-900/20 to-rose-900/20 border border-indigo-500/25 flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-purple-300 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300 space-y-1">
              <p className="font-semibold text-slate-100">
                Como funciona a Memória dos seus Companheiros:
              </p>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Conforme você conversa com cada companheiro no Enrosco, detalhes importantes como seus gostos, momentos compartilhados e apelidos são preservados no contexto de cada relacionamento.
              </p>
            </div>
          </div>

          {activeTab === 'lembrancas' && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Memórias por Companheiro
              </h4>

              {activeCharacters.length > 0 ? (
                <div className="space-y-2.5">
                  {activeCharacters.map(({ bf, rel }) => (
                    <div
                      key={bf.id}
                      className="p-3 rounded-xl bg-[#0D142B]/80 border border-indigo-500/20 flex items-center justify-between gap-3 hover:border-indigo-400/40 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={bf.avatar}
                          alt={bf.name}
                          className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/30 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-100 truncate">
                            {bf.name}
                          </p>
                          <p className="text-[11px] text-rose-300 truncate">
                            {rel.levelName} • Nv. {rel.level}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {rel.points} pontos de afinidade acumulados
                          </p>
                        </div>
                      </div>

                      {onSelectCharacter && (
                        <button
                          onClick={() => {
                            onClose();
                            onSelectCharacter(bf.id);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-[11px] font-medium border border-white/10 flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                        >
                          <span>Ver</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 px-4 bg-[#0D142B]/40 rounded-xl border border-indigo-500/15">
                  <Brain className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-slate-300 mb-1">
                    Nenhuma lembrança acumulada ainda
                  </p>
                  <p className="text-[11px] text-slate-400 max-w-sm mx-auto">
                    Inicie uma conversa na Galeria para que seus companheiros comecem a registrar lembranças sobre você.
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'marcos' && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Linha do Tempo & Conquistas Afetivas
              </h4>
              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-[#0D142B]/60 border border-indigo-500/20 flex items-center gap-3">
                  <Heart className="w-4 h-4 text-rose-400 shrink-0" />
                  <div className="text-xs">
                    <p className="font-semibold text-slate-200">Primeiro Encontro</p>
                    <p className="text-slate-400 text-[11px]">Você começou sua jornada no Enrosco</p>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#0D142B]/60 border border-indigo-500/20 flex items-center gap-3 opacity-60">
                  <Clock className="w-4 h-4 text-purple-400 shrink-0" />
                  <div className="text-xs">
                    <p className="font-semibold text-slate-200">Conversas Contínuas (Em breve)</p>
                    <p className="text-slate-400 text-[11px]">Marcos de tempo e datas importantes lembradas pelos avatares</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fatos' && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Fatos & Preferências Pessoais
              </h4>
              <div className="p-4 rounded-xl bg-[#0D142B]/60 border border-indigo-500/20 text-xs text-slate-300 space-y-2">
                <p className="text-slate-400 text-[11px]">
                  Os companheiros virtuais lembrarão de detalhes que você compartilhar no bate-papo:
                </p>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2 rounded-lg bg-black/20 border border-white/5">
                    ☕ Bebidas & Comidas
                  </div>
                  <div className="p-2 rounded-lg bg-black/20 border border-white/5">
                    🎵 Músicas & Hobbies
                  </div>
                  <div className="p-2 rounded-lg bg-black/20 border border-white/5">
                    💼 Rotina & Humor
                  </div>
                  <div className="p-2 rounded-lg bg-black/20 border border-white/5">
                    ✨ Apelido Favorito
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Rodapé do Modal */}
        <div className="p-3.5 sm:p-4 border-t border-indigo-500/20 bg-[#070A17]/90 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
            <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Memórias privadas e confidenciais</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 via-purple-600 to-indigo-600 text-white font-semibold hover:opacity-95 transition-opacity cursor-pointer shadow-md shadow-purple-950/40"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
