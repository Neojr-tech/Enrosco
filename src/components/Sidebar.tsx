import React, { useState } from 'react';
import { BoyfriendPersona, RelationshipState, UserProfile } from '../types';
import { BOYFRIENDS } from '../data/characters';
import { Heart, MessageCircleHeart, Search, Settings, Sparkles, User, Flame } from 'lucide-react';

interface SidebarProps {
  activeCharacterId: string;
  onSelectCharacter: (characterId: string) => void;
  relationshipStates: Record<string, RelationshipState>;
  chatHistories: Record<string, { text: string; timestamp: string }[]>;
  userProfile: UserProfile;
  onOpenUserProfile: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeCharacterId,
  onSelectCharacter,
  relationshipStates,
  chatHistories,
  userProfile,
  onOpenUserProfile,
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('Todos');

  const tags = ['Todos', 'Romântico', 'Charmoso', 'Intelectual', 'Gamer', 'Elegante'];

  const filteredBoyfriends = BOYFRIENDS.filter((bf) => {
    const matchesSearch =
      bf.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bf.archetype.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bf.traits.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedTag === 'Todos') return true;
    if (selectedTag === 'Romântico') return bf.id === 'lucas-silva';
    if (selectedTag === 'Charmoso') return bf.id === 'gabriel-rocha';
    if (selectedTag === 'Intelectual') return bf.id === 'mateus-oliveira';
    if (selectedTag === 'Gamer') return bf.id === 'leo-sato';
    if (selectedTag === 'Elegante') return bf.id === 'arthur-mendonca';
    return true;
  });

  const totalHearts = (Object.values(relationshipStates) as RelationshipState[]).reduce(
    (acc, state) => acc + (state.points || 0),
    0
  );

  return (
    <aside
      id="sidebar-boyfriends"
      className={`fixed inset-y-0 left-0 z-40 w-80 sm:w-88 flex flex-col bg-white border-r border-stone-200 transition-transform duration-300 md:relative md:translate-x-0 ${
        isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'
      }`}
    >
      {/* Header */}
      <div className="p-4 border-b border-stone-200/80 bg-stone-50/70 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center text-white shadow-md shadow-rose-500/20">
              <MessageCircleHeart className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-stone-900 text-base leading-tight tracking-tight flex items-center gap-1.5">
                Namorado Virtual
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-rose-100 text-rose-700">
                  AI
                </span>
              </h1>
              <p className="text-xs text-stone-500">Biblioteca de Companheiros</p>
            </div>
          </div>

          <button
            id="open-user-profile-btn"
            onClick={onOpenUserProfile}
            title="Meu Perfil"
            className="p-2 rounded-lg text-stone-600 hover:text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-1 text-xs font-medium border border-stone-200 hover:border-rose-200"
          >
            <User className="w-4 h-4 text-rose-500" />
            <span className="max-w-[70px] truncate">{userProfile.name}</span>
          </button>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="search-boyfriend-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nome, traço..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-stone-200 rounded-lg text-stone-800 placeholder-stone-400 focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
          />
        </div>

        {/* Filter tags */}
        <div className="flex gap-1.5 overflow-x-auto py-2 scrollbar-none">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                selectedTag === tag
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Boyfriend cards list */}
      <div className="flex-1 overflow-y-auto divide-y divide-stone-100 p-2 space-y-1">
        {filteredBoyfriends.map((bf) => {
          const isActive = bf.id === activeCharacterId;
          const relState = relationshipStates[bf.id] || { level: 1, points: 0, levelName: 'Conhecendo' };
          const history = chatHistories[bf.id] || [];
          const lastMsg = history[history.length - 1];

          return (
            <button
              key={bf.id}
              id={`boyfriend-item-${bf.id}`}
              onClick={() => {
                onSelectCharacter(bf.id);
                if (onCloseMobile) onCloseMobile();
              }}
              className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start gap-3 relative group ${
                isActive
                  ? 'bg-rose-50/80 border border-rose-200 shadow-xs'
                  : 'hover:bg-stone-50 border border-transparent'
              }`}
            >
              {/* Avatar with status indicator */}
              <div className="relative shrink-0">
                <img
                  src={bf.avatar}
                  alt={bf.name}
                  referrerPolicy="no-referrer"
                  className="w-13 h-13 rounded-full object-cover ring-2 ring-stone-100 group-hover:ring-rose-200 transition-all"
                />
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <h2 className="font-semibold text-stone-900 text-sm truncate group-hover:text-rose-600 transition-colors">
                    {bf.name}
                  </h2>
                  <span className="text-[10px] text-stone-400 shrink-0 font-medium">
                    {lastMsg ? lastMsg.timestamp : 'Novo'}
                  </span>
                </div>

                <p className="text-[11px] text-stone-500 truncate mb-1">
                  {bf.archetype}
                </p>

                {/* Last message snippet */}
                <p className="text-xs text-stone-600 line-clamp-1 italic mb-1.5 font-normal">
                  {lastMsg ? lastMsg.text : bf.quote}
                </p>

                {/* Relationship status pill */}
                <div className="flex items-center justify-between text-[10px]">
                  <span className="inline-flex items-center gap-1 font-medium px-1.5 py-0.5 rounded-md bg-stone-100 text-stone-700">
                    <Sparkles className="w-3 h-3 text-rose-500" />
                    Nv. {relState.level} • {relState.levelName.split('&')[0].trim()}
                  </span>

                  <span className="inline-flex items-center gap-0.5 text-rose-600 font-semibold">
                    <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                    {relState.points} pts
                  </span>
                </div>
              </div>
            </button>
          );
        })}

        {filteredBoyfriends.length === 0 && (
          <div className="text-center py-8 text-stone-400 text-xs">
            Nenhum companheiro encontrado com esse filtro.
          </div>
        )}
      </div>

      {/* Footer stats bar */}
      <div className="p-3 border-t border-stone-200 bg-stone-50 flex items-center justify-between text-xs text-stone-600">
        <div className="flex items-center gap-1.5">
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <span className="font-medium text-stone-700">
            {totalHearts} Corações Totais
          </span>
        </div>

        <button
          onClick={onOpenUserProfile}
          className="text-stone-500 hover:text-stone-800 transition-colors flex items-center gap-1 font-medium text-[11px]"
        >
          <Settings className="w-3.5 h-3.5" />
          Configurar Perfil
        </button>
      </div>
    </aside>
  );
};
