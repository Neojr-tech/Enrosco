import React, { useEffect, useRef, useState } from 'react';
import { BoyfriendPersona, ChatMessage } from '../types';
import { CheckCheck, Heart, Play, Pause, Volume2, Sparkles } from 'lucide-react';

interface ChatAreaProps {
  boyfriend: BoyfriendPersona;
  messages: ChatMessage[];
  isTyping: boolean;
}

export const ChatArea: React.FC<ChatAreaProps> = ({
  boyfriend,
  messages,
  isTyping,
}) => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

  // Auto scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const toggleVoiceNote = (id: string) => {
    if (playingVoiceId === id) {
      setPlayingVoiceId(null);
    } else {
      setPlayingVoiceId(id);
      // Automatically stop after 4 seconds
      setTimeout(() => {
        setPlayingVoiceId((prev) => (prev === id ? null : prev));
      }, 4000);
    }
  };

  return (
    <div className="relative flex-1 min-h-0 overflow-hidden flex flex-col bg-[#070B16]">
      {/* FOTO DO AVATAR COMO FUNDO DA CONVERSA - Enquadramento amplo incluindo rosto, pescoço e tronco */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden flex items-start justify-center">
        {/* Imagem de preenchimento ambiente suave para cobertura harmônica */}
        <img
          src={boyfriend.avatar}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover filter blur-xl brightness-[0.25] scale-105"
        />
        {/* Imagem proporcional ajustada para mostrar o personagem de forma completa (rosto, pescoço e tronco) */}
        <img
          src={boyfriend.avatar}
          alt={boyfriend.name}
          referrerPolicy="no-referrer"
          className="relative w-full max-h-[92%] sm:max-h-[88%] object-contain object-top filter brightness-[0.70] contrast-[1.05] transition-all duration-500"
        />
        {/* Efeito fumê/sutil elegante para garantir contraste perfeito e leitura confortável das mensagens */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B18]/70 via-[#0A0F20]/50 to-[#070B18]/85" />
      </div>

      {/* ÁREA DE CONVERSA COM ROLAGEM NORMAL E MENSAGENS FLUTUANDO */}
      <div
        id="chat-messages-container"
        className="relative z-10 flex-1 overflow-y-auto p-3 sm:p-3.5 space-y-2.5 overscroll-contain"
      >
        {/* Date divider */}
        <div className="flex justify-center my-1.5">
          <span className="px-3 py-1 bg-[#050814]/75 backdrop-blur-md text-slate-300 rounded-full text-[11px] font-medium tracking-wide border border-white/10 shadow-xs">
            Hoje • Conversa Segura
          </span>
        </div>

        {/* Intimacy note */}
        <div className="max-w-md mx-auto p-2 rounded-xl bg-[#050814]/75 backdrop-blur-md border border-pink-500/25 text-center text-xs text-pink-200/90 flex items-center justify-center gap-1.5 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-pink-400 shrink-0" />
          <span>
            Você está conversando com <strong className="text-white">{boyfriend.name}</strong> ({boyfriend.archetype}).
          </span>
        </div>

        {/* Messages */}
        {messages.map((message, index) => {
          const isUser = message.sender === 'user';
          const isVoice = message.text.startsWith('🎙️ [Áudio:');

          return (
            <div
              key={message.id || index}
              className={`flex items-end gap-1.5 sm:gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {/* Boyfriend Avatar (for boyfriend messages only) - compacto e discreto */}
              {!isUser && (
                <img
                  src={boyfriend.avatar}
                  alt={boyfriend.name}
                  referrerPolicy="no-referrer"
                  className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover shrink-0 ring-1 ring-white/15 shadow-xs mb-0.5"
                />
              )}

              {/* Message Bubble Container Translúcido com padding proporcional compacto */}
              <div
                className={`max-w-[85%] sm:max-w-[78%] rounded-xl sm:rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-lg backdrop-blur-md transition-all relative ${
                  isUser
                    ? 'bg-gradient-to-br from-rose-600/80 via-pink-600/75 to-purple-600/75 text-white border border-pink-400/35 rounded-br-xs shadow-pink-950/40'
                    : 'bg-[#10182C]/75 text-slate-100 border border-indigo-500/25 rounded-bl-xs shadow-black/35'
                }`}
              >
                {/* Optional Voice Message Simulation */}
                {isVoice ? (
                  <div className="flex items-center gap-2.5 py-0.5 pr-1">
                    <button
                      onClick={() => toggleVoiceNote(message.id)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform active:scale-95 cursor-pointer ${
                        isUser
                          ? 'bg-white text-rose-600'
                          : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm'
                      }`}
                    >
                      {playingVoiceId === message.id ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5 translate-x-0.5" />
                      )}
                    </button>

                    <div className="flex-1 min-w-[120px]">
                      <div className="flex items-center justify-between text-[10px] mb-1 opacity-90">
                        <span className="flex items-center gap-1 font-medium">
                          <Volume2 className="w-3 h-3" />
                          {playingVoiceId === message.id ? 'Ouvindo...' : 'Mensagem de voz'}
                        </span>
                        <span>0:07</span>
                      </div>

                      {/* Animated waveform bars */}
                      <div className="flex items-center gap-0.5 h-3.5">
                        {[40, 70, 90, 50, 80, 100, 60, 85, 45, 95, 65, 30].map(
                          (h, i) => (
                            <div
                              key={i}
                              className={`flex-1 rounded-full transition-all duration-300 ${
                                isUser ? 'bg-white/80' : 'bg-pink-400/90'
                              } ${playingVoiceId === message.id ? 'animate-pulse' : ''}`}
                              style={{ height: `${h}%` }}
                            />
                          )
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Texto da mensagem ajustado: tipografia mais leve, elegante e compacta (~13px, peso leve 350-360, entrelinha 1.45) */
                  <p className="text-[13px] font-[360] leading-[1.46] whitespace-pre-wrap select-text">
                    {message.text}
                  </p>
                )}

                {/* Timestamp & metadata */}
                <div
                  className={`flex items-center justify-end gap-1.5 mt-1 text-[10px] ${
                    isUser ? 'text-pink-200/85' : 'text-slate-400'
                  }`}
                >
                  {/* Affection badge if gained in this turn */}
                  {message.affectionGained && (
                    <span className="flex items-center gap-0.5 font-bold text-pink-300 bg-pink-950/60 px-1.5 py-0.5 rounded-full border border-pink-500/30">
                      <Heart className="w-2.5 h-2.5 fill-pink-400 text-pink-400" />
                      +{message.affectionGained}
                    </span>
                  )}

                  <span>{message.timestamp}</span>

                  {isUser && (
                    <CheckCheck
                      className={`w-3.5 h-3.5 ${
                        message.status === 'read' ? 'text-sky-300' : 'text-pink-300/80'
                      }`}
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-end gap-1.5 sm:gap-2 justify-start">
            <img
              src={boyfriend.avatar}
              alt={boyfriend.name}
              referrerPolicy="no-referrer"
              className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover shrink-0 ring-1 ring-white/15 shadow-xs mb-0.5"
            />
            <div className="bg-[#10182C]/80 backdrop-blur-md border border-indigo-500/25 text-slate-200 rounded-xl rounded-bl-xs px-3 py-1.5 shadow-lg flex items-center gap-2">
              <span className="text-[12px] text-slate-300 font-medium mr-1">
                {boyfriend.name.split(' ')[0]} está digitando
              </span>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce"></span>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
};
