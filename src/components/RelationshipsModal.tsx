import React from 'react';
import { BoyfriendPersona, RelationshipState } from '../types';
import { BOYFRIENDS } from '../data/characters';
import { X, Heart, Sparkles, MessageCircle, ArrowRight, Award } from 'lucide-react';

interface RelationshipsModalProps {
  isOpen: boolean;
  onClose: () => void;
  relationshipStates: Record<string, RelationshipState>;
  onSelectCharacterToChat: (characterId: string) => void;
  onSelectCharacterForProfile: (characterId: string) => void;
}

export const RelationshipsModal: React.FC<RelationshipsModalProps> = ({
  isOpen,
  onClose,
  relationshipStates,
  onSelectCharacterToChat,
  onSelectCharacterForProfile,
}) => {
  if (!isOpen) return null;

  // Filtrar apenas personagens com relacionamento iniciado (pontos > 0 ou mensagens trocadas > 0)
  const activeRelationships = BOYFRIENDS.map((bf) => {
    const rel = relationshipStates[bf.id];
    return {
      character: bf,
      rel: rel || {
        characterId: bf.id,
        level: 1,
        levelName: 'Conhecendo',
        points: 0,
        pointsToNextLevel: 50,
        totalMessagesExchanged: 0,
        streakDays: 0,
        unlockedMilestones: [1],
        lastInteraction: '',
      },
    };
  }).filter((item) => item.rel.points > 0 || item.rel.totalMessagesExchanged > 0);

  const totalPoints = (Object.values(relationshipStates) as RelationshipState[]).reduce(
    (acc, rel) => acc + (rel?.points || 0),
    0
  );

  return (
    <div
      id="relationships-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md font-['Plus_Jakarta_Sans',sans-serif] animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="relationships-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[85vh] flex flex-col bg-[#090D1A] rounded-2xl border border-indigo-500/30 shadow-2xl shadow-purple-950/40 text-slate-200 overflow-hidden"
      >
        {/* Glow decorativo */}
        <div className="absolute -top-20 -left-20 w-56 h-56 bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-56 h-56 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 px-5 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-[#0D142B]/80 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center text-white shadow-md shadow-rose-950/40">
              <Heart className="w-4 h-4 fill-white text-white" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-slate-100">Meus Relacionamentos</h2>
              <p className="text-[11px] text-slate-400">
                {activeRelationships.length}{' '}
                {activeRelationships.length === 1 ? 'conexão ativa' : 'conexões ativas'} •{' '}
                {totalPoints} pts acumulados
              </p>
            </div>
          </div>

          <button
            id="close-relationships-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="relative z-10 p-4 overflow-y-auto space-y-3 flex-1 max-h-[60vh]">
          {activeRelationships.length > 0 ? (
            activeRelationships.map(({ character, rel }) => {
              const progressPct = Math.min(
                100,
                Math.round(((rel.points % 50) / (rel.pointsToNextLevel || 50)) * 100)
              );

              return (
                <div
                  key={character.id}
                  className="p-3.5 rounded-xl bg-[#0D142B]/80 border border-indigo-500/25 hover:border-rose-500/35 transition-all flex flex-col gap-2.5"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={character.avatar}
                      alt={character.name}
                      className="w-12 h-12 rounded-xl object-cover object-top border border-rose-500/30 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h3 className="text-xs font-bold text-slate-100 truncate">
                          {character.name}
                        </h3>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/25 text-rose-300 font-bold flex items-center gap-1 shrink-0">
                          <Heart className="w-2.5 h-2.5 fill-rose-400 text-rose-400" />
                          {rel.points} pts
                        </span>
                      </div>

                      <p className="text-[11px] text-indigo-300 font-medium flex items-center gap-1 mt-0.5">
                        <Award className="w-3 h-3 text-amber-400" />
                        Nível {rel.level} • {rel.levelName}
                      </p>
                    </div>
                  </div>

                  {/* Barra de Progresso do Relacionamento */}
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                      <span>Progresso para próximo nível</span>
                      <span className="font-semibold text-slate-300">{progressPct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-rose-500 via-purple-500 to-indigo-500 rounded-full transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Ações */}
                  <div className="flex items-center gap-2 pt-1 border-t border-indigo-500/15">
                    <button
                      onClick={() => {
                        onSelectCharacterToChat(character.id);
                        onClose();
                      }}
                      className="flex-1 py-1.5 px-3 rounded-lg bg-gradient-to-r from-rose-500 to-indigo-600 hover:opacity-90 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition-opacity cursor-pointer shadow-sm shadow-purple-950/30"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Conversar</span>
                    </button>
                    <button
                      onClick={() => {
                        onSelectCharacterForProfile(character.id);
                        onClose();
                      }}
                      className="py-1.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      Ver Perfil
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            /* Estado Inicial Simples e Coerente (sem inventar dados) */
            <div className="text-center py-8 px-4 flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-400 mb-3 shadow-md shadow-rose-950/20">
                <Heart className="w-7 h-7 fill-rose-500/30 text-rose-400" />
              </div>
              <h3 className="text-sm font-bold text-slate-100 mb-1">
                Nenhum relacionamento ativo ainda
              </h3>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed mb-4">
                Interaja com os companheiros da galeria para desbloquear níveis de afinidade,
                segredos e mensagens carinhosas.
              </p>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gradient-to-r from-rose-500 to-indigo-600 hover:opacity-90 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-opacity cursor-pointer shadow-md shadow-purple-950/40"
              >
                <span>Explorar Galeria</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
