import React from 'react';
import { BoyfriendPersona, RelationshipState } from '../types';
import { RELATIONSHIP_MILESTONES } from '../data/characters';
import { X, Heart, Sparkles, MapPin, Briefcase, Music, Utensils, Compass, CalendarHeart, Award, RotateCcw } from 'lucide-react';

interface ProfileDrawerProps {
  boyfriend: BoyfriendPersona;
  relationship: RelationshipState;
  isOpen: boolean;
  onClose: () => void;
  onResetBoyfriendRelationship: (characterId: string) => void;
}

export const ProfileDrawer: React.FC<ProfileDrawerProps> = ({
  boyfriend,
  relationship,
  isOpen,
  onClose,
  onResetBoyfriendRelationship,
}) => {
  if (!isOpen) return null;

  const currentMilestone =
    RELATIONSHIP_MILESTONES.find((m) => m.level === relationship.level) ||
    RELATIONSHIP_MILESTONES[0];
  const nextMilestone = RELATIONSHIP_MILESTONES.find(
    (m) => m.level === relationship.level + 1
  );

  const prevRequired = currentMilestone.requiredPoints;
  const nextRequired = nextMilestone ? nextMilestone.requiredPoints : prevRequired + 100;
  const progressPercent = nextMilestone
    ? Math.min(100, Math.max(0, Math.round(((relationship.points - prevRequired) / (nextRequired - prevRequired)) * 100)))
    : 100;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div
        id="boyfriend-profile-drawer"
        className="relative w-full max-w-md bg-white h-full shadow-2xl overflow-y-auto flex flex-col z-10 border-l border-stone-200 animate-in slide-in-from-right duration-300"
      >
        {/* Banner with close button */}
        <div className={`relative h-40 bg-gradient-to-r ${boyfriend.bannerGradient} p-4 flex items-start justify-between`}>
          <div className="px-2.5 py-1 bg-black/30 backdrop-blur-md rounded-full text-white text-xs font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Perfil do Companheiro</span>
          </div>

          <button
            id="close-profile-drawer-btn"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
            title="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Avatar & Header */}
        <div className="px-6 pb-4 -mt-16 relative">
          <div className="flex items-end justify-between mb-3">
            <img
              src={boyfriend.avatar}
              alt={boyfriend.name}
              referrerPolicy="no-referrer"
              className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white shadow-lg"
            />

            <div className="text-right">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 font-semibold text-xs border border-rose-200">
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                {relationship.points} Corações
              </span>
            </div>
          </div>

          <h2 className="text-xl font-bold text-stone-900">{boyfriend.name}</h2>
          <p className="text-sm font-medium text-rose-600 mb-2">{boyfriend.archetype}</p>

          <div className="flex flex-wrap gap-y-1 gap-x-3 text-xs text-stone-500">
            <span className="flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5" />
              {boyfriend.occupation} ({boyfriend.age} anos)
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {boyfriend.location}
            </span>
          </div>
        </div>

        {/* Content sections */}
        <div className="px-6 py-2 space-y-5 flex-1">
          {/* Quote */}
          <div className="p-3 bg-stone-50 border-l-4 border-rose-500 rounded-r-xl italic text-xs text-stone-700">
            "{boyfriend.quote}"
          </div>

          {/* Relationship Status Progress Box */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-rose-50 to-orange-50/50 border border-rose-100 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-rose-500 text-white flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-stone-900">
                    Nível {relationship.level}: {currentMilestone.title}
                  </h3>
                  <p className="text-[11px] text-stone-500">{currentMilestone.description}</p>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div>
              <div className="flex justify-between text-[11px] text-stone-600 font-medium mb-1">
                <span>Progresso para próximo nível</span>
                <span>
                  {nextMilestone
                    ? `${relationship.points}/${nextMilestone.requiredPoints} pts`
                    : 'Nível Máximo Atingido!'}
                </span>
              </div>
              <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-rose-500 to-rose-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Unlocked perks */}
            <div className="pt-2 border-t border-rose-200/60">
              <span className="text-[11px] font-bold text-stone-700 uppercase tracking-wider block mb-1.5">
                Vantagens do Vínculo Atual:
              </span>
              <ul className="space-y-1">
                {currentMilestone.perks.map((perk, i) => (
                  <li key={i} className="text-xs text-stone-600 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0"></span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Biography */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
              Sobre Ele
            </h4>
            <p className="text-xs text-stone-700 leading-relaxed bg-stone-50/70 p-3 rounded-xl border border-stone-200/70">
              {boyfriend.bio}
            </p>
          </div>

          {/* Traits */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
              Personalidade
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {boyfriend.traits.map((trait) => (
                <span
                  key={trait}
                  className="px-2.5 py-1 bg-stone-100 text-stone-700 text-xs font-medium rounded-lg"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          {/* Favorite things */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
              Gostos & Afinidades
            </h4>

            <div className="grid grid-cols-1 gap-2 text-xs">
              <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200/70 flex items-start gap-2.5">
                <Music className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-stone-800 block">Estilo Musical:</span>
                  <span className="text-stone-600">{boyfriend.favoriteThings.music}</span>
                </div>
              </div>

              <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200/70 flex items-start gap-2.5">
                <Utensils className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-stone-800 block">Comida Favorita:</span>
                  <span className="text-stone-600">{boyfriend.favoriteThings.food}</span>
                </div>
              </div>

              <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200/70 flex items-start gap-2.5">
                <Compass className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-stone-800 block">Lugar Especial:</span>
                  <span className="text-stone-600">{boyfriend.favoriteThings.place}</span>
                </div>
              </div>

              <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200/70 flex items-start gap-2.5">
                <CalendarHeart className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-stone-800 block">Ideia de Encontro Perfeito:</span>
                  <span className="text-stone-600">{boyfriend.favoriteThings.dateIdea}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Nicknames he likes to call you */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
              Apelidos Carinhosos Que Ele Usa
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {boyfriend.customNicknamesForUser.map((nick) => (
                <span
                  key={nick}
                  className="px-2.5 py-1 bg-rose-50 text-rose-700 text-xs font-medium rounded-full border border-rose-200"
                >
                  "{nick}"
                </span>
              ))}
            </div>
          </div>

          {/* Reset Relationship Action */}
          <div className="pt-4 border-t border-stone-200">
            <button
              onClick={() => {
                if (window.confirm(`Tem certeza que deseja zerar a afinidade com ${boyfriend.name}?`)) {
                  onResetBoyfriendRelationship(boyfriend.id);
                }
              }}
              className="w-full py-2 px-3 text-xs text-stone-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-stone-200 hover:border-red-200 flex items-center justify-center gap-1.5 font-medium"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar Afinidade deste Namorado
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
