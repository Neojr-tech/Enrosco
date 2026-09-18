import React, { useState, useMemo } from 'react';
import {
  HelpCircle,
  Search,
  ChevronDown,
  Sparkles,
  Heart,
  MessageSquare,
  Brain,
  Wand2,
  Crown,
  User,
  ShieldCheck,
} from 'lucide-react';
import { InstitutionalLayout, InstitutionalPageType } from './InstitutionalLayout';

interface FaqPageProps {
  onNavigate: (page: InstitutionalPageType) => void;
  onBack: () => void;
  onOpenMobileMenu?: () => void;
}

interface FaqItem {
  id: string;
  category: string;
  categoryLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  // 1. Funcionamento do Enrosco
  {
    id: 'func-1',
    category: 'funcionamento',
    categoryLabel: 'Funcionamento Geral',
    icon: Sparkles,
    question: 'O que é o Enrosco e como a plataforma funciona?',
    answer:
      'O Enrosco é uma plataforma de convivência com companheiros e namorados virtuais movidos por inteligência artificial avançada. Você pode explorar diversos perfis com personalidades distintas, iniciar conversas imersivas em tempo real, construir afinidade e vivenciar narrativas interativas e acolhedoras em um ambiente seguro e privativo.',
  },
  {
    id: 'func-2',
    category: 'funcionamento',
    categoryLabel: 'Funcionamento Geral',
    icon: Sparkles,
    question: 'As respostas dos personagens são geradas em tempo real?',
    answer:
      'Sim. Todas as interações são dinamicamente geradas pelo modelo de linguagem de inteligência artificial de acordo com a biografia, temperamento, profissão e humor específicos de cada companheiro.',
  },

  // 2. Personagens
  {
    id: 'pers-1',
    category: 'personagens',
    categoryLabel: 'Personagens',
    icon: User,
    question: 'Como os personagens são criados e estruturados?',
    answer:
      'Cada personagem possui uma identidade própria: arquétipo, biografia completa, interesses, tom de voz, estilo de comunicação e cenários de abertura. Você pode filtrá-los por personalidade, estilo e gênero na galeria.',
  },
  {
    id: 'pers-2',
    category: 'personagens',
    categoryLabel: 'Personagens',
    icon: User,
    question: 'Posso personalizar ou criar meus próprios companheiros?',
    answer:
      'Sim! Através da opção "Criar avatar" no menu lateral, você pode definir o nome, aparência, estilo, personalidade e preferências de um novo companheiro exclusivo.',
  },

  // 3. Relacionamentos
  {
    id: 'rel-1',
    category: 'relacionamentos',
    categoryLabel: 'Relacionamentos',
    icon: Heart,
    question: 'Como funciona o nível de relacionamento e afinidade?',
    answer:
      'Conforme você conversa e interage com um companheiro, você acumula pontos de afinidade e sobe de nível de proximidade (desde Paquera Inicial, Conexão Especial, Intimidade Crescente até Parceria Profunda). Cada nível aprofunda as reações e o carinho mútuo.',
  },
  {
    id: 'rel-2',
    category: 'relacionamentos',
    categoryLabel: 'Relacionamentos',
    icon: Heart,
    question: 'Posso redefinir ou reiniciar meu relacionamento com um personagem?',
    answer:
      'Sim. No painel de perfil ou nas opções laterais da conversa, você pode reiniciar o progresso e o histórico sempre que desejar começar uma nova história do zero.',
  },

  // 4. Conversas
  {
    id: 'conv-1',
    category: 'conversas',
    categoryLabel: 'Conversas',
    icon: MessageSquare,
    question: 'Como funcionam as opções de áudio e mensagens no chat?',
    answer:
      'No chat você pode trocar mensagens de texto, escolher sugestões rápidas de conversa e ouvir a voz sintetizada do personagem com entonações coerentes com a sua personalidade.',
  },
  {
    id: 'conv-2',
    category: 'conversas',
    categoryLabel: 'Conversas',
    icon: MessageSquare,
    question: 'Minhas conversas são privadas e sigilosas?',
    answer:
      'Sim. Suas interações são tratadas com total privacidade e discrição. O Enrosco não expõe seus diálogos publicamente nem compartilha seu histórico com outros usuários.',
  },

  // 5. Memória
  {
    id: 'mem-1',
    category: 'memoria',
    categoryLabel: 'Memória',
    icon: Brain,
    question: 'Como funciona a área de Memória do Enrosco?',
    answer:
      'A área de Memória reúne os momentos marcantes, recordações acumuladas e preferências que seu companheiro aprende sobre você ao longo dos dias. Isso permite conversas mais ricas e contextuais.',
  },
  {
    id: 'mem-2',
    category: 'memoria',
    categoryLabel: 'Memória',
    icon: Brain,
    question: 'Posso consultar ou gerenciar o que foi registrado na Memória?',
    answer:
      'Sim. Ao clicar em "Memória" no menu lateral, você visualiza a linha do tempo afetiva com cada personagem com quem você já interagiu.',
  },

  // 6. Imagens e vídeos
  {
    id: 'midia-1',
    category: 'midia',
    categoryLabel: 'Imagens e Vídeos',
    icon: Wand2,
    question: 'O que é a ferramenta "Gerar imagem ou vídeo"?',
    answer:
      'É um recurso criativo que permite solicitar fotos e pequenos clipes cinemáticos gerados por inteligência artificial dos personagens em diversas situações, roupas e cenários cotidianos.',
  },
  {
    id: 'midia-2',
    category: 'midia',
    categoryLabel: 'Imagens e Vídeos',
    icon: Wand2,
    question: 'A geração de vídeo está disponível para todos os usuários?',
    answer:
      'A geração de vídeos é um recurso de computação intensiva disponibilizado em planos especiais (Upgrade VIP/PRO) e fases de testes promocionais da plataforma.',
  },

  // 7. Planos e Upgrade
  {
    id: 'plan-1',
    category: 'planos',
    categoryLabel: 'Planos & Upgrade',
    icon: Crown,
    question: 'Quais vantagens o Upgrade oferece?',
    answer:
      'O Upgrade para planos VIP/PRO concede benefícios como mensagens sem tempo de espera, modelos de linguagem com maior memória de longo prazo, prioridade de geração de mídia e acesso a companheiros exclusivos.',
  },
  {
    id: 'plan-2',
    category: 'planos',
    categoryLabel: 'Planos & Upgrade',
    icon: Crown,
    question: 'O Enrosco possui versão gratuita?',
    answer:
      'Sim! A experiência inicial permite explorar a galeria, conversar com personagens e conhecer a plataforma sem custo obrigatório.',
  },

  // 8. Conta e Segurança
  {
    id: 'conta-1',
    category: 'conta',
    categoryLabel: 'Conta & Perfil',
    icon: User,
    question: 'Como gerencio minhas preferências de perfil?',
    answer:
      'Basta clicar em "Meu perfil" no menu lateral para ajustar seu nome de exibição, apelido carinhoso, pronome de tratamento e estilo de comunicação preferido.',
  },
  {
    id: 'sec-1',
    category: 'seguranca',
    categoryLabel: 'Segurança & Proteção',
    icon: ShieldCheck,
    question: 'A plataforma é restrita para maiores de idade?',
    answer:
      'Sim. O Enrosco é voltado para o público adulto (18+), prezando por relações virtuais maduras, respeitosas e em conformidade com as diretrizes de proteção e moderação ética.',
  },
];

const CATEGORIES = [
  { id: 'todas', label: 'Todas as dúvidas' },
  { id: 'funcionamento', label: 'Funcionamento' },
  { id: 'personagens', label: 'Personagens' },
  { id: 'relacionamentos', label: 'Relacionamentos' },
  { id: 'conversas', label: 'Conversas' },
  { id: 'memoria', label: 'Memória' },
  { id: 'midia', label: 'Imagens e Vídeos' },
  { id: 'planos', label: 'Planos & Upgrade' },
  { id: 'seguranca', label: 'Segurança' },
];

export const FaqPage: React.FC<FaqPageProps> = ({
  onNavigate,
  onBack,
  onOpenMobileMenu,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({
    'func-1': true,
    'rel-1': true,
  });

  const toggleItem = (id: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredItems = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'todas' || item.category === selectedCategory;
      const matchesSearch =
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <InstitutionalLayout
      currentPage="faq"
      onNavigate={onNavigate}
      onBack={onBack}
      onOpenMobileMenu={onOpenMobileMenu}
      title="Perguntas frequentes"
      subtitle="Encontre respostas claras e diretas sobre o funcionamento do Enrosco, interações com companheiros virtuais, memórias afetivas e recursos da plataforma."
      badge="FAQ Institucional"
      icon={<HelpCircle className="w-5 h-5" />}
    >
      {/* Aviso institucional inicial */}
      <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-slate-300 leading-relaxed">
        <span className="font-semibold text-rose-300">Conteúdo informativo inicial:</span>{' '}
        Esta central reúne as principais dúvidas da comunidade. Novas perguntas e respostas detalhadas são adicionadas periodicamente à medida que novas funcionalidades são lançadas.
      </div>

      {/* Barra de Busca de Dúvidas */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          id="faq-search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar por palavra-chave (ex: memória, áudio, assinatura, segurança)..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0D142B] border border-indigo-500/25 text-slate-200 placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-rose-400/50 focus:ring-1 focus:ring-rose-400/30 transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            Limpar
          </button>
        )}
      </div>

      {/* Categorias Rápidas */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                isSelected
                  ? 'bg-rose-500/20 text-rose-200 border border-rose-400/40 font-semibold shadow-xs'
                  : 'bg-[#0D142B]/80 hover:bg-[#131D3E] text-slate-400 hover:text-slate-200 border border-indigo-500/20'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Lista Accordion de Perguntas */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="text-center py-10 px-4 rounded-2xl bg-[#0D142B]/40 border border-indigo-500/15">
            <HelpCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="text-sm text-slate-300 font-semibold">
              Nenhuma pergunta encontrada para sua busca.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Tente utilizar termos mais gerais ou limpe a caixa de pesquisa.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('todas');
              }}
              className="mt-3 px-3.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-400/30 text-xs font-medium transition-colors cursor-pointer"
            >
              Ver todas as perguntas
            </button>
          </div>
        ) : (
          filteredItems.map((item) => {
            const isExpanded = !!expandedItems[item.id];
            const ItemIcon = item.icon;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isExpanded
                    ? 'bg-[#0D142B] border-rose-500/35 shadow-md shadow-purple-950/20'
                    : 'bg-[#090D1A]/80 hover:bg-[#0D142B]/90 border-indigo-500/20'
                }`}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isExpanded
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                          : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      <ItemIcon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-rose-400/80 block">
                        {item.categoryLabel}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-100 leading-snug">
                        {item.question}
                      </h3>
                    </div>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isExpanded
                        ? 'rotate-180 bg-rose-500/20 text-rose-300'
                        : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-4 pt-1 border-t border-indigo-500/15 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Card Auxiliar: Não encontrou o que procurava? */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-rose-500/10 via-purple-600/10 to-indigo-600/10 border border-indigo-500/25 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>
          <h4 className="text-xs sm:text-sm font-bold text-slate-100">
            Ainda com dúvidas sobre o Enrosco?
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Consulte a Central de ajuda para mais tópicos ou verifique as diretrizes de segurança.
          </p>
        </div>
        <button
          onClick={() => onNavigate('help')}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-500 via-purple-600 to-indigo-600 hover:opacity-90 text-white text-xs font-bold transition-all shadow-xs shrink-0 cursor-pointer"
        >
          Acessar Central de Ajuda
        </button>
      </div>
    </InstitutionalLayout>
  );
};
