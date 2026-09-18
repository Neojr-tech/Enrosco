import React from 'react';
import { BoyfriendPersona, ChatMessage, RelationshipState } from '../types';
import { BOYFRIENDS } from '../data/characters';
import { X, MessageSquare, Heart, Clock, ChevronRight } from 'lucide-react';

interface ConversationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  chatHistories: Record<string, ChatMessage[]>;
  relationshipStates: Record<string, RelationshipState>;
  onSelectCharacterToChat: (characterId: string) => void;
}

export const ConversationsModal: React.FC<ConversationsModalProps> = ({
  isOpen,
  onClose,
  chatHistories,
  relationshipStates,
  onSelectCharacterToChat,
}) => {
  if (!isOpen) return null;

  // Filtrar personagens que possuem mensagens ou ordenar por histórico existente
  const charactersWithChat = BOYFRIENDS.map((bf) => {
    const history = chatHistories[bf.id] || [];
    const rel = relationshipStates[bf.id];
    const lastMsg = history.length > 0 ? history[history.length - 1] : null;
    return {
      character: bf,
      history,
      rel,
      lastMsg,
      hasChat: history.length > 0 || (rel && rel.points > 0),
    };
  }).sort((a, b) => {
    if (a.hasChat && !b.hasChat) return -1;
    if (!a.hasChat && b.hasChat) return 1;
    return 0;
  });

  return (
    <div
      id="conversations-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md font-['Plus_Jakarta_Sans',sans-serif] animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="conversations-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[85vh] flex flex-col bg-[#090D1A] rounded-2xl border border-indigo-500/30 shadow-2xl shadow-purple-950/40 text-slate-200 overflow-hidden"
      >
        {/* Glow decorativo sutil */}
        <div className="absolute -top-20 -left-20 w-56 h-56 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-56 h-56 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="relative z-10 px-5 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-[#0D142B]/80 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-500 via-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-purple-950/40">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-slate-100">Conversas</h2>
              <p className="text-[11px] text-slate-400">Suas mensagens e bate-papos ativos</p>
            </div>
          </div>

          <button
            id="close-conversations-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Conversations */}
        <div className="relative z-10 p-4 overflow-y-auto space-y-2 flex-1 max-h-[60vh]">
          {charactersWithChat.map(({ character, history, rel, lastMsg, hasChat }) => (
            <div
              key={character.id}
              onClick={() => {
                onSelectCharacterToChat(character.id);
                onClose();
              }}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                hasChat
                  ? 'bg-[#0D142B]/70 hover:bg-[#131D3E] border-indigo-500/25 hover:border-rose-500/40'
                  : 'bg-[#090D1A]/60 hover:bg-[#0D142B]/80 border-slate-800 hover:border-indigo-500/20 opacity-85'
              }`}
            >
              {/* Avatar com badge de online */}
              <div className="relative shrink-0">
                <img
                  src={character.avatar}
                  alt={character.name}
                  className="w-12 h-12 rounded-xl object-cover object-top border border-indigo-500/30"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#090D1A] rounded-full" />
              </div>

              {/* Informações da conversa */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <h3 className="text-xs font-bold text-slate-100 truncate flex items-center gap-1.5">
                    {character.name}
                    {rel && rel.points > 0 && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-rose-500/15 border border-rose-500/25 text-rose-300 flex items-center gap-0.5 font-semibold">
                        <Heart className="w-2.5 h-2.5 fill-rose-400 text-rose-400" />
                        {rel.points} pts
                      </span>
                    )}
                  </h3>
                  {lastMsg && (
                    <span className="text-[10px] text-slate-400 shrink-0 flex items-center gap-0.5">
                      <Clock className="w-2.5 h-2.5" />
                      {lastMsg.timestamp}
                    </span>
                  )}
                </div>

                <p className="text-[11px] text-slate-300 truncate">
                  {lastMsg ? lastMsg.text : character.initialGreeting}
                </p>
                <p className="text-[9.5px] text-slate-500 mt-0.5 truncate">
                  {character.archetype} • {character.age} anos
                </p>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
