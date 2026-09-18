import React, { useEffect } from 'react';
import { Heart, Sparkles, X, Award } from 'lucide-react';

interface AffinityCelebrationProps {
  levelUpInfo: {
    characterName: string;
    newLevel: number;
    milestoneTitle: string;
  } | null;
  onClose: () => void;
}

export const AffinityCelebration: React.FC<AffinityCelebrationProps> = ({
  levelUpInfo,
  onClose,
}) => {
  useEffect(() => {
    if (levelUpInfo) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [levelUpInfo, onClose]);

  if (!levelUpInfo) return null;

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4 duration-300 px-4 w-full max-w-sm">
      <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white p-4 rounded-2xl shadow-xl shadow-rose-500/25 border border-white/20 flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
          <Heart className="w-6 h-6 fill-white text-white animate-bounce" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 text-[11px] uppercase tracking-wider font-bold text-rose-200 mb-0.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Novo Nível de Intimidade!</span>
          </div>
          <h4 className="font-bold text-sm leading-tight">
            Nível {levelUpInfo.newLevel}: {levelUpInfo.milestoneTitle}
          </h4>
          <p className="text-xs text-rose-100 mt-1">
            Seu vínculo com <strong>{levelUpInfo.characterName}</strong> ficou mais forte! Novos carinhos e conversas desbloqueados.
          </p>
        </div>

        <button
          onClick={onClose}
          className="text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
