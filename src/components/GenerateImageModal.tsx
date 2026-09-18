import React, { useState } from 'react';
import { X, Wand2, Sparkles, Camera, Film, Crown } from 'lucide-react';

interface GenerateMediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenUpgrade?: () => void;
}

export const GenerateMediaModal: React.FC<GenerateMediaModalProps> = ({
  isOpen,
  onClose,
  onOpenUpgrade,
}) => {
  const [selectedMediaType, setSelectedMediaType] = useState<'imagem' | 'video'>('imagem');

  if (!isOpen) return null;

  return (
    <div
      id="generate-media-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md font-['Plus_Jakarta_Sans',sans-serif] animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="generate-media-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[85vh] flex flex-col bg-[#090D1A] rounded-2xl border border-indigo-500/30 shadow-2xl shadow-purple-950/40 text-slate-200 overflow-hidden"
      >
        {/* Glow decorativo */}
        <div className="absolute -top-20 -left-20 w-56 h-56 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-56 h-56 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="relative z-10 px-5 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-[#0D142B]/80 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-500 via-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-purple-950/40">
              <Wand2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-sm text-slate-100">Gerar imagem ou vídeo</h2>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-purple-500/20 border border-purple-400/30 text-purple-300 font-bold uppercase">
                  Em Breve
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Momentos visuais e cinemáticos dos seus companheiros
              </p>
            </div>
          </div>

          <button
            id="close-generate-media-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Seleção do Tipo de Mídia (Imagem vs Vídeo) */}
        <div className="relative z-10 px-5 pt-3 flex gap-2 border-b border-indigo-500/20 bg-[#0D142B]/40">
          <button
            onClick={() => setSelectedMediaType('imagem')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
              selectedMediaType === 'imagem'
                ? 'border-rose-400 text-rose-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Geração de Imagem</span>
          </button>
          <button
            onClick={() => setSelectedMediaType('video')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
              selectedMediaType === 'video'
                ? 'border-purple-400 text-purple-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span className="flex items-center gap-1">
              Vídeo Curto
              <span className="text-[8px] px-1 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-400/30 font-bold uppercase">
                VIP
              </span>
            </span>
          </button>
        </div>

        {/* Content / Placeholder visual limpo */}
        <div className="relative z-10 p-5 space-y-4 overflow-y-auto flex-1">
          {selectedMediaType === 'imagem' ? (
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-purple-500/10 via-indigo-500/10 to-rose-500/10 border border-indigo-500/20 text-xs text-slate-300 leading-relaxed">
              <p className="font-medium text-slate-200 mb-1 flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-rose-400" />
                Retratos & Momentos Visuais
              </p>
              Gere retratos exclusivos, selfies e fotos em cenários especiais ao lado dos seus companheiros favoritos.
              <span className="block mt-1 text-[11px] text-slate-400">
                • Disponibilidade conforme a franquia do plano do usuário.
              </span>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-purple-600/10 to-indigo-600/10 border border-amber-500/25 text-xs text-slate-300 leading-relaxed">
              <p className="font-medium text-amber-200 mb-1 flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-amber-400" />
                Vídeos Curtos Cinemáticos
              </p>
              Crie clipes animados com reações emotivas, saudações dinâmicas e momentos vivos dos seus companheiros.
              <span className="block mt-1 text-[11px] text-amber-300/80 font-medium">
                • Recurso exclusivo dos planos pagos (VIP / Pro).
              </span>
            </div>
          )}

          {/* Placeholder controls */}
          <div className="space-y-3 opacity-75 pointer-events-none">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Descreva a cena ou momento desejado
              </label>
              <textarea
                disabled
                rows={3}
                placeholder={
                  selectedMediaType === 'imagem'
                    ? 'Ex: Passeando na praia ao pôr do sol, tomando café em Paris...'
                    : 'Ex: Sorrindo e acenando sob as luzes da cidade à noite...'
                }
                className="w-full px-3 py-2 bg-[#0D142B] border border-indigo-500/20 rounded-xl text-xs text-slate-400 resize-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                {selectedMediaType === 'imagem' ? 'Estilo Fotográfico' : 'Estilo de Movimento'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                <div className="py-2 px-2.5 rounded-lg bg-[#0D142B] border border-indigo-500/20 text-center text-xs text-slate-400">
                  {selectedMediaType === 'imagem' ? 'Retrato Realista' : 'Olhar & Sorriso'}
                </div>
                <div className="py-2 px-2.5 rounded-lg bg-[#0D142B] border border-indigo-500/20 text-center text-xs text-slate-400">
                  {selectedMediaType === 'imagem' ? 'Selfie Casual' : 'Caminhada Suave'}
                </div>
                <div className="py-2 px-2.5 rounded-lg bg-[#0D142B] border border-indigo-500/20 text-center text-xs text-slate-400">
                  {selectedMediaType === 'imagem' ? 'Anime Premium' : 'Reação Afetuosa'}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            {selectedMediaType === 'video' && onOpenUpgrade && (
              <button
                onClick={() => {
                  onClose();
                  onOpenUpgrade();
                }}
                className="flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 font-semibold cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ver planos de Upgrade</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="ml-auto px-4 py-2 bg-white/10 hover:bg-white/15 text-slate-200 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Compatibilidade de export
export const GenerateImageModal = GenerateMediaModal;

