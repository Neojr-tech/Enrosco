import React, { useState, useRef, useEffect } from 'react';
import { BoyfriendPersona, RelationshipState, UserProfile } from '../types';
import { BOYFRIENDS } from '../data/characters';
import {
  Heart,
  MessageCircle,
  MessageCircleHeart,
  MessageSquare,
  Search,
  Sparkles,
  User,
  UserPlus,
  Wand2,
  ShieldCheck,
  Flame,
  Menu,
  X,
  Compass,
  Coffee,
  BookOpen,
  Gamepad2,
  Crown,
  Waves,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  RotateCcw,
  PanelLeftClose,
  PanelLeftOpen,
  Brain,
  HelpCircle,
  LifeBuoy,
  Gift,
  FileText,
  Lock,
} from 'lucide-react';
import { EnroscoLogo } from './EnroscoLogo';
import { MemoryModal } from './MemoryModal';
import { RelationshipsModal } from './RelationshipsModal';
import { CreateAvatarModal } from './CreateAvatarModal';
import { GenerateMediaModal } from './GenerateImageModal';
import { InstitutionalView } from './institutional/InstitutionalView';
import { InstitutionalPageType } from './institutional/InstitutionalLayout';

interface CharacterGalleryProps {
  onSelectCharacter: (characterId: string) => void;
  relationshipStates: Record<string, RelationshipState>;
  chatHistories: Record<string, any[]>;
  userProfile: UserProfile;
  onOpenUserProfile: () => void;
  onOpenUpgrade?: () => void;
  isDesktopSidebarCollapsed?: boolean;
  onToggleDesktopSidebar?: () => void;
  onStartRelationship?: (characterId: string) => void;
}

type DiscoveryTab = 'for_you' | 'popular' | 'latest';
type GenderFilter = 'Qualquer gênero' | 'Masculino' | 'Feminino' | 'LGBT';
type StyleFilter = 'Todos' | 'Anime' | 'Realista';
type AgeFilter = 'Qualquer idade' | 'Adolescente' | 'Jovem adulto' | 'Adulto' | 'Maduro';
type OrientationFilter = 'Qualquer orientação' | 'Gay' | 'Hétero';

interface CategoryItem {
  id: string;
  labelMasculine: string;
  labelFeminine: string;
  isNeutral: boolean;
}

// 23 Personalidades e temas na ordem EXATA solicitada pelo usuário
const CATEGORY_ITEMS: CategoryItem[] = [
  { id: 'todos', labelMasculine: 'Todos', labelFeminine: 'Todos', isNeutral: true },
  { id: 'quadrinhos', labelMasculine: 'Quadrinhos', labelFeminine: 'Quadrinhos', isNeutral: true },
  { id: 'chats_grupo', labelMasculine: 'Chats em Grupo', labelFeminine: 'Chats em Grupo', isNeutral: true },
  { id: 'temas_sombrios', labelMasculine: 'Temas Sombrios', labelFeminine: 'Temas Sombrios', isNeutral: true },
  { id: 'dominante', labelMasculine: 'Dominante', labelFeminine: 'Dominante', isNeutral: true },
  { id: 'femboy', labelMasculine: 'Femboy', labelFeminine: 'Femboy', isNeutral: true },
  { id: 'musculoso', labelMasculine: 'Musculoso', labelFeminine: 'Musculosa', isNeutral: false },
  { id: 'submisso', labelMasculine: 'Submisso', labelFeminine: 'Submissa', isNeutral: false },
  { id: 'romantico', labelMasculine: 'Romântico', labelFeminine: 'Romântica', isNeutral: false },
  { id: 'pov_feminino', labelMasculine: 'POV feminino', labelFeminine: 'POV feminino', isNeutral: true },
  { id: 'gay', labelMasculine: 'Gay', labelFeminine: 'Gay', isNeutral: true },
  { id: 'romance_lento', labelMasculine: 'Romance lento', labelFeminine: 'Romance lento', isNeutral: true },
  { id: 'fantasia', labelMasculine: 'Fantasia', labelFeminine: 'Fantasia', isNeutral: true },
  { id: 'bullying', labelMasculine: 'Bullying', labelFeminine: 'Bullying', isNeutral: true },
  { id: 'timido', labelMasculine: 'Tímido', labelFeminine: 'Tímida', isNeutral: false },
  { id: 'gordinho', labelMasculine: 'Gordinho', labelFeminine: 'Gordinha', isNeutral: false },
  { id: 'padrasto', labelMasculine: 'Padrasto', labelFeminine: 'Madrasta', isNeutral: false },
  { id: 'monstro', labelMasculine: 'Monstro', labelFeminine: 'Monstro', isNeutral: true },
  { id: 'asiatico', labelMasculine: 'Asiático', labelFeminine: 'Asiática', isNeutral: false },
  { id: 'ruivo', labelMasculine: 'Ruivo', labelFeminine: 'Ruiva', isNeutral: false },
  { id: 'protetor', labelMasculine: 'Protetor', labelFeminine: 'Protetora', isNeutral: false },
  { id: 'bdsm', labelMasculine: 'BDSM', labelFeminine: 'BDSM', isNeutral: true },
  { id: 'realeza', labelMasculine: 'Realeza', labelFeminine: 'Realeza', isNeutral: true },
];

// Os 5 itens do grupo retrátil "Ajuda e segurança"
const INSTITUTIONAL_MENU_ITEMS: {
  id: InstitutionalPageType;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'faq', title: 'Perguntas frequentes', icon: HelpCircle },
  { id: 'help', title: 'Central de ajuda', icon: LifeBuoy },
  { id: 'security', title: 'Central de segurança', icon: ShieldCheck },
  { id: 'terms', title: 'Termos de uso', icon: FileText },
  { id: 'privacy', title: 'Política de privacidade', icon: Lock },
];

export const CharacterGallery: React.FC<CharacterGalleryProps> = ({
  onSelectCharacter,
  relationshipStates,
  chatHistories,
  userProfile,
  onOpenUserProfile,
  onOpenUpgrade,
  isDesktopSidebarCollapsed: controlledCollapsed,
  onToggleDesktopSidebar,
  onStartRelationship,
}) => {
  // 1. Estados dos Filtros de Descoberta
  const [discoveryTab, setDiscoveryTab] = useState<DiscoveryTab>('for_you');

  // 2. Estados dos Filtros Retráteis
  const [genderFilter, setGenderFilter] = useState<GenderFilter>('Qualquer gênero');
  const [styleFilter, setStyleFilter] = useState<StyleFilter>('Todos');
  const [ageFilter, setAgeFilter] = useState<AgeFilter>('Qualquer idade');
  const [orientationFilter, setOrientationFilter] = useState<OrientationFilter>('Qualquer orientação');
  const [openDropdown, setOpenDropdown] = useState<'discovery' | 'gender' | 'style' | 'age' | 'orientation' | null>(null);

  // 3. Estado da Busca
  const [searchQuery, setSearchQuery] = useState('');

  // 4. Estado das Personalidades / Temas
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');

  // 5. Estados dos Modais do Novo Menu Lateral
  const [isMemoryOpen, setIsMemoryOpen] = useState(false);
  const [isRelationshipsOpen, setIsRelationshipsOpen] = useState(false);
  const [isCreateAvatarOpen, setIsCreateAvatarOpen] = useState(false);
  const [isGenerateMediaOpen, setIsGenerateMediaOpen] = useState(false);

  // 6. Estados do Grupo Institucional / Ajuda e Informações
  const [isHelpMenuExpanded, setIsHelpMenuExpanded] = useState(false);
  const [activeInstitutionalPage, setActiveInstitutionalPage] = useState<InstitutionalPageType | null>(null);

  // 7. Demais controles de tela
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sweetheart_favorite_characters');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const dropdownsRef = useRef<HTMLDivElement>(null);
  const categoriesScrollRef = useRef<HTMLDivElement>(null);

  // Fechar menus retráteis ao clicar fora ou apertar Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownsRef.current && !dropdownsRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('sweetheart_favorite_characters', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const isDesktopSidebarCollapsed =
    controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;

  const handleToggleSidebar = () => {
    if (onToggleDesktopSidebar) {
      onToggleDesktopSidebar();
    } else {
      setInternalCollapsed((prev) => !prev);
    }
  };

  // Rolagem suave da faixa horizontal de personalidades
  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoriesScrollRef.current) {
      const scrollOffset = direction === 'left' ? -220 : 220;
      categoriesScrollRef.current.scrollBy({ left: scrollOffset, behavior: 'smooth' });
    }
  };

  // Regra de concordância de gênero:
  // Se gênero selecionado for feminino, exibe forma feminina (Musculosa, Protetora, etc.)
  // Se gênero for masculino ou qualquer gênero (já que os dados atuais do catálogo são masculinos), exibe forma masculina (Musculoso, Protetor, etc.)
  const getCategoryDisplayLabel = (cat: CategoryItem): string => {
    if (cat.isNeutral) return cat.labelMasculine;
    if (genderFilter === 'Feminino') {
      return cat.labelFeminine;
    }
    return cat.labelMasculine;
  };

  // Função para verificar correspondência da categoria aos dados reais existentes do personagem
  const matchesCategoryData = (bf: BoyfriendPersona, categoryId: string): boolean => {
    if (categoryId === 'todos') return true;

    const fullText = `${bf.name} ${bf.archetype} ${bf.bio} ${bf.traits.join(' ')} ${bf.physicalDescription || ''} ${bf.characterHistory || ''} ${bf.hobbies.join(' ')} ${bf.quote} ${bf.occupation} ${bf.loveLanguage}`.toLowerCase();

    switch (categoryId) {
      case 'quadrinhos':
        return fullText.includes('quadrinho') || fullText.includes('hq') || fullText.includes('comic');
      case 'chats_grupo':
        return fullText.includes('grupo') || fullText.includes('chats em grupo');
      case 'temas_sombrios':
        return fullText.includes('sombri') || fullText.includes('dark') || fullText.includes('marrento') || fullText.includes('bad boy');
      case 'dominante':
        return bf.id === 'gabriel-rocha' || fullText.includes('dominante') || fullText.includes('marrento') || fullText.includes('provocador');
      case 'femboy':
        return fullText.includes('femboy');
      case 'musculoso':
        // Atende porte atlético, musculoso / musculosa
        return (
          bf.id === 'diego-alencar' ||
          bf.id === 'gabriel-rocha' ||
          fullText.includes('musculos') ||
          fullText.includes('atlético') ||
          fullText.includes('ombros largos')
        );
      case 'submisso':
        return fullText.includes('submiss');
      case 'romantico':
        return (
          bf.id === 'lucas-silva' ||
          fullText.includes('romântic') ||
          fullText.includes('cavalheiro') ||
          fullText.includes('carinhoso')
        );
      case 'pov_feminino':
        // Todos os companheiros virtuais do catálogo são estruturados para o POV feminino da usuária (pronome 'ela/dela', 'namorado virtual')
        return true;
      case 'gay':
        return fullText.includes('gay') || fullText.includes('lgbt');
      case 'romance_lento':
        return (
          bf.id === 'mateus-oliveira' ||
          bf.id === 'lucas-silva' ||
          fullText.includes('desacelerado') ||
          fullText.includes('paciente') ||
          fullText.includes('silêncio e paz')
        );
      case 'fantasia':
        return bf.id === 'leo-sato' || fullText.includes('fantasia') || fullText.includes('jogos cooperativos') || fullText.includes('games');
      case 'bullying':
        return fullText.includes('bullying');
      case 'timido':
        return bf.id === 'lucas-silva' || fullText.includes('tímid') || fullText.includes('sensível');
      case 'gordinho':
        return fullText.includes('gordinh');
      case 'padrasto':
        return fullText.includes('padrasto') || fullText.includes('madrasta');
      case 'monstro':
        return fullText.includes('monstro');
      case 'asiatico':
        return (
          bf.id === 'leo-sato' ||
          fullText.includes('asiátic') ||
          fullText.includes('nipo-brasileir') ||
          fullText.includes('sato')
        );
      case 'ruivo':
        return fullText.includes('ruiv') || fullText.includes('cabelos vermelhos');
      case 'protetor':
        return bf.traits.includes('Protetor') || fullText.includes('protetor');
      case 'bdsm':
        return fullText.includes('bdsm');
      case 'realeza':
        return bf.id === 'arthur-mendonca' || fullText.includes('rainha') || fullText.includes('realeza') || fullText.includes('nobre');
      default:
        return fullText.includes(categoryId.toLowerCase());
    }
  };

  // Filtragem combinada estrita respeitando dados reais existentes
  const filteredBoyfriends = BOYFRIENDS.filter((bf) => {
    // 1. Busca por conteúdo existente (nome, arquétipo, bio, traços, hobbies, ocupação)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const contentToSearch = `${bf.name} ${bf.archetype} ${bf.bio} ${bf.traits.join(' ')} ${bf.occupation} ${bf.location} ${bf.hobbies.join(' ')} ${bf.physicalDescription || ''}`.toLowerCase();
      if (!contentToSearch.includes(q)) return false;
    }

    // 2. Filtro de Gênero
    if (genderFilter === 'Feminino') {
      // O catálogo atual possui apenas companheiros masculinos
      return false;
    }
    if (genderFilter === 'LGBT') {
      return false;
    }
    // 'Masculino' e 'Qualquer gênero' correspondem aos personagens existentes

    // 3. Filtro de Estilo
    if (styleFilter === 'Anime') {
      // O catálogo atual possui fotos realistas
      return false;
    }
    // 'Realista' e 'Todos' correspondem às fotos reais

    // 4. Filtro de Idade
    if (ageFilter === 'Adolescente') {
      return bf.age < 20;
    }
    if (ageFilter === 'Jovem adulto') {
      return bf.age >= 20 && bf.age <= 25; // Lucas (25), Leo (24)
    }
    if (ageFilter === 'Adulto') {
      return bf.age >= 26 && bf.age <= 35; // Gabriel (27), Diego (26), Mateus (28), Arthur (29)
    }
    if (ageFilter === 'Maduro') {
      return bf.age >= 36 || bf.archetype.includes('Maduro') || bf.traits.includes('Maduro');
    }

    // 5. Filtro de Orientação
    if (orientationFilter === 'Gay') {
      return false;
    }

    // 6. Faixa Horizontal de Personalidades e Temas
    if (selectedCategory !== 'todos') {
      if (!matchesCategoryData(bf, selectedCategory)) {
        return false;
      }
    }

    return true;
  }).sort((a, b) => {
    if (discoveryTab === 'popular') {
      const ptsA = (relationshipStates[a.id]?.points || 0) + (chatHistories[a.id]?.length || 0) * 10;
      const ptsB = (relationshipStates[b.id]?.points || 0) + (chatHistories[b.id]?.length || 0) * 10;
      return ptsB - ptsA;
    }
    if (discoveryTab === 'latest') {
      const idxA = BOYFRIENDS.findIndex((x) => x.id === a.id);
      const idxB = BOYFRIENDS.findIndex((x) => x.id === b.id);
      return idxB - idxA;
    }
    // 'for_you': ordenação padrão selecionada
    return 0;
  });

  // Verificar se há filtros ativos para botão de limpar
  const hasActiveFilters =
    discoveryTab !== 'for_you' ||
    genderFilter !== 'Qualquer gênero' ||
    styleFilter !== 'Todos' ||
    ageFilter !== 'Qualquer idade' ||
    orientationFilter !== 'Qualquer orientação' ||
    selectedCategory !== 'todos' ||
    searchQuery.trim() !== '';

  const handleResetAllFilters = () => {
    setDiscoveryTab('for_you');
    setGenderFilter('Qualquer gênero');
    setStyleFilter('Todos');
    setAgeFilter('Qualquer idade');
    setOrientationFilter('Qualquer orientação');
    setSelectedCategory('todos');
    setSearchQuery('');
    setOpenDropdown(null);
  };

  return (
    <div className="min-h-screen bg-[#070A17] text-slate-100 flex flex-col md:flex-row font-['Plus_Jakarta_Sans',sans-serif] overflow-x-hidden relative select-none">
      {/* Luz ambiente atmosférica do Enrosco (azul profundo, violeta, magenta e toques sutis de ciano) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-1/3 w-[500px] h-72 bg-rose-600/5 rounded-full blur-3xl" />
        <div className="absolute top-2/3 right-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      {/* Mobile Drawer Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-[#050814]/80 backdrop-blur-xs z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* 1. MENU LATERAL ESQUERDO: REORGANIZADO SEGUNDO AS DIRETRIZES DO ENROSCO */}
      <aside
        id="home-sidebar"
        className={`fixed inset-y-0 left-0 z-50 bg-[#090D1A]/95 backdrop-blur-xl border-r border-indigo-500/20 shadow-xl shadow-black/40 flex flex-col justify-between transition-all duration-300 md:relative md:z-20 shrink-0 ${
          // Mobile state (preservado)
          isMobileMenuOpen ? 'translate-x-0 w-64 shadow-2xl' : '-translate-x-full md:translate-x-0'
        } ${
          // Desktop & Tablet: retrátil (md:w-16) e expandido (md:w-46)
          isDesktopSidebarCollapsed ? 'md:w-16' : 'md:w-46'
        }`}
      >
        {/* Top: Header da Marca & ÚNICO Botão de Recolher/Expandir */}
        <div className="flex flex-col flex-1 min-h-0">
          <div className="border-b border-indigo-500/20">
            {isDesktopSidebarCollapsed ? (
              // Modo Recolhido: Botão para expandir menu lateral com símbolo oficial do Enrosco
              <div className="px-2 py-3 flex flex-col items-center justify-center">
                <button
                  id="sidebar-toggle-desktop-btn"
                  onClick={handleToggleSidebar}
                  className="w-full flex flex-col items-center justify-center py-1 group cursor-pointer"
                  title="Expandir menu lateral"
                >
                  <div className="relative group-hover:scale-105 transition-transform">
                    <EnroscoLogo variant="symbol-only" size="sm" />
                    <PanelLeftOpen className="w-3.5 h-3.5 absolute inset-0 m-auto text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md" />
                  </div>
                  <span className="text-[10px] text-slate-300 font-bold mt-1 group-hover:text-rose-400 transition-colors">
                    Menu
                  </span>
                </button>
              </div>
            ) : (
              // Modo Expandido: LOGOMARCA OFICIAL DO ENROSCO VERTICAL (Símbolo ACIMA do nome Enrosco, Centralizada)
              <div className="relative px-3 pt-3 pb-2.5 flex flex-col items-center justify-center min-w-0">
                {/* Único botão de recolher para Desktop/Tablet posicionado no canto superior direito */}
                <button
                  id="sidebar-toggle-desktop-btn"
                  onClick={handleToggleSidebar}
                  className="hidden md:flex absolute top-2 right-2 p-1 text-slate-400 hover:text-slate-200 hover:bg-white/5 rounded-lg transition-colors shrink-0 cursor-pointer"
                  title="Recolher menu lateral"
                >
                  <PanelLeftClose className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {/* Mobile Close Button */}
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="md:hidden absolute top-2 right-2 p-1 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-white/5 cursor-pointer"
                  title="Fechar menu"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Composição vertical: [SÍMBOLO] acima de [NOME], centralizada horizontalmente */}
                <EnroscoLogo variant="vertical" size="md" />
              </div>
            )}
          </div>

          {/* Navegação Principal */}
          <nav className="p-2 space-y-1 overflow-y-auto flex-1">
            {/* SEÇÃO PRINCIPAL */}
            {!isDesktopSidebarCollapsed && (
              <p className="px-2 pt-1 pb-1 text-[8.5px] font-bold uppercase tracking-wider text-slate-500">
                Principal
              </p>
            )}

            {/* 1. Explorar */}
            <button
              id="sidebar-nav-explorar"
              onClick={() => {
                setActiveInstitutionalPage(null);
                setIsMemoryOpen(false);
                setIsRelationshipsOpen(false);
                setIsCreateAvatarOpen(false);
                setIsGenerateMediaOpen(false);
                setIsMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`w-full flex items-center rounded-xl transition-all cursor-pointer ${
                isDesktopSidebarCollapsed
                  ? 'h-9 justify-center'
                  : 'px-2.5 py-2 gap-2 text-[11px] font-medium'
              } ${
                !isMemoryOpen &&
                !isRelationshipsOpen &&
                !isCreateAvatarOpen &&
                !isGenerateMediaOpen &&
                activeInstitutionalPage === null
                  ? 'bg-gradient-to-r from-rose-500/20 via-purple-600/20 to-indigo-600/20 text-white font-semibold border border-rose-400/35 shadow-xs'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
              title="Explorar (Galeria de personagens)"
            >
              <Compass
                className={`w-4 h-4 shrink-0 ${
                  !isMemoryOpen &&
                  !isRelationshipsOpen &&
                  !isCreateAvatarOpen &&
                  !isGenerateMediaOpen &&
                  activeInstitutionalPage === null
                    ? 'text-rose-400'
                    : 'text-slate-400'
                }`}
              />
              {!isDesktopSidebarCollapsed && <span className="truncate">Explorar</span>}
            </button>

            {/* 2. Memória */}
            <button
              id="sidebar-nav-memoria"
              onClick={() => {
                setIsMemoryOpen(true);
                setIsRelationshipsOpen(false);
                setIsCreateAvatarOpen(false);
                setIsGenerateMediaOpen(false);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center rounded-xl transition-all cursor-pointer ${
                isDesktopSidebarCollapsed
                  ? 'h-9 justify-center'
                  : 'px-2.5 py-2 gap-2 text-[11px] font-medium'
              } ${
                isMemoryOpen
                  ? 'bg-gradient-to-r from-rose-500/20 via-purple-600/20 to-indigo-600/20 text-white font-semibold border border-rose-400/35 shadow-xs'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
              title="Memória (Lembranças acumuladas)"
            >
              <Brain
                className={`w-4 h-4 shrink-0 ${
                  isMemoryOpen ? 'text-rose-400' : 'text-slate-400'
                }`}
              />
              {!isDesktopSidebarCollapsed && <span className="truncate">Memória</span>}
            </button>

            {/* 3. Meus relacionamentos */}
            <button
              id="sidebar-nav-relacionamentos"
              onClick={() => {
                setIsRelationshipsOpen(true);
                setIsMemoryOpen(false);
                setIsCreateAvatarOpen(false);
                setIsGenerateMediaOpen(false);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center rounded-xl transition-all cursor-pointer ${
                isDesktopSidebarCollapsed
                  ? 'h-9 justify-center'
                  : 'px-2.5 py-2 gap-2 text-[11px] font-medium'
              } ${
                isRelationshipsOpen
                  ? 'bg-gradient-to-r from-rose-500/20 via-purple-600/20 to-indigo-600/20 text-white font-semibold border border-rose-400/35 shadow-xs'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
              title="Meus relacionamentos"
            >
              <Heart
                className={`w-4 h-4 shrink-0 ${
                  isRelationshipsOpen ? 'fill-rose-400 text-rose-400' : 'text-slate-400'
                }`}
              />
              {!isDesktopSidebarCollapsed && <span className="truncate">Meus relacionamentos</span>}
            </button>

            {/* 4. Criar avatar */}
            <button
              id="sidebar-nav-criar-avatar"
              onClick={() => {
                setIsCreateAvatarOpen(true);
                setIsMemoryOpen(false);
                setIsRelationshipsOpen(false);
                setIsGenerateMediaOpen(false);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center rounded-xl transition-all cursor-pointer ${
                isDesktopSidebarCollapsed
                  ? 'h-9 justify-center'
                  : 'px-2.5 py-2 gap-2 text-[11px] font-medium'
              } ${
                isCreateAvatarOpen
                  ? 'bg-gradient-to-r from-rose-500/20 via-purple-600/20 to-indigo-600/20 text-white font-semibold border border-rose-400/35 shadow-xs'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
              title="Criar avatar"
            >
              <UserPlus
                className={`w-4 h-4 shrink-0 ${
                  isCreateAvatarOpen ? 'text-rose-400' : 'text-slate-400'
                }`}
              />
              {!isDesktopSidebarCollapsed && <span className="truncate">Criar avatar</span>}
            </button>

            {/* 5. Gerar imagem ou vídeo */}
            <button
              id="sidebar-nav-gerar-midia"
              onClick={() => {
                setIsGenerateMediaOpen(true);
                setIsMemoryOpen(false);
                setIsRelationshipsOpen(false);
                setIsCreateAvatarOpen(false);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center rounded-xl transition-all cursor-pointer ${
                isDesktopSidebarCollapsed
                  ? 'h-9 justify-center'
                  : 'px-2.5 py-2 gap-2 text-[11px] font-medium'
              } ${
                isGenerateMediaOpen
                  ? 'bg-gradient-to-r from-rose-500/20 via-purple-600/20 to-indigo-600/20 text-white font-semibold border border-rose-400/35 shadow-xs'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
              title="Gerar imagem ou vídeo"
            >
              <Wand2
                className={`w-4 h-4 shrink-0 ${
                  isGenerateMediaOpen ? 'text-rose-400' : 'text-slate-400'
                }`}
              />
              {!isDesktopSidebarCollapsed && <span className="truncate">Gerar imagem ou vídeo</span>}
            </button>

            {/* Divisor elegante entre Seção Principal e Seção do Usuário */}
            <div className="pt-2 pb-1 border-t border-indigo-500/20 my-1">
              {!isDesktopSidebarCollapsed && (
                <p className="px-2 pb-1 text-[8.5px] font-bold uppercase tracking-wider text-slate-500">
                  Conta
                </p>
              )}
            </div>

            {/* SEÇÃO DO USUÁRIO */}
            {/* 6. Meu perfil (com preferências integradas nele) */}
            <button
              id="sidebar-nav-meu-perfil"
              onClick={() => {
                onOpenUserProfile();
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center rounded-xl transition-all cursor-pointer ${
                isDesktopSidebarCollapsed
                  ? 'h-9 justify-center'
                  : 'px-2.5 py-2 gap-2 text-[11px] font-medium'
              } text-slate-300 hover:bg-white/5 hover:text-white border border-transparent`}
              title={`Meu perfil (${userProfile.name})`}
            >
              <User className="w-4 h-4 text-rose-400 shrink-0" />
              {!isDesktopSidebarCollapsed && (
                <div className="truncate text-left flex-1 min-w-0">
                  <span className="block truncate">Meu perfil</span>
                </div>
              )}
            </button>

            {/* 7. Indique e ganhe (Item INDEPENDENTE fora do menu retrátil, com destaque visual moderado) */}
            <button
              id="sidebar-nav-indique-ganhe"
              onClick={() => {
                setActiveInstitutionalPage('referral');
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center rounded-xl transition-all cursor-pointer ${
                isDesktopSidebarCollapsed
                  ? 'h-9 justify-center'
                  : 'px-2.5 py-2 gap-2 text-[11px] font-medium'
              } ${
                activeInstitutionalPage === 'referral'
                  ? 'bg-gradient-to-r from-rose-500/25 via-purple-600/25 to-indigo-600/25 text-white border border-rose-400/40 shadow-xs'
                  : 'bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-rose-950/25 text-rose-200/90 hover:text-white hover:from-purple-900/50 hover:via-indigo-900/40 border border-purple-500/30 hover:border-rose-400/40'
              }`}
              title="Indique e ganhe"
            >
              <Gift className="w-4 h-4 text-rose-400 shrink-0" />
              {!isDesktopSidebarCollapsed && (
                <div className="truncate text-left flex-1 min-w-0 flex items-center justify-between">
                  <span className="truncate">Indique e ganhe</span>
                  <span className="text-[8.5px] px-1.5 py-0.2 rounded-md bg-rose-500/20 border border-rose-400/30 text-rose-300 font-semibold shrink-0">
                    Bônus
                  </span>
                </div>
              )}
            </button>

            {/* 8. GRUPO RETRÁTIL: AJUDA E SEGURANÇA ▾ */}
            <div className="space-y-1 pt-1">
              {isDesktopSidebarCollapsed ? (
                /* Modo menu lateral recolhido: exibe somente estrutura de ícones, sem textos das opções, sem segundo botão de recolher */
                <div className="space-y-1">
                  <button
                    id="sidebar-help-toggle-collapsed"
                    onClick={() => setIsHelpMenuExpanded((prev) => !prev)}
                    className={`w-full h-9 flex items-center justify-center rounded-xl transition-all cursor-pointer ${
                      isHelpMenuExpanded || activeInstitutionalPage !== null
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-400/35 shadow-xs'
                        : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                    title="Ajuda e segurança"
                  >
                    <HelpCircle className="w-4 h-4 text-cyan-400" />
                  </button>

                  {/* Ícones dos 5 itens quando expandido no modo recolhido */}
                  {isHelpMenuExpanded && (
                    <div className="flex flex-col items-center gap-1 py-1 border-y border-indigo-500/20 bg-[#070A17]/60 rounded-xl">
                      {INSTITUTIONAL_MENU_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const isCurrentActive = activeInstitutionalPage === item.id;
                        return (
                          <button
                            key={item.id}
                            id={`sidebar-subnav-collapsed-${item.id}`}
                            onClick={() => {
                              setActiveInstitutionalPage(item.id);
                              setIsMobileMenuOpen(false);
                            }}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                              isCurrentActive
                                ? 'bg-gradient-to-r from-rose-500/25 via-purple-600/25 to-indigo-600/25 text-white border border-rose-400/40 shadow-xs'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                            }`}
                            title={item.title}
                          >
                            <Icon className={`w-3.5 h-3.5 ${isCurrentActive ? 'text-rose-400' : ''}`} />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                /* Modo menu lateral expandido (Desktop e Mobile Drawer) */
                <div>
                  <button
                    id="sidebar-help-toggle"
                    onClick={() => setIsHelpMenuExpanded((prev) => !prev)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-[11px] font-medium transition-all cursor-pointer ${
                      isHelpMenuExpanded || (activeInstitutionalPage !== null && activeInstitutionalPage !== 'referral')
                        ? 'bg-white/5 text-slate-100 border border-indigo-500/25'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                    }`}
                    title="Ajuda e segurança"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="truncate">Ajuda e segurança</span>
                    </div>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${
                        isHelpMenuExpanded ? 'rotate-180 text-rose-400' : ''
                      }`}
                    />
                  </button>

                  {/* Lista retrátil com as 5 opções solicitadas */}
                  {isHelpMenuExpanded && (
                    <div className="mt-1 pl-2.5 pr-1 py-1 space-y-0.5 border-l-2 border-indigo-500/25 ml-2.5 animate-in fade-in duration-150">
                      {INSTITUTIONAL_MENU_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const isCurrentActive = activeInstitutionalPage === item.id;
                        return (
                          <button
                            key={item.id}
                            id={`sidebar-subnav-${item.id}`}
                            onClick={() => {
                              setActiveInstitutionalPage(item.id);
                              setIsMobileMenuOpen(false);
                            }}
                            className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[10.5px] transition-all cursor-pointer text-left ${
                              isCurrentActive
                                ? 'bg-gradient-to-r from-rose-500/25 via-purple-600/25 to-indigo-600/25 text-rose-200 font-semibold border border-rose-400/35 shadow-xs'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                            }`}
                            title={item.title}
                          >
                            <Icon
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isCurrentActive ? 'text-rose-400' : 'text-slate-500'
                              }`}
                            />
                            <span className="truncate">{item.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* RODAPÉ DO MENU */}
        {/* 7. Upgrade (Visualmente separado das funções principais, no final do menu) */}
        <div className="p-2 border-t border-indigo-500/20 bg-[#070A17]/80">
          {onOpenUpgrade && (
            <>
              {isDesktopSidebarCollapsed ? (
                <button
                  id="sidebar-upgrade-mini-btn"
                  onClick={onOpenUpgrade}
                  className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-br from-rose-500 via-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-purple-950/40 hover:scale-105 transition-transform cursor-pointer"
                  title="Upgrade - Planos & Benefícios"
                >
                  <Crown className="w-4 h-4" />
                </button>
              ) : (
                <button
                  id="sidebar-upgrade-btn"
                  onClick={() => {
                    onOpenUpgrade();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl bg-gradient-to-r from-rose-500/15 via-purple-600/15 to-indigo-600/15 hover:from-rose-500/25 hover:via-purple-600/25 hover:to-indigo-600/25 border border-rose-400/30 hover:border-rose-400/50 transition-all text-left group shadow-xs cursor-pointer"
                  title="Acessar planos e benefícios de Upgrade"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-5.5 h-5.5 rounded-lg bg-gradient-to-br from-rose-500 via-purple-600 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                      <Crown className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-slate-100 leading-tight group-hover:text-rose-300 transition-colors">
                        Upgrade
                      </p>
                      <p className="text-[9px] text-slate-400 truncate leading-tight">
                        Planos VIP
                      </p>
                    </div>
                  </div>
                  <span className="text-[8px] font-extrabold px-1.5 py-0.2 rounded-md bg-rose-500/20 border border-rose-400/30 text-rose-300 shrink-0">
                    PRO
                  </span>
                </button>
              )}
            </>
          )}

          {!isDesktopSidebarCollapsed && (
            <div className="flex items-center justify-center gap-1 text-[8.5px] text-slate-500 mt-1.5">
              <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
              <span className="truncate">100% Confidencial</span>
            </div>
          )}
        </div>
      </aside>

      {/* 2. ÁREA PRINCIPAL: GALERIA DE PERSONAGENS OU PÁGINA INSTITUCIONAL SELECIONADA */}
      {activeInstitutionalPage !== null ? (
        <InstitutionalView
          page={activeInstitutionalPage}
          onNavigate={(page) => {
            setActiveInstitutionalPage(page);
          }}
          onBack={() => {
            setActiveInstitutionalPage(null);
          }}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />
      ) : (
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto relative z-10">
        {/* Mobile Header Bar (apenas telas menores que md para abrir menu lateral e perfil) */}
        <header className="md:hidden sticky top-0 z-30 bg-[#090D1A]/85 backdrop-blur-xl border-b border-indigo-500/20 shadow-md shadow-black/20 px-3 py-2 flex items-center justify-between gap-3">
          <button
            id="home-open-mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            title="Abrir menu lateral"
          >
            <Menu className="w-5 h-5" />
          </button>

          <span className="text-xs font-bold text-slate-300 tracking-wide">Galeria</span>

          <button
            id="gallery-open-user-profile-btn"
            onClick={onOpenUserProfile}
            className="p-1.5 text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg shrink-0 cursor-pointer"
            title="Perfil da Usuária"
          >
            <User className="w-4 h-4 text-rose-400" />
          </button>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-3.5 sm:p-4 lg:p-5">
          {/* 3. LOGO NO TOPO DA GALERIA - Composição horizontal centralizada absoluta */}
          <div
            id="gallery-enrosco-brand-header"
            className="flex items-center justify-center pt-2 pb-5 sm:pb-6 select-none"
          >
            <EnroscoLogo variant="horizontal" size="gallery" />
          </div>

          {/* ESTRUTURA OBRIGATÓRIA DE FILTROS E DESCOBERTA */}
          <div className="mb-3 space-y-2.5">
            {/* LINHA DE FILTROS COMPACTOS (1 A 6 NA ORDEM EXATA, APROVEITANDO A LARGURA ÚTIL) */}
            <div
              ref={dropdownsRef}
              className="flex flex-wrap items-center gap-2 relative z-30 w-full"
            >
              {/* 1. MENU RETRÁTIL DE DESCOBERTA (Único controle compacto, fechado por padrão) */}
              <div className="relative">
                <button
                  id="filter-dropdown-discovery-btn"
                  onClick={() => setOpenDropdown(openDropdown === 'discovery' ? null : 'discovery')}
                  className={`px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                    discoveryTab !== 'for_you'
                      ? 'bg-gradient-to-r from-rose-500/20 via-purple-600/20 to-indigo-600/20 border border-rose-400/50 text-white font-semibold shadow-xs'
                      : 'bg-[#0D142B]/85 hover:bg-[#111A38] border border-indigo-500/25 text-slate-300'
                  }`}
                  title="Critério de descoberta"
                >
                  <span>
                    {discoveryTab === 'for_you'
                      ? 'Para você'
                      : discoveryTab === 'popular'
                      ? 'Popular'
                      : 'Mais recente'}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                      openDropdown === 'discovery' ? 'rotate-180 text-rose-400' : ''
                    }`}
                  />
                </button>

                {openDropdown === 'discovery' && (
                  <div className="absolute left-0 top-full mt-1.5 z-40 w-36 bg-[#090D1A]/95 backdrop-blur-xl border border-indigo-500/30 rounded-xl shadow-2xl shadow-black/80 p-1 flex flex-col gap-0.5">
                    {[
                      { id: 'for_you', label: 'Para você' },
                      { id: 'popular', label: 'Popular' },
                      { id: 'latest', label: 'Mais recente' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        id={`discovery-opt-${opt.id}`}
                        onClick={() => {
                          setDiscoveryTab(opt.id as DiscoveryTab);
                          setOpenDropdown(null);
                        }}
                        className={`w-full px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between text-left transition-colors cursor-pointer ${
                          discoveryTab === opt.id
                            ? 'bg-gradient-to-r from-rose-500/30 to-indigo-600/30 text-white font-semibold border border-rose-400/30'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {discoveryTab === opt.id && <Check className="w-3.5 h-3.5 text-rose-400" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. BUSCA (Mantida funcional, visível, filtrando pelo conteúdo dos dados) */}
              <div className="relative flex-1 min-w-[180px] sm:min-w-[220px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="gallery-integrated-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar companheiro..."
                  className="w-full pl-8 pr-7 py-1.5 bg-[#0D142B]/85 hover:bg-[#111A38] focus:bg-[#0D142B] border border-indigo-500/25 hover:border-indigo-400/40 focus:border-rose-400/80 focus:ring-2 focus:ring-rose-500/20 rounded-xl text-xs text-slate-100 placeholder-slate-400 transition-all focus:outline-none shadow-inner"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 text-[10px] cursor-pointer"
                    title="Limpar busca"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* 3. GÊNERO (Controle retrátil compacto, sem repetir 'Gênero' desnecessariamente) */}
              <div className="relative">
                <button
                  id="filter-dropdown-gender-btn"
                  onClick={() => setOpenDropdown(openDropdown === 'gender' ? null : 'gender')}
                  className={`px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                    genderFilter !== 'Qualquer gênero'
                      ? 'bg-gradient-to-r from-rose-500/20 via-purple-600/20 to-indigo-600/20 border border-rose-400/50 text-white font-semibold shadow-xs'
                      : 'bg-[#0D142B]/85 hover:bg-[#111A38] border border-indigo-500/25 text-slate-300'
                  }`}
                  title="Filtro de gênero"
                >
                  <span>{genderFilter}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                      openDropdown === 'gender' ? 'rotate-180 text-rose-400' : ''
                    }`}
                  />
                </button>

                {openDropdown === 'gender' && (
                  <div className="absolute left-0 top-full mt-1.5 z-40 w-40 bg-[#090D1A]/95 backdrop-blur-xl border border-indigo-500/30 rounded-xl shadow-2xl shadow-black/80 p-1 flex flex-col gap-0.5">
                    {(['Qualquer gênero', 'Masculino', 'Feminino', 'LGBT'] as GenderFilter[]).map((option) => (
                      <button
                        key={option}
                        id={`gender-opt-${option}`}
                        onClick={() => {
                          setGenderFilter(option);
                          setOpenDropdown(null);
                        }}
                        className={`w-full px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between text-left transition-colors cursor-pointer ${
                          genderFilter === option
                            ? 'bg-gradient-to-r from-rose-500/30 to-indigo-600/30 text-white font-semibold border border-rose-400/30'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{option}</span>
                        {genderFilter === option && <Check className="w-3.5 h-3.5 text-rose-400" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 4. ESTILO (Controle retrátil compacto: Estilo / Todos, Anime, Realista) */}
              <div className="relative">
                <button
                  id="filter-dropdown-style-btn"
                  onClick={() => setOpenDropdown(openDropdown === 'style' ? null : 'style')}
                  className={`px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                    styleFilter !== 'Todos'
                      ? 'bg-gradient-to-r from-rose-500/20 via-purple-600/20 to-indigo-600/20 border border-rose-400/50 text-white font-semibold shadow-xs'
                      : 'bg-[#0D142B]/85 hover:bg-[#111A38] border border-indigo-500/25 text-slate-300'
                  }`}
                  title="Filtro de estilo"
                >
                  <span>{styleFilter === 'Todos' ? 'Estilo' : styleFilter}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                      openDropdown === 'style' ? 'rotate-180 text-rose-400' : ''
                    }`}
                  />
                </button>

                {openDropdown === 'style' && (
                  <div className="absolute left-0 top-full mt-1.5 z-40 w-36 bg-[#090D1A]/95 backdrop-blur-xl border border-indigo-500/30 rounded-xl shadow-2xl shadow-black/80 p-1 flex flex-col gap-0.5">
                    {(['Todos', 'Anime', 'Realista'] as StyleFilter[]).map((option) => (
                      <button
                        key={option}
                        id={`style-opt-${option}`}
                        onClick={() => {
                          setStyleFilter(option);
                          setOpenDropdown(null);
                        }}
                        className={`w-full px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between text-left transition-colors cursor-pointer ${
                          styleFilter === option
                            ? 'bg-gradient-to-r from-rose-500/30 to-indigo-600/30 text-white font-semibold border border-rose-400/30'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{option}</span>
                        {styleFilter === option && <Check className="w-3.5 h-3.5 text-rose-400" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 5. IDADE (Controle retrátil compacto: Qualquer idade, Adolescente, Jovem adulto, Adulto, Maduro) */}
              <div className="relative">
                <button
                  id="filter-dropdown-age-btn"
                  onClick={() => setOpenDropdown(openDropdown === 'age' ? null : 'age')}
                  className={`px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                    ageFilter !== 'Qualquer idade'
                      ? 'bg-gradient-to-r from-rose-500/20 via-purple-600/20 to-indigo-600/20 border border-rose-400/50 text-white font-semibold shadow-xs'
                      : 'bg-[#0D142B]/85 hover:bg-[#111A38] border border-indigo-500/25 text-slate-300'
                  }`}
                  title="Filtro de faixa etária"
                >
                  <span>{ageFilter}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                      openDropdown === 'age' ? 'rotate-180 text-rose-400' : ''
                    }`}
                  />
                </button>

                {openDropdown === 'age' && (
                  <div className="absolute left-0 top-full mt-1.5 z-40 w-40 bg-[#090D1A]/95 backdrop-blur-xl border border-indigo-500/30 rounded-xl shadow-2xl shadow-black/80 p-1 flex flex-col gap-0.5">
                    {(['Qualquer idade', 'Adolescente', 'Jovem adulto', 'Adulto', 'Maduro'] as AgeFilter[]).map((option) => (
                      <button
                        key={option}
                        id={`age-opt-${option}`}
                        onClick={() => {
                          setAgeFilter(option);
                          setOpenDropdown(null);
                        }}
                        className={`w-full px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between text-left transition-colors cursor-pointer ${
                          ageFilter === option
                            ? 'bg-gradient-to-r from-rose-500/30 to-indigo-600/30 text-white font-semibold border border-rose-400/30'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{option}</span>
                        {ageFilter === option && <Check className="w-3.5 h-3.5 text-rose-400" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 6. ORIENTAÇÃO (Controle retrátil compacto: Qualquer orientação, Gay, Hétero - sem repetir 'Orientação') */}
              <div className="relative">
                <button
                  id="filter-dropdown-orientation-btn"
                  onClick={() => setOpenDropdown(openDropdown === 'orientation' ? null : 'orientation')}
                  className={`px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                    orientationFilter !== 'Qualquer orientação'
                      ? 'bg-gradient-to-r from-rose-500/20 via-purple-600/20 to-indigo-600/20 border border-rose-400/50 text-white font-semibold shadow-xs'
                      : 'bg-[#0D142B]/85 hover:bg-[#111A38] border border-indigo-500/25 text-slate-300'
                  }`}
                  title="Filtro de orientação"
                >
                  <span>{orientationFilter}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                      openDropdown === 'orientation' ? 'rotate-180 text-rose-400' : ''
                    }`}
                  />
                </button>

                {openDropdown === 'orientation' && (
                  <div className="absolute left-0 top-full mt-1.5 z-40 w-40 bg-[#090D1A]/95 backdrop-blur-xl border border-indigo-500/30 rounded-xl shadow-2xl shadow-black/80 p-1 flex flex-col gap-0.5">
                    {(['Qualquer orientação', 'Gay', 'Hétero'] as OrientationFilter[]).map((option) => (
                      <button
                        key={option}
                        id={`orientation-opt-${option}`}
                        onClick={() => {
                          setOrientationFilter(option);
                          setOpenDropdown(null);
                        }}
                        className={`w-full px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between text-left transition-colors cursor-pointer ${
                          orientationFilter === option
                            ? 'bg-gradient-to-r from-rose-500/30 to-indigo-600/30 text-white font-semibold border border-rose-400/30'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{option}</span>
                        {orientationFilter === option && <Check className="w-3.5 h-3.5 text-rose-400" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Botão para limpar todos os filtros quando ativos (sem exibir contagem de resultados) */}
              {hasActiveFilters && (
                <div className="ml-auto flex items-center">
                  <button
                    id="clear-all-filters-btn"
                    onClick={handleResetAllFilters}
                    className="flex items-center gap-1 text-[11px] text-rose-400 hover:text-rose-300 font-semibold px-2.5 py-1.5 rounded-xl hover:bg-rose-500/10 border border-rose-500/25 transition-colors cursor-pointer"
                    title="Restaurar todos os filtros para o padrão"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Limpar filtros</span>
                  </button>
                </div>
              )}
            </div>

            {/* FAIXA HORIZONTAL DE PERSONALIDADES E TEMAS (COMEÇA DIRETO EM 'Todos') */}
            <div
              id="gallery-personalidades-row"
              className="relative flex items-center bg-[#090D1A]/70 p-1.5 rounded-2xl border border-indigo-500/20 backdrop-blur-md overflow-hidden"
            >
              {/* Seta esquerda para deslizar no desktop/tablet */}
              <button
                onClick={() => scrollCategories('left')}
                className="hidden sm:flex shrink-0 w-6 h-6 items-center justify-center rounded-full bg-[#0D142B]/90 hover:bg-[#131D3E] border border-indigo-500/30 text-slate-300 hover:text-white transition-colors cursor-pointer mr-1 z-10 shadow-sm"
                title="Deslizar para a esquerda"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              {/* Faixa deslizante horizontal com as 23 categorias começando em 'Todos' */}
              <div
                ref={categoriesScrollRef}
                className="flex-1 flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none py-0.5 px-0.5 scroll-smooth"
              >
                {CATEGORY_ITEMS.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  const displayLabel = getCategoryDisplayLabel(cat);

                  return (
                    <button
                      key={cat.id}
                      id={`category-pill-${cat.id}`}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-r from-rose-500 via-purple-600 to-indigo-600 text-white font-semibold shadow-md shadow-purple-950/40 border border-white/20'
                          : 'bg-[#0D142B]/80 hover:bg-[#131D3E] text-slate-300 hover:text-white border border-indigo-500/20 hover:border-indigo-400/40'
                      }`}
                    >
                      {displayLabel}
                    </button>
                  );
                })}
              </div>

              {/* Seta direita para deslizar no desktop/tablet */}
              <button
                onClick={() => scrollCategories('right')}
                className="hidden sm:flex shrink-0 w-6 h-6 items-center justify-center rounded-full bg-[#0D142B]/90 hover:bg-[#131D3E] border border-indigo-500/30 text-slate-300 hover:text-white transition-colors cursor-pointer ml-1 z-10 shadow-sm"
                title="Deslizar para a direita"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 
            GRADE RESPONSIVA DE PERSONAGENS:
            - Desktop com menu fechado: 5 colunas (lg:grid-cols-5)
            - Desktop com menu aberto: 3-4 colunas (lg:grid-cols-3 xl:grid-cols-4)
            - Tablet: 3 colunas (md:grid-cols-3)
            - Mobile: 2 colunas (grid-cols-2)
          */}
          <div
            className={`grid grid-cols-2 md:grid-cols-3 ${
              isDesktopSidebarCollapsed ? 'lg:grid-cols-5' : 'lg:grid-cols-3 xl:grid-cols-4'
            } gap-2.5 sm:gap-3 lg:gap-3.5`}
          >
            {filteredBoyfriends.map((bf) => {
              const relState = relationshipStates[bf.id];
              const history = chatHistories[bf.id] || [];
              const conversationCount =
                history.length > 0
                  ? history.length
                  : relState?.totalMessagesExchanged || 0;
              const isFavorite = favoriteIds.includes(bf.id);

              return (
                <div
                  key={bf.id}
                  id={`character-card-${bf.id}`}
                  onClick={() => onSelectCharacter(bf.id)}
                  className="group cursor-pointer relative aspect-[3/4.3] rounded-2xl overflow-hidden bg-[#090D1A] border border-indigo-500/20 hover:border-rose-400/60 shadow-md shadow-black/30 hover:shadow-xl hover:shadow-purple-950/30 transition-all duration-300 flex flex-col justify-end"
                >
                  {/* Fotografia vertical cobrindo praticamente todo o card */}
                  <img
                    src={bf.avatar}
                    alt={bf.name}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-[center_15%] group-hover:scale-103 transition-transform duration-500 ease-out"
                  />

                  {/* Sutil vinheta superior para contraste dos badges */}
                  <div className="absolute top-0 inset-x-0 h-14 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />

                  {/* Indicador de status superior discreto */}
                  <div className="absolute top-2 left-2 flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full bg-[#070A17]/70 backdrop-blur-md border border-white/10 text-slate-200 text-[9px] font-medium pointer-events-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>Online</span>
                  </div>

                  {/* OVERLAY TRANSLÚCIDO INFERIOR INTEGRADO À PRÓPRIA FOTOGRAFIA */}
                  <div className="relative z-10 p-2.5 sm:p-3 bg-gradient-to-t from-[#070A17]/95 via-[#090D1A]/75 to-transparent backdrop-blur-[2px] pt-10 flex flex-col justify-end text-white">
                    {/* Nome do personagem, idade */}
                    <div className="flex items-baseline gap-1 min-w-0">
                      <h3 className="text-xs sm:text-[13px] font-bold text-white tracking-tight leading-tight truncate drop-shadow-xs">
                        {bf.name}{bf.age ? `, ${bf.age}` : ''}
                      </h3>
                    </div>

                    {/* Descrição curta em 1-2 linhas (~10px, fina e elegante) */}
                    <p className="text-[10px] font-light text-slate-300/90 leading-tight line-clamp-2 mt-1 select-none drop-shadow-xs">
                      {bf.bio}
                    </p>

                    {/* Na parte inferior: ♡ favorito · 💬 quantidade de conversas */}
                    <div className="flex items-center gap-2 pt-1.5 mt-1.5 border-t border-white/10 text-[10px] text-slate-300 select-none">
                      {/* Favorito */}
                      <button
                        type="button"
                        onClick={(e) => handleToggleFavorite(bf.id, e)}
                        className="flex items-center gap-1 hover:text-rose-400 transition-colors py-0.5 cursor-pointer group/fav whitespace-nowrap shrink-0"
                        title={isFavorite ? 'Remover dos favoritos' : 'Guardar na galeria pessoal'}
                      >
                        <Heart
                          className={`w-3 h-3 transition-transform group-hover/fav:scale-110 ${
                            isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-400 group-hover/fav:text-rose-400'
                          }`}
                        />
                        <span className={isFavorite ? 'text-rose-300 font-medium' : 'text-slate-400 group-hover/fav:text-rose-300'}>
                          favorito
                        </span>
                      </button>

                      <span className="text-indigo-400/50 text-[9px] shrink-0">·</span>

                      {/* Quantidade de conversas */}
                      <div
                        className="flex items-center gap-1 text-slate-400 whitespace-nowrap min-w-0"
                        title={`${conversationCount} ${conversationCount === 1 ? 'conversa' : 'conversas'}`}
                      >
                        <MessageCircle className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="text-[10px] text-slate-300 font-medium truncate">
                          {conversationCount} {conversationCount === 1 ? 'conversa' : 'conversas'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty Search Result */}
          {filteredBoyfriends.length === 0 && (
            <div className="text-center py-12 bg-[#090D1A]/90 border border-indigo-500/25 rounded-2xl p-6 max-w-sm mx-auto mt-8 shadow-xl shadow-black/40">
              <Search className="w-6 h-6 text-slate-500 mx-auto mb-2" />
              <h4 className="text-sm font-bold text-slate-100 mb-1">
                Nenhum companheiro encontrado
              </h4>
              <p className="text-xs text-slate-400 mb-3">
                Tente buscar com outro termo ou selecione todos os companheiros.
              </p>
              <button
                id="empty-state-reset-filters-btn"
                onClick={handleResetAllFilters}
                className="px-3.5 py-1.5 bg-gradient-to-r from-rose-500 via-purple-600 to-indigo-600 hover:opacity-90 text-white text-xs font-semibold rounded-xl transition-opacity cursor-pointer shadow-md shadow-purple-950/40"
              >
                Limpar todos os filtros
              </button>
            </div>
          )}
        </main>
      </div>
      )}

      {/* Modais das Novas Áreas do Menu Lateral */}
      <MemoryModal
        isOpen={isMemoryOpen}
        onClose={() => setIsMemoryOpen(false)}
        relationshipStates={relationshipStates}
        onSelectCharacter={(id) => {
          setIsMemoryOpen(false);
          if (onStartRelationship) {
            onStartRelationship(id);
          } else {
            onSelectCharacter(id);
          }
        }}
      />

      <RelationshipsModal
        isOpen={isRelationshipsOpen}
        onClose={() => setIsRelationshipsOpen(false)}
        relationshipStates={relationshipStates}
        onSelectCharacterToChat={(id) => {
          setIsRelationshipsOpen(false);
          if (onStartRelationship) {
            onStartRelationship(id);
          } else {
            onSelectCharacter(id);
          }
        }}
        onSelectCharacterForProfile={(id) => {
          setIsRelationshipsOpen(false);
          onSelectCharacter(id);
        }}
      />

      <CreateAvatarModal
        isOpen={isCreateAvatarOpen}
        onClose={() => setIsCreateAvatarOpen(false)}
      />

      <GenerateMediaModal
        isOpen={isGenerateMediaOpen}
        onClose={() => setIsGenerateMediaOpen(false)}
        onOpenUpgrade={onOpenUpgrade}
      />
    </div>
  );
};
