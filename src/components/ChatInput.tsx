import React, { useState, useRef } from 'react';
import { Send, Mic, Smile } from 'lucide-react';

const INITIAL_CONVERSATION_OPTIONS = [
  'Como foi seu dia?',
  'Tô com saudade de você.',
  'Me elogie um pouco.',
];

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled = false,
}) => {
  const [inputText, setInputText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const emojis = ['❤️', '🥰', '🥺', '✨', '☕', '🌹', '😘', '🔥', '🎮', '🌙'];

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || disabled) return;

    onSendMessage(trimmed);
    setInputText('');
    setShowEmojiPicker(false);
  };

  const handleQuickPrompt = (prompt: string) => {
    if (disabled) return;
    onSendMessage(prompt);
  };

  const handleSendVoiceNote = () => {
    if (disabled) return;
    onSendMessage('🎙️ [Áudio: "Oi amor, tava com saudades de você... queria ouvir sua voz hoje!"]');
  };

  const insertEmoji = (emoji: string) => {
    setInputText((prev) => prev + emoji);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div
      id="chat-input-bar"
      className="px-2.5 pt-1.5 pb-2 sm:px-3 sm:pt-1.5 sm:pb-2 bg-[#0D1326]/95 backdrop-blur-md border-t border-white/10 shrink-0 z-10 space-y-1.5"
    >
      {/* Sugestões de conversa compactas (somente as 3 opções solicitadas, sem rótulos e com fonte/padding reduzidos) */}
      <div className="flex items-center gap-1 overflow-x-auto pb-0.5 scrollbar-none">
        {INITIAL_CONVERSATION_OPTIONS.map((option, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleQuickPrompt(option)}
            disabled={disabled}
            className="px-2.5 py-0.5 bg-white/5 hover:bg-rose-500/15 text-slate-300 hover:text-rose-200 border border-white/10 hover:border-rose-500/30 rounded-full text-[11px] font-medium whitespace-nowrap transition-all active:scale-95 cursor-pointer disabled:opacity-50"
          >
            {option}
          </button>
        ))}
      </div>

      {/* Emoji Picker Tray (collapsible) */}
      {showEmojiPicker && (
        <div className="flex items-center gap-1.5 p-1.5 bg-[#121933] border border-white/10 rounded-lg overflow-x-auto">
          <span className="text-[10px] text-slate-400 font-medium px-1">Emojis:</span>
          {emojis.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => insertEmoji(emoji)}
              className="text-sm hover:scale-125 transition-transform p-0.5 cursor-pointer"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      {/* Main Input Form com botões discretos e compactos */}
      <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
        {/* Emoji Button discreto */}
        <button
          type="button"
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          className={`p-1.5 w-8 h-8 rounded-lg flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
            showEmojiPicker
              ? 'bg-rose-500/20 border-rose-400/50 text-rose-300'
              : 'border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
          title="Inserir emoji"
        >
          <Smile className="w-4 h-4" />
        </button>

        {/* Audio Note Simulator Button discreto */}
        <button
          type="button"
          onClick={handleSendVoiceNote}
          disabled={disabled}
          className="p-1.5 w-8 h-8 rounded-lg flex items-center justify-center border border-white/10 text-slate-400 hover:text-rose-300 hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-50 shrink-0"
          title="Mandar áudio carinhoso"
        >
          <Mic className="w-4 h-4" />
        </button>

        {/* Text Input mantendo tamanho atual */}
        <div className="flex-1 relative">
          <input
            id="chat-message-input"
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Escreva sua mensagem com carinho..."
            disabled={disabled}
            className="w-full px-3 py-2 bg-[#121933] border border-white/10 rounded-lg text-slate-100 text-sm placeholder-slate-400 focus:outline-none focus:bg-[#161F3D] focus:border-rose-400/60 focus:ring-1 focus:ring-rose-500/20 transition-all disabled:opacity-60"
          />
        </div>

        {/* Send Button compacto com tamanho de ícone e padding reduzidos */}
        <button
          id="chat-send-btn"
          type="submit"
          disabled={!inputText.trim() || disabled}
          className="p-1.5 w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-rose-500 to-rose-600 text-white hover:from-rose-600 hover:to-rose-700 active:scale-95 transition-all shadow-sm shadow-rose-950/40 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 shrink-0 cursor-pointer"
          title="Enviar mensagem"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
