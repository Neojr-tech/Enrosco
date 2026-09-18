import React, { useState } from 'react';
import {
  LifeBuoy,
  Search,
  User,
  MessageSquare,
  Sparkles,
  Heart,
  Wand2,
  Crown,
  ShieldCheck,
  ChevronRight,
  BookOpen,
  FileQuestion,
  Info,
} from 'lucide-react';
import { InstitutionalLayout, InstitutionalPageType } from './InstitutionalLayout';

interface HelpCenterPageProps {
  onNavigate: (page: InstitutionalPageType) => void;
  onBack: () => void;
  onOpenMobileMenu?: () => void;
}

interface HelpTopic {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  badge?: string;
  sampleArticles: string[];
}

const HELP_TOPICS: HelpTopic[] = [
  {
    id: 'conta',
    title: 'Conta e Perfil',
    icon: User,
    description: 'Gerenciamento de dados cadastrais, apelido, preferências e personalização.',
    sampleArticles: [
      'Como editar meu nome e estilo de conversa',
      'Configurações de privacidade da conta',
      'Como redefinir dados locais da sessão',
    ],
  },
  {
    id: 'conversas',
    title: 'Conversas e Áudios',
    icon: MessageSquare,
    description: 'Envio de mensagens, respostas em tempo real, sugestões contextuais e voz.',
    sampleArticles: [
      'Como ativar e ouvir o áudio do companheiro',
      'Reiniciar ou limpar uma conversa específica',
      'Compreendendo o tempo de resposta da inteligência artificial',
    ],
  },
  {
    id: 'personagens',
    title: 'Personagens e Avatares',
    icon: Sparkles,
    description: 'Catálogo de companheiros, arquétipos, histórias de abertura e criação.',
    sampleArticles: [
      'Como funcionam as 23 categorias e temas na Galeria',
      'Passo a passo para criar seu próprio avatar',
      'Personalizando histórias e cenários de abertura',
    ],
  },
  {
    id: 'relacionamentos',
    title: 'Relacionamentos e Afinidade',
    icon: Heart,
    description: 'Pontos de conexão, níveis de afeto, memórias registradas e marcos.',
    sampleArticles: [
      'Como subir o nível de intimidade com um personagem',
      'O que são marcos e lembranças afetivas',
      'Como funciona a linha do tempo de relacionamento',
    ],
  },
  {
    id: 'midia',
    title: 'Imagens e Vídeos',
    icon: Wand2,
    description: 'Geração visual de fotos e clipes animados por IA em cenários customizados.',
    sampleArticles: [
      'Formatos e estilos disponíveis para fotos dos personagens',
      'Como funciona a fila de geração de imagens',
      'Diretrizes de geração de mídia e recursos VIP',
    ],
  },
  {
    id: 'planos',
    title: 'Planos e Upgrade',
    icon: Crown,
    description: 'Benefícios PRO/VIP, modelos de IA sem filas e recursos exclusivos.',
    sampleArticles: [
      'Diferenças entre o acesso padrão e o plano Upgrade',
      'Como desbloquear geração de vídeos ilimitada',
      'Gerenciamento de status e benefícios ativos',
    ],
  },
  {
    id: 'seguranca',
    title: 'Segurança e Privacidade',
    icon: ShieldCheck,
    description: 'Proteção de dados, sigilo total das conversas e diretrizes da comunidade.',
    sampleArticles: [
      'Como o Enrosco protege suas conversas e memórias',
      'Diretrizes para maiores de 18 anos',
      'Como denunciar ou bloquear um personagem',
    ],
  },
];

export const HelpCenterPage: React.FC<HelpCenterPageProps> = ({
  onNavigate,
  onBack,
  onOpenMobileMenu,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const filteredTopics = HELP_TOPICS.filter((topic) => {
    const q = searchQuery.toLowerCase();
    return (
      topic.title.toLowerCase().includes(q) ||
      topic.description.toLowerCase().includes(q) ||
      topic.sampleArticles.some((art) => art.toLowerCase().includes(q))
    );
  });

  return (
    <InstitutionalLayout
      currentPage="help"
      onNavigate={onNavigate}
      onBack={onBack}
      onOpenMobileMenu={onOpenMobileMenu}
      title="Central de ajuda"
      subtitle="Encontre orientações detalhadas, tutoriais e respostas para tirar o máximo proveito da sua experiência no Enrosco."
      badge="Suporte & Assistência"
      icon={<LifeBuoy className="w-5 h-5" />}
    >
      {/* Banner Informativo de Preparação Estrutural */}
      <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-cyan-300">Estrutura de Autoatendimento:</span>{' '}
          A Central de Ajuda organiza a documentação em tópicos temáticos preparados para receber novos artigos e tutoriais passo a passo. Utilize as categorias abaixo para explorar guias rápidos.
        </div>
      </div>

      {/* Caixa de Busca com Título Proeminente */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-500/10 via-purple-600/10 to-indigo-600/10 border border-indigo-500/25">
        <h2 className="text-base sm:text-lg font-bold text-slate-100 mb-1">
          Como podemos ajudar você hoje?
        </h2>
        <p className="text-xs text-slate-400 mb-3.5">
          Pesquise por qualquer assunto ou selecione uma das áreas temáticas abaixo.
        </p>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="help-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ex: criar avatar, salvar conversa, áudio, assinatura..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#090D1A] border border-indigo-500/30 text-slate-200 placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-rose-400/50 focus:ring-1 focus:ring-rose-400/30 transition-all"
          />
        </div>
      </div>

      {/* Grid das 7 Áreas Temáticas Solicitadas */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400">
            Navegar por Áreas Temáticas ({filteredTopics.length})
          </h3>
          <span className="text-[11px] text-slate-500">Documentação organizada</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {filteredTopics.map((topic) => {
            const Icon = topic.icon;
            const isSelected = selectedTopic === topic.id;

            return (
              <div
                key={topic.id}
                id={`help-topic-${topic.id}`}
                className={`p-4 rounded-2xl border transition-all text-left ${
                  isSelected
                    ? 'bg-[#0D142B] border-rose-400/40 shadow-md shadow-purple-950/30'
                    : 'bg-[#090D1A]/80 hover:bg-[#0D142B]/90 border-indigo-500/20 hover:border-indigo-500/35'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-500/20 via-purple-600/20 to-indigo-600/20 border border-rose-400/30 flex items-center justify-center text-rose-400 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-100">
                        {topic.title}
                      </h4>
                      <span className="text-[10px] text-slate-400">
                        {topic.sampleArticles.length} guias preparados
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedTopic(isSelected ? null : topic.id)}
                    className="p-1 rounded-lg hover:bg-white/5 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                    title={isSelected ? 'Recolher guias' : 'Expandir guias'}
                  >
                    <ChevronRight
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isSelected ? 'rotate-90 text-rose-400' : ''
                      }`}
                    />
                  </button>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {topic.description}
                </p>

                {/* Artigos e Guias Preparados para cada Área */}
                <div className="space-y-1.5 pt-2 border-t border-indigo-500/15">
                  {topic.sampleArticles.map((art, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-[11px] text-slate-400 hover:text-rose-300 transition-colors py-0.5 cursor-pointer group"
                      onClick={() => onNavigate('faq')}
                    >
                      <BookOpen className="w-3 h-3 text-slate-500 group-hover:text-rose-400 shrink-0" />
                      <span className="truncate">{art}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Seção Rápida de Primeiros Passos no Enrosco */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#0D142B]/70 border border-indigo-500/20">
        <h3 className="text-xs sm:text-sm font-bold text-slate-100 mb-2 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-rose-400" />
          Guia Rápido: Primeiros Passos no Enrosco
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-bold flex items-center justify-center mb-1.5">
              1
            </span>
            <p className="font-semibold text-slate-100">Escolha um Companheiro</p>
            <p className="text-[11px] text-slate-400 mt-1">
              Filtre por estilo e personalidade na galeria e abra o perfil completo.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold flex items-center justify-center mb-1.5">
              2
            </span>
            <p className="font-semibold text-slate-100">Inicie o Relacionamento</p>
            <p className="text-[11px] text-slate-400 mt-1">
              Escolha uma situação de abertura e converse livremente em tempo real.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold flex items-center justify-center mb-1.5">
              3
            </span>
            <p className="font-semibold text-slate-100">Cultive a Memória</p>
            <p className="text-[11px] text-slate-400 mt-1">
              A cada interação o personagem se torna mais próximo, acumulando recordações.
            </p>
          </div>
        </div>
      </div>

      {/* Caixa de Acesso Rápido ao FAQ e Segurança */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-white/5 border border-indigo-500/20 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <FileQuestion className="w-4 h-4 text-rose-400 shrink-0" />
          <span>Dúvidas pontuais? Consulte também nossa lista de perguntas frequentes.</span>
        </div>
        <button
          onClick={() => onNavigate('faq')}
          className="px-3.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-400/30 font-semibold transition-colors cursor-pointer shrink-0"
        >
          Ver FAQ Completo
        </button>
      </div>
    </InstitutionalLayout>
  );
};
