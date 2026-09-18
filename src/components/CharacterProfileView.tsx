import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BoyfriendPersona, RelationshipState } from '../types';
import {
  ArrowLeft,
  MessageCircle,
  MapPin,
  Sparkles,
  User,
  X,
  ThumbsUp,
  ThumbsDown,
  BookOpen,
  Compass,
  Plus,
  ShieldAlert,
  Trash2,
  Check,
  Eye,
  Users,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface CharacterProfileViewProps {
  boyfriend: BoyfriendPersona;
  relationship?: RelationshipState;
  allCharacters?: BoyfriendPersona[];
  onSelectCharacter?: (characterId: string) => void;
  onBackToGallery: () => void;
  onStartRelationship: (characterId: string, initialContext?: string) => void;
  onResetRelationship?: (characterId: string) => void;
  onBlockAvatar?: (characterId: string) => void;
  onDeleteAvatar?: (characterId: string) => void;
}

// Formata as características resumidas no padrão: característica 1 · característica 2 · característica 3
function getSummarizedTraits(boyfriend: BoyfriendPersona): string {
  let clean = boyfriend.archetype
    .replace(/^[OA]s?\s+/i, '')
    .replace(/,\s*/g, ' · ')
    .replace(/\s+&\s+/g, ' · ')
    .replace(/\s+e\s+/g, ' · ');

  clean = clean
    .replace(/Romântico\s+Atencioso/i, 'Romântico · Atencioso')
    .replace(/Intelectual\s+Calmo/i, 'Intelectual · Calmo')
    .replace(/Golden\s+Retriever\s+Gamer/i, 'Golden Retriever · Gamer')
    .replace(/Gamer\s+Alto\s+Astral/i, 'Gamer · Alto Astral')
    .replace(/Executivo\s+Elegante/i, 'Executivo · Elegante')
    .replace(/Atleta\s+Aventureiro/i, 'Atleta · Aventureiro');

  return clean;
}

export const CharacterProfileView: React.FC<CharacterProfileViewProps> = ({
  boyfriend,
  allCharacters = [],
  onSelectCharacter,
  onBackToGallery,
  onStartRelationship,
  onBlockAvatar,
  onDeleteAvatar,
}) => {
  // Galeria de imagens do personagem
  const allImages = [
    boyfriend.avatar,
    ...(boyfriend.galleryImages || []),
  ];
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Redefinir estados internos quando o personagem selecionado mudar
  useEffect(() => {
    setActiveImageIndex(0);
    const savedVote = localStorage.getItem(`profile_vote_${boyfriend.id}`);
    setFeedbackVote(savedVote === 'like' || savedVote === 'dislike' ? savedVote : null);
    setFeedbackComment(localStorage.getItem(`profile_comment_${boyfriend.id}`) || '');
    setIsBlocked(localStorage.getItem(`profile_blocked_${boyfriend.id}`) === 'true');
    setConfirmBlock(false);
    setConfirmDelete(false);

    // Recuperar história personalizada salva exclusivamente para este personagem
    const savedStory = localStorage.getItem(`profile_custom_story_${boyfriend.id}`) || '';
    setCustomStoryText(savedStory);
    setIsCustomStoryOpen(Boolean(savedStory.trim()));
    setSelectedStoryIndex(0);
  }, [boyfriend.id]);

  // Situações narrativas reais para iniciar a conversa
  const suggestedStories = [
    {
      id: 'spontaneous',
      title: 'Mensagem espontânea do dia a dia',
      preview: boyfriend.initialGreeting,
    },
    {
      id: 'break',
      title: 'Pausa rápida na rotina para conversar',
      preview: 'Consegui uma pausa aqui e a primeira coisa que fiz foi pensar em como você está.',
    },
    {
      id: 'weekend',
      title: 'Planejando algo especial para o fim de semana',
      preview: 'Estava pensando em você e me ocorreu uma ideia ótima para fazermos juntos. O que você acha?',
    },
  ];

  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0);

  // Inicialização da história personalizada vinculada estritamente a este personagem
  const [customStoryText, setCustomStoryText] = useState(() => {
    return localStorage.getItem(`profile_custom_story_${boyfriend.id}`) || '';
  });
  const [isCustomStoryOpen, setIsCustomStoryOpen] = useState(() => {
    const saved = localStorage.getItem(`profile_custom_story_${boyfriend.id}`);
    return Boolean(saved && saved.trim().length > 0);
  });

  const customStoryTextareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-expansão vertical do campo conforme o usuário escreve histórias maiores
  const adjustTextareaHeight = useCallback(() => {
    if (customStoryTextareaRef.current) {
      customStoryTextareaRef.current.style.height = 'auto';
      const scrollH = customStoryTextareaRef.current.scrollHeight;
      customStoryTextareaRef.current.style.height = `${Math.min(Math.max(scrollH, 52), 320)}px`;
    }
  }, []);

  useEffect(() => {
    if (isCustomStoryOpen) {
      adjustTextareaHeight();
    }
  }, [customStoryText, isCustomStoryOpen, adjustTextareaHeight]);

  // Salvamento automático com debounce curto (350ms) para evitar gravações desnecessárias a cada tecla
  useEffect(() => {
    const timer = setTimeout(() => {
      const storageKey = `profile_custom_story_${boyfriend.id}`;
      if (customStoryText.trim()) {
        localStorage.setItem(storageKey, customStoryText);
      } else {
        localStorage.removeItem(storageKey);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [customStoryText, boyfriend.id]);

  // Garantir persistência imediata caso o usuário saia antes do timer expirar
  useEffect(() => {
    return () => {
      const storageKey = `profile_custom_story_${boyfriend.id}`;
      if (customStoryText.trim()) {
        localStorage.setItem(storageKey, customStoryText);
      }
    };
  }, [customStoryText, boyfriend.id]);

  // Avaliação (👍 / 👎 somente ícones + Comentário compacto com rolagem interna)
  const [feedbackVote, setFeedbackVote] = useState<'like' | 'dislike' | null>(() => {
    const saved = localStorage.getItem(`profile_vote_${boyfriend.id}`);
    return saved === 'like' || saved === 'dislike' ? saved : null;
  });
  const [feedbackComment, setFeedbackComment] = useState(() => {
    return localStorage.getItem(`profile_comment_${boyfriend.id}`) || '';
  });
  const [feedbackSaved, setFeedbackSaved] = useState(false);

  // Ações secundárias (Bloquear / Excluir com confirmação para ambas)
  const [isBlocked, setIsBlocked] = useState(() => {
    return localStorage.getItem(`profile_blocked_${boyfriend.id}`) === 'true';
  });
  const [confirmBlock, setConfirmBlock] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Fechar perfil com tecla ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBackToGallery();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBackToGallery]);

  // Salvar avaliação
  const handleSaveFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedbackVote) {
      localStorage.setItem(`profile_vote_${boyfriend.id}`, feedbackVote);
    }
    localStorage.setItem(`profile_comment_${boyfriend.id}`, feedbackComment);
    setFeedbackSaved(true);
    setTimeout(() => setFeedbackSaved(false), 2000);
  };

  // Bloquear avatar com confirmação
  const handleConfirmToggleBlock = () => {
    const nextState = !isBlocked;
    setIsBlocked(nextState);
    localStorage.setItem(`profile_blocked_${boyfriend.id}`, String(nextState));
    if (onBlockAvatar) onBlockAvatar(boyfriend.id);
    setActionNotice(nextState ? 'Avatar bloqueado temporariamente.' : 'Avatar desbloqueado.');
    setConfirmBlock(false);
    setTimeout(() => setActionNotice(null), 3000);
  };

  // Excluir avatar com confirmação
  const handleConfirmDeleteAvatar = () => {
    if (onDeleteAvatar) {
      onDeleteAvatar(boyfriend.id);
    } else {
      localStorage.setItem(`profile_deleted_${boyfriend.id}`, 'true');
      setActionNotice('Avatar removido da lista.');
      setTimeout(() => {
        onBackToGallery();
      }, 1000);
    }
    setConfirmDelete(false);
  };

  // Avatares similares da Galeria:
  // Preencher responsivamente o espaço disponível com personagens existentes da Galeria,
  // priorizando similares (que compartilham traits em comum).
  const similarBoyfriends = [...allCharacters]
    .filter((b) => b.id !== boyfriend.id)
    .sort((a, b) => {
      const aShared = a.traits.filter((t) => boyfriend.traits.includes(t)).length;
      const bShared = b.traits.filter((t) => boyfriend.traits.includes(t)).length;
      return bShared - aShared;
    });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-2.5 md:p-3.5 lg:p-4 overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]"
      role="dialog"
      aria-modal="true"
      aria-label={`Perfil de ${boyfriend.name}`}
    >
      {/* 1. Camada de fundo / Overlay escuro azul-marinho profundo do Enrosco */}
      <div
        className="fixed inset-0 bg-[#050814]/80 backdrop-blur-xs transition-opacity cursor-pointer"
        onClick={onBackToGallery}
        aria-hidden="true"
      />

      {/* 2. Painel Vertical Alto Centralizado com Superfície Escura Elegante */}
      <div
        className="relative z-10 w-full h-full sm:h-[94vh] sm:max-h-[96vh] sm:max-w-2xl lg:max-w-[680px] bg-[#0B1120] text-slate-100 sm:rounded-2xl sm:shadow-2xl sm:shadow-indigo-950/60 sm:border sm:border-indigo-500/20 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barra Superior Fixa do Painel */}
        <header className="shrink-0 bg-[#0E1528] border-b border-indigo-500/20 px-3 sm:px-4 py-2 flex items-center justify-between shadow-xs">
          <button
            id="profile-back-to-gallery-btn"
            onClick={onBackToGallery}
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            title="Voltar para a Galeria de Personagens"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-slate-400" />
            <span>Voltar para a Galeria</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-xs shadow-emerald-400/50"></span>
            <span className="text-white font-semibold">{boyfriend.name}</span>
            <span className="text-indigo-400/70 hidden sm:inline">• Perfil</span>
          </div>

          <button
            id="profile-close-x-btn"
            onClick={onBackToGallery}
            className="p-1 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
            title="Fechar perfil"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* Notificação discreta de ações secundárias */}
        {actionNotice && (
          <div className="shrink-0 bg-indigo-950 text-indigo-200 border-b border-indigo-500/30 text-xs px-4 py-1 text-center">
            {actionNotice}
          </div>
        )}

        {/* Conteúdo com rolagem vertical própria e espaçamentos densos e equilibrados */}
        <div className="flex-1 overflow-y-auto p-2.5 sm:p-3.5 pb-6 overscroll-contain">
          <div className="flex flex-col gap-2 sm:gap-2.5">

            {/* SEÇÃO 1: CARROSSEL DE FOTOS EM CAMADAS COM PROFUNDIDADE */}
            <div className="bg-[#12192D] rounded-xl border border-indigo-500/15 p-2 sm:p-2.5 flex flex-col items-center justify-center">
              <div className="relative w-full h-[280px] sm:h-[305px] flex items-center justify-center overflow-hidden select-none">
                {allImages.length > 1 && (
                  <>
                    {/* Foto Secundária Esquerda (Atrás da principal, parcialmente visível) */}
                    <div
                      onClick={() => setActiveImageIndex((activeImageIndex - 1 + allImages.length) % allImages.length)}
                      className="absolute left-1.5 sm:left-4 md:left-8 z-10 h-[230px] sm:h-[250px] aspect-[3/4] rounded-xl overflow-hidden shadow-lg border border-indigo-500/20 opacity-70 hover:opacity-95 hover:scale-[1.02] transition-all duration-300 cursor-pointer bg-slate-900 group"
                      title="Clique para ver esta foto"
                    >
                      <img
                        src={allImages[(activeImageIndex - 1 + allImages.length) % allImages.length]}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />
                    </div>

                    {/* Foto Secundária Direita (Atrás da principal, parcialmente visível) */}
                    <div
                      onClick={() => setActiveImageIndex((activeImageIndex + 1) % allImages.length)}
                      className="absolute right-1.5 sm:right-4 md:right-8 z-10 h-[230px] sm:h-[250px] aspect-[3/4] rounded-xl overflow-hidden shadow-lg border border-indigo-500/20 opacity-70 hover:opacity-95 hover:scale-[1.02] transition-all duration-300 cursor-pointer bg-slate-900 group"
                      title="Clique para ver esta foto"
                    >
                      <img
                        src={allImages[(activeImageIndex + 1) % allImages.length]}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />
                    </div>
                  </>
                )}

                {/* Foto Principal em Destaque (Centralizada, aproveitando a altura livre sem cortar o rosto) */}
                <div className="relative z-20 h-full max-h-[275px] sm:max-h-[300px] aspect-[3/4] rounded-xl overflow-hidden bg-slate-900 shadow-2xl shadow-black/80 border border-indigo-500/35 transition-all duration-300">
                  <img
                    src={allImages[activeImageIndex] || boyfriend.avatar}
                    alt={boyfriend.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-opacity duration-200"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/90 via-transparent to-transparent pointer-events-none" />

                  {/* Badge de status Online */}
                  <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#050814]/85 backdrop-blur-xs text-white text-[9.5px] font-medium border border-white/15 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Disponível</span>
                  </div>

                  {/* Localização discreta sobre a foto */}
                  <div className="absolute bottom-2 left-2.5 right-2.5 text-white flex items-center gap-1 text-[11px] text-slate-200">
                    <MapPin className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                    <span className="truncate drop-shadow-sm">{boyfriend.location}</span>
                  </div>
                </div>

                {/* Setas discretas para navegação */}
                {allImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImageIndex((activeImageIndex - 1 + allImages.length) % allImages.length);
                      }}
                      aria-label="Foto anterior"
                      className="absolute left-1 sm:left-2 z-30 p-1.5 sm:p-2 rounded-full bg-[#0B1120]/85 hover:bg-[#0B1120] text-white/90 hover:text-white border border-indigo-500/40 hover:border-pink-500/70 shadow-lg backdrop-blur-sm transition-all active:scale-90 cursor-pointer"
                      title="Foto anterior"
                    >
                      <ChevronLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImageIndex((activeImageIndex + 1) % allImages.length);
                      }}
                      aria-label="Próxima foto"
                      className="absolute right-1 sm:right-2 z-30 p-1.5 sm:p-2 rounded-full bg-[#0B1120]/85 hover:bg-[#0B1120] text-white/90 hover:text-white border border-indigo-500/40 hover:border-pink-500/70 shadow-lg backdrop-blur-sm transition-all active:scale-90 cursor-pointer"
                      title="Próxima foto"
                    >
                      <ChevronRight className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    </button>

                    {/* Indicador discreto de posição */}
                    <div className="absolute bottom-1 z-30 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#050814]/80 backdrop-blur-xs border border-white/10 text-[9px] font-semibold text-slate-300 shadow-sm">
                      <span>{activeImageIndex + 1}</span>
                      <span className="text-slate-500">/</span>
                      <span>{allImages.length}</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* SEÇÃO 2: CABEÇALHO DO PERSONAGEM (NOME -> CARACTERÍSTICAS RESUMIDAS -> FRASE DE APRESENTAÇÃO) */}
            <div className="bg-[#12192D] rounded-xl border border-indigo-500/15 p-2.5 sm:p-3 flex flex-col gap-1.5">
              {/* Bloco visual contínuo: Nome e Características resumidas no mesmo alinhamento à esquerda */}
              <div className="flex flex-col items-start gap-0.5">
                <h1 className="text-base sm:text-lg font-bold text-white tracking-tight leading-tight">
                  {boyfriend.name}
                </h1>
                <p className="text-xs font-medium text-pink-300/90 tracking-wide leading-tight">
                  {getSummarizedTraits(boyfriend)}
                </p>
              </div>

              {/* Frase curta de apresentação */}
              <div className="p-1.5 px-2.5 bg-indigo-950/40 border-l-2 border-pink-500 rounded-r text-slate-300 italic text-[11px] leading-snug">
                "{boyfriend.quote}"
              </div>
            </div>

            {/* SEÇÃO 3: DESCRIÇÃO FÍSICA (Deslocada aproximadamente 5mm (~18px) para baixo para acomodar o cabeçalho) */}
            <div className="mt-[18px] bg-[#12192D] rounded-xl border border-indigo-500/15 p-2 sm:p-2.5 space-y-0.5">
              <h3 className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Eye className="w-3 h-3 text-pink-400" />
                <span>Descrição Física</span>
              </h3>
              <p className="text-slate-300 text-[11.5px] leading-snug">
                {boyfriend.physicalDescription ||
                  `${boyfriend.age} anos, traços expressivos e presença marcante, combinando estilo acolhedor e visual refinado.`}
              </p>
            </div>

            {/* SEÇÃO 4: BOTÃO CHAT (Proporção elegante, altura e largura enxutas, imediatamente após a descrição física) */}
            <div className="flex justify-start">
              <button
                id="btn-profile-chat"
                onClick={() => {
                  if (customStoryText.trim()) {
                    localStorage.setItem(`profile_custom_story_${boyfriend.id}`, customStoryText);
                  }
                  const initialContext = isCustomStoryOpen && customStoryText.trim()
                    ? customStoryText.trim()
                    : suggestedStories[selectedStoryIndex]?.preview;
                  onStartRelationship(boyfriend.id, initialContext);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 hover:from-purple-500 hover:via-pink-500 hover:to-rose-400 active:scale-98 text-white rounded-lg font-bold text-xs shadow-sm shadow-pink-500/20 transition-all cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 text-white" />
                <span>Chat</span>
              </button>
            </div>

            {/* SEÇÃO 5: FICHA DO PERSONAGEM (Ultra compacta em 3 colunas, sem linguagem de afeto) */}
            <div className="bg-[#12192D] rounded-xl border border-indigo-500/15 p-2 sm:p-2.5 space-y-1">
              <h3 className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <User className="w-3 h-3 text-slate-400" />
                <span>Ficha do Personagem</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[11px] pt-1 border-t border-indigo-500/15">
                <div className="flex items-center gap-1">
                  <span className="text-slate-400 text-[10.5px]">Idade:</span>
                  <span className="font-semibold text-white">{boyfriend.age} anos</span>
                </div>

                <div className="flex items-center gap-1 truncate">
                  <span className="text-slate-400 text-[10.5px]">Ocupação:</span>
                  <span className="font-semibold text-white truncate">{boyfriend.occupation}</span>
                </div>

                <div className="flex items-center gap-1 truncate">
                  <span className="text-slate-400 text-[10.5px]">Localização:</span>
                  <span className="font-semibold text-white truncate">{boyfriend.location}</span>
                </div>
              </div>
            </div>

            {/* SEÇÃO 6: SOBRE O PERSONAGEM (Compacto, sem espaçamento excessivo) */}
            <div className="bg-[#12192D] rounded-xl border border-indigo-500/15 p-2 sm:p-2.5 space-y-0.5">
              <h3 className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-pink-400" />
                <span>Sobre {boyfriend.name.split(' ')[0]}</span>
              </h3>
              <p className="text-slate-300 text-[11.5px] leading-snug">
                {boyfriend.bio}
              </p>
            </div>

            {/* SEÇÃO 7: HISTÓRIA (Contexto de vida com rolagem interna quando o texto for maior) */}
            <div className="bg-[#12192D] rounded-xl border border-indigo-500/15 p-2 sm:p-2.5 space-y-1">
              <div className="flex items-center justify-between">
                <h3 className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <BookOpen className="w-3 h-3 text-purple-400" />
                  <span>História</span>
                </h3>
                <span className="text-[9.5px] text-slate-400">Contexto de vida</span>
              </div>
              <div className="max-h-24 sm:max-h-32 overflow-y-auto pr-1 text-slate-300 text-[11.5px] leading-relaxed scrollbar-thin">
                <p>
                  {boyfriend.characterHistory ||
                    `Atualmente morando em ${boyfriend.location}, ${boyfriend.name.split(' ')[0]} atua profissionalmente como ${boyfriend.occupation.toLowerCase()}. Sua rotina equilibra dedicação aos seus projetos pessoais com momentos de tranquilidade, valorizando boas conversas e a oportunidade de construir laços sinceros e atenciosos.`}
                </p>
              </div>
            </div>

            {/* SEÇÃO 8: SITUAÇÕES PARA INICIAR A CONVERSA (As 3 situações narrativas reais existentes) */}
            <div className="bg-[#12192D] rounded-xl border border-indigo-500/15 p-2 sm:p-2.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <h3 className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Compass className="w-3 h-3 text-pink-400" />
                  <span>Situações para Iniciar a Conversa</span>
                </h3>
                <span className="text-[9.5px] text-slate-400">Escolha uma situação</span>
              </div>

              {/* Grid das 3 situações narrativas */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                {suggestedStories.map((story, idx) => (
                  <button
                    key={story.id}
                    onClick={() => {
                      setSelectedStoryIndex(idx);
                      setIsCustomStoryOpen(false);
                    }}
                    className={`text-left p-2 rounded-lg border transition-all cursor-pointer flex flex-col justify-between ${
                      selectedStoryIndex === idx && !isCustomStoryOpen
                        ? 'border-pink-500 bg-pink-500/10 text-white shadow-xs'
                        : 'border-indigo-500/20 hover:border-indigo-500/40 bg-[#0E1528] text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold text-white text-[10.5px] mb-0.5">
                      <span className="line-clamp-1">{story.title}</span>
                      {selectedStoryIndex === idx && !isCustomStoryOpen && (
                        <Check className="w-3 h-3 text-pink-400 shrink-0 ml-1" />
                      )}
                    </div>
                    <p className="text-slate-400 italic text-[10px] line-clamp-2">
                      "{story.preview}"
                    </p>
                  </button>
                ))}
              </div>

              {/* Opção: Crie sua história */}
              <div className="pt-1 border-t border-indigo-500/15">
                {!isCustomStoryOpen ? (
                  <button
                    onClick={() => {
                      setIsCustomStoryOpen(true);
                      setTimeout(adjustTextareaHeight, 15);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-pink-400 hover:text-pink-300 hover:underline cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Crie sua história</span>
                  </button>
                ) : (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-semibold text-slate-200">
                        Crie sua história
                      </label>
                      <button
                        type="button"
                        onClick={() => setIsCustomStoryOpen(false)}
                        className="text-[9.5px] text-slate-400 hover:text-slate-200 cursor-pointer"
                      >
                        Fechar
                      </button>
                    </div>
                    <textarea
                      ref={customStoryTextareaRef}
                      value={customStoryText}
                      onChange={(e) => {
                        setCustomStoryText(e.target.value);
                        adjustTextareaHeight();
                      }}
                      placeholder="Ex: Estamos conversando em um café tranquilo no fim da tarde..."
                      rows={2}
                      className="w-full text-xs p-1.5 rounded-lg border border-indigo-500/30 bg-[#0D1426] focus:outline-none focus:border-pink-500 text-white placeholder:text-slate-500 min-h-[50px] max-h-80 overflow-y-auto transition-[height] duration-75"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* SEÇÃO 9: AVALIAÇÃO (Compacta: 👍 e 👎 ao lado do campo com rolagem interna e botão Salvar) */}
            <div className="bg-[#12192D] rounded-xl border border-indigo-500/15 p-2 sm:p-2.5 space-y-1">
              <h3 className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">
                Avaliação
              </h3>

              <form onSubmit={handleSaveFeedback} className="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
                {/* Ícones 👍 e 👎 lado a lado sem texto */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setFeedbackVote('like')}
                    className={`p-1 rounded-md border transition-all cursor-pointer flex items-center justify-center ${
                      feedbackVote === 'like'
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 scale-105'
                        : 'bg-[#0E1528] border-indigo-500/20 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                    }`}
                    title="Avaliar positivamente"
                    aria-label="Gostei"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setFeedbackVote('dislike')}
                    className={`p-1 rounded-md border transition-all cursor-pointer flex items-center justify-center ${
                      feedbackVote === 'dislike'
                        ? 'bg-rose-500/20 border-rose-400 text-rose-300 scale-105'
                        : 'bg-[#0E1528] border-indigo-500/20 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                    }`}
                    title="Avaliar negativamente"
                    aria-label="Não gostei"
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Campo compacto de comentário com suporte a rolagem interna para textos maiores */}
                <div className="flex-1 min-w-[150px]">
                  <input
                    type="text"
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                    placeholder="Comentário opcional..."
                    className="w-full text-xs px-2 py-1 rounded-md border border-indigo-500/20 focus:outline-none focus:border-pink-500 text-white bg-[#0E1528] placeholder:text-slate-500"
                  />
                </div>

                {/* Botão Salvar compacto */}
                <button
                  type="submit"
                  className="px-2.5 py-1 rounded-md bg-indigo-950 hover:bg-indigo-900 border border-indigo-500/30 text-indigo-200 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  Salvar
                </button>

                {feedbackSaved && (
                  <span className="text-[10.5px] text-emerald-400 font-medium ml-1 animate-in fade-in">
                    Salvo!
                  </span>
                )}
              </form>
            </div>

            {/* SEÇÃO 10: AVATARES SIMILARES (Faixa responsiva utilizando todo o espaço horizontal disponível com personagens da Galeria) */}
            {similarBoyfriends.length > 0 && (
              <div className="bg-[#12192D] rounded-xl border border-indigo-500/15 p-2 sm:p-2.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Users className="w-3 h-3 text-indigo-400" />
                    <span>Avatares similares</span>
                  </h3>
                  <span className="text-[9.5px] text-slate-400">Da Galeria</span>
                </div>

                {/* Faixa responsiva que preenche a largura equilibradamente */}
                <div className="flex items-center gap-2 overflow-x-auto w-full pb-0.5 scrollbar-thin">
                  {similarBoyfriends.map((similarBf) => (
                    <button
                      key={similarBf.id}
                      onClick={() => {
                        if (onSelectCharacter) {
                          onSelectCharacter(similarBf.id);
                        }
                      }}
                      className="flex-1 min-w-[56px] max-w-[84px] flex flex-col items-center shrink-0 sm:shrink group cursor-pointer"
                      title={`Ver perfil de ${similarBf.name}`}
                    >
                      <div className="w-full aspect-[3/4] max-h-15 rounded-lg overflow-hidden border border-indigo-500/25 group-hover:border-pink-500 group-hover:scale-105 transition-all shadow-xs bg-slate-900">
                        <img
                          src={similarBf.avatar}
                          alt={similarBf.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <span className="text-[10px] font-medium text-slate-400 group-hover:text-white truncate w-full mt-0.5 text-center">
                        {similarBf.name.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* SEÇÃO 11 & 12: VOLTAR PARA A GALERIA + AÇÕES SECUNDÁRIAS (Bloquear e Excluir com confirmação) */}
            <div className="pt-1.5 border-t border-indigo-500/20 flex flex-wrap items-center justify-between gap-2">
              {/* Voltar para a galeria (restaurado no rodapé de forma discreta) */}
              <button
                id="profile-footer-back-to-gallery-btn"
                onClick={onBackToGallery}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                title="Voltar para a Galeria de Personagens"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Voltar para a galeria</span>
              </button>

              {/* Ações secundárias: Bloquear e Excluir */}
              <div className="flex items-center gap-1.5">
                {/* Bloquear com confirmação */}
                {!confirmBlock ? (
                  <button
                    onClick={() => {
                      setConfirmBlock(true);
                      setConfirmDelete(false);
                    }}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      isBlocked
                        ? 'bg-amber-950/40 text-amber-300 border-amber-500/40 hover:bg-amber-950/60'
                        : 'bg-[#12192D] text-slate-400 border-indigo-500/20 hover:text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    <ShieldAlert className="w-3 h-3" />
                    <span>{isBlocked ? 'Desbloquear' : 'Bloquear'}</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1 p-0.5 px-1.5 bg-amber-950/60 border border-amber-500/40 rounded-md text-xs">
                    <span className="text-[10.5px] text-amber-300 font-medium">
                      {isBlocked ? 'Desbloquear avatar?' : 'Bloquear avatar?'}
                    </span>
                    <button
                      onClick={handleConfirmToggleBlock}
                      className="px-1.5 py-0.5 rounded bg-amber-600 text-white text-[10.5px] font-bold hover:bg-amber-700 cursor-pointer ml-0.5"
                    >
                      Sim
                    </button>
                    <button
                      onClick={() => setConfirmBlock(false)}
                      className="px-1 py-0.5 rounded text-[10.5px] text-slate-400 hover:text-white cursor-pointer"
                    >
                      Não
                    </button>
                  </div>
                )}

                {/* Excluir com confirmação */}
                {!confirmDelete ? (
                  <button
                    onClick={() => {
                      setConfirmDelete(true);
                      setConfirmBlock(false);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-rose-400 bg-[#12192D] border border-rose-500/20 hover:bg-rose-950/40 hover:border-rose-500/40 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Excluir</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1 p-0.5 px-1.5 bg-rose-950/60 border border-rose-500/40 rounded-md text-xs">
                    <span className="text-[10.5px] text-rose-300 font-medium">
                      Excluir avatar?
                    </span>
                    <button
                      onClick={handleConfirmDeleteAvatar}
                      className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[10.5px] font-bold hover:bg-rose-700 cursor-pointer ml-0.5"
                    >
                      Sim
                    </button>
                    <button
                      onClick={() => setConfirmDelete(false)}
                      className="px-1 py-0.5 rounded text-[10.5px] text-slate-400 hover:text-white cursor-pointer"
                    >
                      Não
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
