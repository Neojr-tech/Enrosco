import React, { useState } from 'react';
import { BoyfriendPersona, RelationshipState } from '../types';
import { BOYFRIENDS } from '../data/characters';
import { Heart, ChevronDown, Check, Sparkles } from 'lucide-react';

interface ChatHeaderProps {
  boyfriend: BoyfriendPersona;
  relationship: RelationshipState;
  isTyping: boolean;
  onOpenProfile?: () => void;
  onSelectCharacter: (id: string) => void;
  onOpenUpgrade?: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  boyfriend,
  relationship,
  isTyping,
  onOpenProfile,
  onSelectCharacter,
  onOpenUpgrade,
}) => {
  const [showSwitchDropdown, setShowSwitchDropdown] = useState(false);

  return (
    <header
      id="chat-header"
      className="px-3 sm:px-4 py-2.5 bg-[#0D1326]/95 backdrop-blur-md border-b border-white/10 shrink-0 z-20 flex items-center justify-between shadow-xs relative select-none"
    >
      {/* Lado esquerdo: Avatar quadrado + Nome do personagem + Status Online */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {/* Avatar em formato QUADRADO com cantos levemente arredondados */}
        <div className="relative shrink-0">
          <img
            src={boyfriend.avatar}
            alt={boyfriend.name}
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-lg object-cover ring-1 ring-white/15 shadow-xs aspect-square"
          />
          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border border-[#0D1326] rounded-full"></span>
        </div>

        {/* Nome completo do personagem e status Online (sem características duplicadas) */}
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span
              className="font-bold text-slate-100 text-[15px] sm:text-base whitespace-nowrap text-left"
            >
              {boyfriend.name}
            </span>

            {/* Seletor compacto de troca de personagem */}
            <div className="relative shrink-0">
              <button
                id="switch-boyfriend-dropdown-btn"
                onClick={() => setShowSwitchDropdown(!showSwitchDropdown)}
                className="p-0.5 text-slate-400 hover:text-slate-200 hover:bg-white/5 rounded transition-colors cursor-pointer"
                title="Trocar de companheiro"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {/* Character switcher popup */}
              {showSwitchDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setShowSwitchDropdown(false)}
                  />
                  <div className="absolute left-0 mt-2 w-64 bg-[#0D1326] rounded-xl shadow-2xl border border-white/10 py-1.5 z-40">
                    <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      Trocar Companheiro
                    </div>
                    {BOYFRIENDS.map((bf) => (
                      <button
                        key={bf.id}
                        onClick={() => {
                          onSelectCharacter(bf.id);
                          setShowSwitchDropdown(false);
                        }}
                        className={`w-full px-3 py-2 text-left flex items-center gap-2.5 hover:bg-white/5 text-xs transition-colors cursor-pointer ${
                          bf.id === boyfriend.id ? 'bg-rose-500/10 font-semibold text-rose-300' : 'text-slate-300'
                        }`}
                      >
                        <img
                          src={bf.avatar}
                          alt={bf.name}
                          referrerPolicy="no-referrer"
                          className="w-6 h-6 rounded-md object-cover"
                        />
                        <div className="flex-1 truncate">
                          <p className="truncate font-medium">{bf.name}</p>
                          <p className="text-[10px] text-slate-400 truncate">{bf.archetype}</p>
                        </div>
                        {bf.id === boyfriend.id && <Check className="w-3.5 h-3.5 text-rose-400 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Status: Apenas Online (ou digitando...) */}
          <div className="flex items-center gap-1.5 text-[12px] leading-tight mt-0.5">
            {isTyping ? (
              <span className="text-rose-400 font-medium flex items-center gap-1 animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping"></span>
                digitando...
              </span>
            ) : (
              <span className="text-emerald-400 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Online
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Lado direito do cabeçalho do Chat: Acesso compacto a Upgrade + Nível da conversa */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {onOpenUpgrade && (
          <button
            id="chat-header-upgrade-btn"
            onClick={onOpenUpgrade}
            className="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg bg-gradient-to-r from-rose-500/20 via-purple-500/20 to-indigo-500/20 hover:from-rose-500/30 hover:via-purple-500/30 hover:to-indigo-500/30 border border-rose-400/30 hover:border-rose-400/50 text-rose-200 transition-all text-[11px] font-semibold shrink-0 cursor-pointer shadow-xs"
            title="Acessar planos e benefícios de Upgrade"
          >
            <Sparkles className="w-3 h-3 text-rose-400 shrink-0" />
            <span>Upgrade</span>
          </button>
        )}

        <div
          id="chat-header-level-display"
          className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-right shrink-0"
          title={`Nível ${relationship.level}: ${relationship.levelName} (${relationship.points} pontos)`}
        >
          <Heart className="w-3 h-3 fill-rose-500 text-rose-500 shrink-0" />
          <span className="text-[11.5px] sm:text-[12px] font-semibold text-slate-200">
            Nível {relationship.level}
          </span>
          <span className="text-slate-600 text-[10px]">•</span>
          <span className="text-[11.5px] sm:text-[12px] text-rose-400 font-medium">
            {relationship.points} pts
          </span>
        </div>
      </div>
    </header>
  );
};
