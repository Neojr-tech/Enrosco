import React, { useState } from 'react';
import { UserProfile } from '../types';
import { X, User, Heart, Sparkles, Check } from 'lucide-react';

interface UserProfileModalProps {
  userProfile: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: UserProfile) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  userProfile,
  isOpen,
  onClose,
  onSave,
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState(userProfile.name);
  const [nicknamePreference, setNicknamePreference] = useState(userProfile.nicknamePreference);
  const [pronouns, setPronouns] = useState(userProfile.pronouns);
  const [statusMessage, setStatusMessage] = useState(userProfile.statusMessage);

  const nicknameSuggestions = [
    'Meu bem',
    'Amor',
    'Princesa',
    'Gatinha',
    'Linda',
    'Minha vida',
    'Solzinho',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: name.trim() || 'Você',
      nicknamePreference: nicknamePreference.trim() || 'Meu bem',
      pronouns: pronouns.trim() || 'ela/dela',
      statusMessage: statusMessage.trim() || 'Vivendo um dia de cada vez ✨',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-['Plus_Jakarta_Sans',sans-serif] animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div
        id="user-profile-modal"
        className="relative w-full max-w-md bg-[#090D1A] rounded-2xl shadow-2xl border border-indigo-500/30 text-slate-200 overflow-hidden z-10 animate-in zoom-in-95 duration-200"
      >
        {/* Glow decorativo */}
        <div className="absolute -top-20 -left-20 w-56 h-56 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-56 h-56 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 p-4 bg-gradient-to-r from-rose-500 via-purple-600 to-indigo-600 text-white flex items-center justify-between shadow-md shadow-purple-950/40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-sm">Meu Perfil & Preferências</h2>
              <p className="text-[11px] text-rose-100">Configurações pessoais e de tratamento</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="relative z-10 p-5 space-y-4 text-xs">
          {/* Name */}
          <div>
            <label className="font-semibold text-slate-300 block mb-1">
              Seu Nome ou Como Quer Ser Chamada:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Clara, Laura, Bia..."
              className="w-full px-3 py-2 bg-[#0D142B] border border-indigo-500/25 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 text-xs"
              required
            />
          </div>

          {/* Nickname preference */}
          <div>
            <label className="font-semibold text-slate-300 block mb-1 flex items-center justify-between">
              <span>Apelido Carinhoso Preferido:</span>
              <span className="text-[10px] text-rose-300 font-normal">
                (Ele usará no chat)
              </span>
            </label>
            <input
              type="text"
              value={nicknamePreference}
              onChange={(e) => setNicknamePreference(e.target.value)}
              placeholder="Ex: Meu bem, Princesa, Gatinha..."
              className="w-full px-3 py-2 bg-[#0D142B] border border-indigo-500/25 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 text-xs mb-2"
              required
            />

            {/* Suggestions */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {nicknameSuggestions.map((nick) => (
                <button
                  key={nick}
                  type="button"
                  onClick={() => setNicknamePreference(nick)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                    nicknamePreference === nick
                      ? 'bg-rose-500/30 text-rose-200 border-rose-400/50'
                      : 'bg-[#0D142B] text-slate-300 border-indigo-500/20 hover:bg-rose-500/10 hover:border-rose-400/30'
                  }`}
                >
                  {nick}
                </button>
              ))}
            </div>
          </div>

          {/* Pronouns */}
          <div>
            <label className="font-semibold text-slate-300 block mb-1">
              Pronomes:
            </label>
            <input
              type="text"
              value={pronouns}
              onChange={(e) => setPronouns(e.target.value)}
              placeholder="Ex: ela/dela, ele/dele, elu/delu"
              className="w-full px-3 py-2 bg-[#0D142B] border border-indigo-500/25 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 text-xs"
            />
          </div>

          {/* Status Message */}
          <div>
            <label className="font-semibold text-slate-300 block mb-1">
              Seu Recado / Humor do Dia:
            </label>
            <input
              type="text"
              value={statusMessage}
              onChange={(e) => setStatusMessage(e.target.value)}
              placeholder="Ex: Preciso de carinho hoje... / Dia cheio!"
              className="w-full px-3 py-2 bg-[#0D142B] border border-indigo-500/25 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 text-xs"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-2 pt-2 border-t border-indigo-500/20">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 text-slate-400 hover:text-slate-200 hover:bg-white/5 rounded-xl transition-colors font-medium cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-gradient-to-r from-rose-500 via-purple-600 to-indigo-600 hover:opacity-90 text-white rounded-xl transition-opacity font-semibold flex items-center gap-1.5 shadow-md shadow-purple-950/40 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              Salvar Preferências
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
