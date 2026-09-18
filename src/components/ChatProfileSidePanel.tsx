import React, { useState } from 'react';
import { BoyfriendPersona } from '../types';
import {
  MapPin,
  Briefcase,
  Heart,
  BookOpen,
  Sparkles,
  Compass,
  Calendar,
  User,
  Coffee,
} from 'lucide-react';

interface ChatProfileSidePanelProps {
  boyfriend: BoyfriendPersona;
  onBackToGallery?: () => void;
  onResetChat?: () => void;
  onOpenUpgrade?: () => void;
}

export const ChatProfileSidePanel: React.FC<ChatProfileSidePanelProps> = ({
  boyfriend,
  onBackToGallery,
  onResetChat,
  onOpenUpgrade,
}) => {
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  return (
    <aside
      id="chat-character-profile-panel"
      className="hidden md:flex flex-col w-[250px] lg:w-[275px] xl:w-[295px] shrink-0 h-full md:h-[94vh] md:max-h-[94vh] bg-[#090D1A] md:rounded-l-2xl md:border-y md:border-l md:border-indigo-500/25 md:shadow-2xl md:shadow-black/80 overflow-hidden font-['Plus_Jakarta_Sans',sans-serif] select-none pointer-events-auto"
      aria-label={`Perfil lateral de ${boyfriend.name}`}
    >
      {/* Topo do painel: [ Nome do Personagem ] à esquerda | [ Galeria ] / [ Limpar conversa ] à direita */}
      <div className="px-4 py-3 border-b border-indigo-500/20 bg-[#070A17]/95 shrink-0">
        <div className="flex items-center justify-between gap-3">
          {/* Lado esquerdo do topo: Nome completo do personagem */}
          <div className="min-w-0 flex-1">
            <h2
              id="chat-panel-character-name"
              className="text-[16px] lg:text-[17px] font-bold text-white tracking-tight truncate leading-tight"
              title={boyfriend.name}
            >
              {boyfriend.name}
            </h2>
            <p className="text-[11px] text-rose-300/80 truncate font-medium mt-0.5">
              {boyfriend.archetype}
            </p>
          </div>

          {/* Lado direito do topo: Galeria e Limpar conversa em disposição vertical compacta */}
          <div className="relative flex flex-col items-end justify-center gap-1 shrink-0">
            {onBackToGallery && (
              <button
                id="panel-back-to-gallery-btn"
                onClick={onBackToGallery}
                className="text-[12px] font-medium text-slate-300 hover:text-white transition-colors cursor-pointer leading-none"
                title="Voltar para a Galeria"
              >
                Galeria
              </button>
            )}

            {onResetChat && (
              <button
                id="panel-reset-chat-btn"
                onClick={() => setShowResetConfirm(true)}
                className="text-[12px] text-slate-400 hover:text-rose-300 transition-colors cursor-pointer leading-none"
                title="Limpar mensagens desta conversa"
              >
                Limpar conversa
              </button>
            )}

            {/* Modal de confirmação para Limpar Conversa */}
            {showResetConfirm && (
              <>
                <div
                  className="fixed inset-0 z-50"
                  onClick={() => setShowResetConfirm(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-64 bg-[#0D1326] rounded-xl shadow-2xl border border-white/10 p-3.5 z-50">
                  <p className="text-xs font-medium text-slate-200 mb-1">
                    Deseja reiniciar a conversa com {boyfriend.name}?
                  </p>
                  <p className="text-[11px] text-slate-400 mb-3">
                    As mensagens serão limpas e ele enviará uma nova saudação carinhosa.
                  </p>
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setShowResetConfirm(false)}
                      className="px-2.5 py-1 text-xs text-slate-300 hover:bg-white/10 rounded-md font-medium cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={() => {
                        if (onResetChat) onResetChat();
                        setShowResetConfirm(false);
                      }}
                      className="px-2.5 py-1 text-xs bg-rose-600 hover:bg-rose-700 text-white rounded-md font-medium shadow-xs cursor-pointer"
                    >
                      Reiniciar
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Conteúdo com rolagem vertical própria e independente */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-slate-200 select-text scrollbar-thin scrollbar-thumb-indigo-500/20 scrollbar-track-transparent">
        {/* [ Imagem ] do personagem: Avatar quadrado com cantos suaves */}
        <div className="relative rounded-xl overflow-hidden border border-indigo-500/20 shadow-md aspect-square bg-[#070A17] shrink-0">
          <img
            id="chat-panel-character-image"
            src={boyfriend.avatar}
            alt={boyfriend.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Acesso discreto a Upgrade no perfil (não ocupa espaço importante da ficha) */}
        {onOpenUpgrade && (
          <button
            id="panel-character-upgrade-btn"
            onClick={onOpenUpgrade}
            className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-rose-500/15 via-purple-500/15 to-indigo-500/15 hover:from-rose-500/25 hover:via-purple-500/25 hover:to-indigo-500/25 border border-rose-500/25 hover:border-rose-400/40 text-[11px] text-slate-200 transition-all group cursor-pointer shadow-xs"
            title="Conhecer planos e benefícios de Upgrade"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-rose-400 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="font-semibold text-rose-200">Upgrade</span>
              <span className="text-[10px] text-slate-400 truncate">• Benefícios & Planos</span>
            </div>
            <span className="text-[9.5px] font-bold text-rose-400 uppercase tracking-wider shrink-0">
              Ver →
            </span>
          </button>
        )}

        {/* Características & Personalidade */}
        {boyfriend.traits && boyfriend.traits.length > 0 && (
          <section aria-labelledby="sidepanel-traits-heading" className="space-y-1.5">
            <h3
              id="sidepanel-traits-heading"
              className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              Características
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {boyfriend.traits.map((trait, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 text-[11px] rounded-md bg-indigo-950/70 border border-indigo-400/20 text-indigo-200 font-medium"
                >
                  {trait}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Sobre / Descrição & Citação */}
        {boyfriend.bio && (
          <section aria-labelledby="sidepanel-bio-heading" className="space-y-1.5">
            <h3
              id="sidepanel-bio-heading"
              className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-1.5"
            >
              <Heart className="w-3 h-3 text-rose-400" />
              Descrição
            </h3>
            <p className="text-[12px] text-slate-300 leading-relaxed bg-[#070A17]/60 p-2.5 rounded-xl border border-indigo-500/15">
              {boyfriend.bio}
            </p>
          </section>
        )}

        {boyfriend.quote && (
          <div className="p-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/15 text-[12px] italic text-slate-300 leading-relaxed">
            "{boyfriend.quote}"
          </div>
        )}

        {/* Ficha do Personagem */}
        <section aria-labelledby="sidepanel-info-heading" className="space-y-1.5">
          <h3
            id="sidepanel-info-heading"
            className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-1.5"
          >
            <User className="w-3 h-3 text-indigo-400" />
            Ficha
          </h3>

          <div className="grid grid-cols-1 gap-1.5 text-[12px] bg-[#070A17]/70 p-2.5 rounded-xl border border-indigo-500/15">
            <div className="flex items-center justify-between text-slate-300 py-0.5">
              <span className="text-slate-400 text-[11px] flex items-center gap-1">
                <Calendar className="w-3 h-3 text-slate-400" /> Idade
              </span>
              <span className="font-medium text-white">{boyfriend.age} anos</span>
            </div>

            <div className="flex items-center justify-between text-slate-300 py-0.5 border-t border-white/5">
              <span className="text-slate-400 text-[11px] flex items-center gap-1">
                <Briefcase className="w-3 h-3 text-slate-400" /> Profissão
              </span>
              <span className="font-medium text-white text-right truncate max-w-[150px]" title={boyfriend.occupation}>
                {boyfriend.occupation}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-300 py-0.5 border-t border-white/5">
              <span className="text-slate-400 text-[11px] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-400" /> Local
              </span>
              <span className="font-medium text-white text-right truncate max-w-[150px]" title={boyfriend.location}>
                {boyfriend.location}
              </span>
            </div>

            {boyfriend.physicalDescription && (
              <div className="pt-1.5 border-t border-white/5 text-[11px] text-slate-300 leading-relaxed">
                <span className="text-slate-400 font-medium block mb-0.5">Aparência física:</span>
                {boyfriend.physicalDescription}
              </div>
            )}
          </div>
        </section>

        {/* História */}
        {boyfriend.characterHistory && (
          <section aria-labelledby="sidepanel-history-heading" className="space-y-1.5">
            <h3
              id="sidepanel-history-heading"
              className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-1.5"
            >
              <BookOpen className="w-3 h-3 text-blue-400" />
              História
            </h3>
            <div className="text-[12px] text-slate-300 leading-relaxed bg-[#070A17]/60 p-2.5 rounded-xl border border-indigo-500/15 space-y-2">
              <p>{boyfriend.characterHistory}</p>
            </div>
          </section>
        )}

        {/* Interesses & Hobbies */}
        {boyfriend.hobbies && boyfriend.hobbies.length > 0 && (
          <section aria-labelledby="sidepanel-hobbies-heading" className="space-y-1.5">
            <h3
              id="sidepanel-hobbies-heading"
              className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-1.5"
            >
              <Compass className="w-3 h-3 text-emerald-400" />
              Interesses & Hobbies
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {boyfriend.hobbies.map((hobby, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 text-[11px] rounded-md bg-purple-950/60 border border-purple-400/20 text-purple-200 font-medium"
                >
                  {hobby}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Preferências & Encontro Ideal */}
        {boyfriend.favoriteThings && (
          <section aria-labelledby="sidepanel-favorites-heading" className="space-y-1.5">
            <h3
              id="sidepanel-favorites-heading"
              className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-1.5"
            >
              <Coffee className="w-3 h-3 text-pink-400" />
              Preferências
            </h3>
            <div className="text-[11px] bg-[#070A17]/70 p-2.5 rounded-xl border border-indigo-500/15 space-y-1.5 text-slate-300">
              {boyfriend.favoriteThings.music && (
                <div>
                  <span className="text-slate-400 block">Música:</span>
                  <span className="text-white font-medium">{boyfriend.favoriteThings.music}</span>
                </div>
              )}
              {boyfriend.favoriteThings.food && (
                <div className="pt-1 border-t border-white/5">
                  <span className="text-slate-400 block">Comida favorita:</span>
                  <span className="text-white font-medium">{boyfriend.favoriteThings.food}</span>
                </div>
              )}
              {boyfriend.favoriteThings.place && (
                <div className="pt-1 border-t border-white/5">
                  <span className="text-slate-400 block">Lugar favorito:</span>
                  <span className="text-white font-medium">{boyfriend.favoriteThings.place}</span>
                </div>
              )}
              {boyfriend.favoriteThings.dateIdea && (
                <div className="pt-1 border-t border-white/5">
                  <span className="text-slate-400 block">Encontro ideal:</span>
                  <span className="text-white font-medium">{boyfriend.favoriteThings.dateIdea}</span>
                </div>
              )}
              {boyfriend.loveLanguage && (
                <div className="pt-1 border-t border-white/5">
                  <span className="text-slate-400 block">Linguagem do amor:</span>
                  <span className="text-pink-300 font-medium">{boyfriend.loveLanguage}</span>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </aside>
  );
};
