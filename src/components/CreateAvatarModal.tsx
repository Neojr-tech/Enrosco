import React, { useState } from 'react';
import { X, UserPlus, Sparkles, Wand2, Image as ImageIcon } from 'lucide-react';

interface CreateAvatarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateAvatarModal: React.FC<CreateAvatarModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      id="create-avatar-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md font-['Plus_Jakarta_Sans',sans-serif] animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="create-avatar-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[85vh] flex flex-col bg-[#090D1A] rounded-2xl border border-indigo-500/30 shadow-2xl shadow-purple-950/40 text-slate-200 overflow-hidden"
      >
        {/* Glow sutil */}
        <div className="absolute -top-20 -left-20 w-56 h-56 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-56 h-56 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="relative z-10 px-5 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-[#0D142B]/80 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-500 via-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-purple-950/40">
              <UserPlus className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-sm text-slate-100">Criar Avatar</h2>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 font-bold uppercase">
                  Em Breve
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Novo companheiro virtual personalizado</p>
            </div>
          </div>

          <button
            id="close-create-avatar-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content / Placeholder visual limpo e estruturado */}
        <div className="relative z-10 p-5 space-y-4 overflow-y-auto flex-1">
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-rose-500/10 via-purple-500/10 to-indigo-500/10 border border-indigo-500/20 text-xs text-slate-300 leading-relaxed">
            <p className="font-medium text-slate-200 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              Estúdio de Criação de Personagens
            </p>
            Em breve você poderá criar avatares sob medida com personalidade própria, estilo visual,
            história de fundo e voz personalizada.
          </div>

          {/* Preview dos campos que existirão */}
          <div className="space-y-3 opacity-75 pointer-events-none">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Nome do Personagem
              </label>
              <input
                type="text"
                disabled
                placeholder="Ex: Theo, Rafael, Noah..."
                className="w-full px-3 py-2 bg-[#0D142B] border border-indigo-500/20 rounded-xl text-xs text-slate-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Estilo Visual
                </label>
                <div className="px-3 py-2 bg-[#0D142B] border border-indigo-500/20 rounded-xl text-xs text-slate-400 flex items-center justify-between">
                  <span>Realista</span>
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Arquétipo
                </label>
                <div className="px-3 py-2 bg-[#0D142B] border border-indigo-500/20 rounded-xl text-xs text-slate-400 flex items-center justify-between">
                  <span>Romântico & Carinhoso</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Personalidade & História
              </label>
              <textarea
                disabled
                rows={3}
                placeholder="Descreva a personalidade, profissão e como ele trata você..."
                className="w-full px-3 py-2 bg-[#0D142B] border border-indigo-500/20 rounded-xl text-xs text-slate-400 resize-none"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white/10 hover:bg-white/15 text-slate-200 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
