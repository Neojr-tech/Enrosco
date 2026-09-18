/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { BoyfriendPersona, ChatMessage, RelationshipState, UserProfile } from './types';
import { BOYFRIENDS } from './data/characters';
import {
  loadActiveCharacterId,
  saveActiveCharacterId,
  loadRelationshipStates,
  saveRelationshipStates,
  loadChatHistory,
  saveChatHistory,
  loadUserProfile,
  saveUserProfile,
  addAffectionPoints,
} from './utils/storage';
import { CharacterGallery } from './components/CharacterGallery';
import { CharacterProfileView } from './components/CharacterProfileView';
import { ChatHeader } from './components/ChatHeader';
import { ChatArea } from './components/ChatArea';
import { ChatInput } from './components/ChatInput';
import { ChatProfileSidePanel } from './components/ChatProfileSidePanel';
import { ProfileDrawer } from './components/ProfileDrawer';
import { UserProfileModal } from './components/UserProfileModal';
import { AffinityCelebration } from './components/AffinityCelebration';
import { UpgradeModal } from './components/UpgradeModal';

type AppScreen = 'gallery' | 'profile' | 'chat';

export default function App() {
  // Navigation Flow State: Default is strictly 'gallery' (Home)
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('gallery');

  // Active & Selected Character State
  const [activeCharacterId, setActiveCharacterId] = useState<string>(() => loadActiveCharacterId());
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>(() => loadActiveCharacterId());

  // Application Data States
  const [relationshipStates, setRelationshipStates] = useState<Record<string, RelationshipState>>(() =>
    loadRelationshipStates()
  );
  const [chatHistories, setChatHistories] = useState<Record<string, ChatMessage[]>>(() =>
    loadChatHistory()
  );
  const [userProfile, setUserProfile] = useState<UserProfile>(() => loadUserProfile());

  // UI Modals & Popups State
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isProfileDrawerOpen, setIsProfileDrawerOpen] = useState<boolean>(false);
  const [isUserProfileModalOpen, setIsUserProfileModalOpen] = useState<boolean>(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState<boolean>(false);
  const [isDesktopSidebarCollapsed, setIsDesktopSidebarCollapsed] = useState<boolean>(false);
  const [levelUpCelebration, setLevelUpCelebration] = useState<{
    characterName: string;
    newLevel: number;
    milestoneTitle: string;
  } | null>(null);

  // Active Boyfriend (in chat)
  const activeBoyfriend: BoyfriendPersona =
    BOYFRIENDS.find((b) => b.id === activeCharacterId) || BOYFRIENDS[0];

  // Selected Boyfriend (in profile view)
  const selectedBoyfriend: BoyfriendPersona =
    BOYFRIENDS.find((b) => b.id === selectedCharacterId) || activeBoyfriend;

  const currentRelationship: RelationshipState =
    relationshipStates[activeCharacterId] || {
      characterId: activeCharacterId,
      level: 1,
      levelName: 'Conhecendo & Paquera Inicial',
      points: 15,
      pointsToNextLevel: 50,
      totalMessagesExchanged: 1,
      streakDays: 1,
      unlockedMilestones: [1],
      lastInteraction: new Date().toISOString(),
    };

  const selectedRelationship: RelationshipState =
    relationshipStates[selectedCharacterId] || {
      characterId: selectedCharacterId,
      level: 1,
      levelName: 'Conhecendo & Paquera Inicial',
      points: 0,
      pointsToNextLevel: 50,
      totalMessagesExchanged: 0,
      streakDays: 1,
      unlockedMilestones: [1],
      lastInteraction: new Date().toISOString(),
    };

  const currentMessages: ChatMessage[] = chatHistories[activeCharacterId] || [];

  // LocalStorage Sync
  useEffect(() => {
    saveActiveCharacterId(activeCharacterId);
  }, [activeCharacterId]);

  useEffect(() => {
    saveRelationshipStates(relationshipStates);
  }, [relationshipStates]);

  useEffect(() => {
    saveChatHistory(chatHistories);
  }, [chatHistories]);

  useEffect(() => {
    saveUserProfile(userProfile);
  }, [userProfile]);

  // NAVIGATION FLOW HANDLERS

  // Step 1 -> 2: Home Gallery -> Click Character Card -> Open Character Profile over Gallery
  const handleSelectCharacterForProfile = useCallback((id: string) => {
    setSelectedCharacterId(id);
    setCurrentScreen('profile');
  }, []);

  // Step 2 -> 3: Character Profile -> Click "Chat" -> Open Chat
  const handleStartRelationship = useCallback(
    (id: string, initialContext?: string) => {
      setActiveCharacterId(id);
      setSelectedCharacterId(id);

      // Disponibilizar a história/situação personalizada para o estado do relacionamento
      if (initialContext) {
        setRelationshipStates((prev) => {
          const current = prev[id];
          if (!current) return prev;
          return {
            ...prev,
            [id]: {
              ...current,
              customSituation: initialContext,
            },
          };
        });
      }

      // Ensure initial greeting message exists or uses the chosen situation context
      setChatHistories((prev) => {
        const targetBf = BOYFRIENDS.find((b) => b.id === id) || BOYFRIENDS[0];
        const existing = prev[id] || [];

        // Se a conversa estiver vazia ou tiver apenas a saudação padrão inicial e um contexto foi definido
        if (
          existing.length === 0 ||
          (existing.length === 1 && existing[0].sender === 'boyfriend' && initialContext)
        ) {
          const initialGreetingMsg: ChatMessage = {
            id: `init-${id}`,
            characterId: id,
            sender: 'boyfriend',
            text: initialContext || targetBf.initialGreeting,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: 'read',
          };
          return { ...prev, [id]: [initialGreetingMsg] };
        }
        return prev;
      });

      setCurrentScreen('chat');
    },
    []
  );

  // Return to Home Gallery from either Profile or Chat
  const handleBackToGallery = useCallback(() => {
    setCurrentScreen('gallery');
  }, []);

  // Quick Switch Character directly inside Chat
  const handleSwitchCharacterInChat = useCallback((id: string) => {
    setActiveCharacterId(id);
    setSelectedCharacterId(id);
  }, []);

  // Reset Chat for current boyfriend
  const handleResetChat = useCallback(() => {
    const freshInitialMsg: ChatMessage = {
      id: `reset-${Date.now()}`,
      characterId: activeBoyfriend.id,
      sender: 'boyfriend',
      text: activeBoyfriend.initialGreeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'read',
    };

    setChatHistories((prev) => ({
      ...prev,
      [activeBoyfriend.id]: [freshInitialMsg],
    }));
  }, [activeBoyfriend]);

  // Reset Relationship for a character
  const handleResetRelationship = useCallback((characterId: string) => {
    setRelationshipStates((prev) => ({
      ...prev,
      [characterId]: {
        characterId,
        level: 1,
        levelName: 'Conhecendo & Paquera Inicial',
        points: 0,
        pointsToNextLevel: 50,
        totalMessagesExchanged: 0,
        streakDays: 1,
        unlockedMilestones: [1],
        lastInteraction: new Date().toISOString(),
      },
    }));
    handleResetChat();
    setIsProfileDrawerOpen(false);
  }, [handleResetChat]);

  // Send Message Handler
  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsgId = `user-${Date.now()}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newUserMessage: ChatMessage = {
      id: userMsgId,
      characterId: activeBoyfriend.id,
      sender: 'user',
      text: text,
      timestamp: timestamp,
      status: 'sent',
    };

    // Update chat history with user message
    const updatedHistory = [...currentMessages, newUserMessage];
    setChatHistories((prev) => ({
      ...prev,
      [activeBoyfriend.id]: updatedHistory,
    }));

    setIsTyping(true);

    try {
      // Prepare history for API
      const conversationHistory = currentMessages.slice(-6).map((msg) => ({
        role: (msg.sender === 'user' ? 'user' : 'model') as 'user' | 'model',
        text: msg.text,
      }));

      // Call server endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          characterId: activeBoyfriend.id,
          userMessage: text,
          conversationHistory,
          relationshipState: currentRelationship,
          userProfile,
        }),
      });

      const data = await response.json();

      const replyText =
        data.reply ||
        `Fiquei tão feliz de ler isso, ${userProfile.nicknamePreference || 'meu bem'}... Adoro conversar com você. ❤️`;
      const affectionDelta = typeof data.affectionDelta === 'number' ? data.affectionDelta : 2;

      // Simulate natural typing delay (800ms)
      await new Promise((resolve) => setTimeout(resolve, 900));

      const responseTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const boyfriendMessage: ChatMessage = {
        id: `bf-${Date.now()}`,
        characterId: activeBoyfriend.id,
        sender: 'boyfriend',
        text: replyText,
        timestamp: responseTime,
        status: 'read',
        affectionGained: affectionDelta,
      };

      // Mark user message as read
      const finalizedHistory = [
        ...updatedHistory.map((m) => (m.id === userMsgId ? { ...m, status: 'read' as const } : m)),
        boyfriendMessage,
      ];

      setChatHistories((prev) => ({
        ...prev,
        [activeBoyfriend.id]: finalizedHistory,
      }));

      // Update affection and relationship progression
      const { updatedState, leveledUp, newMilestoneTitle } = addAffectionPoints(
        currentRelationship,
        affectionDelta
      );

      setRelationshipStates((prev) => ({
        ...prev,
        [activeBoyfriend.id]: updatedState,
      }));

      if (leveledUp && newMilestoneTitle) {
        setLevelUpCelebration({
          characterName: activeBoyfriend.name,
          newLevel: updatedState.level,
          milestoneTitle: newMilestoneTitle,
        });
      }
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      const responseTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const fallbackMsg: ChatMessage = {
        id: `bf-err-${Date.now()}`,
        characterId: activeBoyfriend.id,
        sender: 'boyfriend',
        text: `Você sempre ilumina meu dia, ${userProfile.nicknamePreference || 'meu bem'}. Conta mais comigo, tô sempre aqui para você! ❤️`,
        timestamp: responseTime,
        status: 'read',
        affectionGained: 2,
      };

      setChatHistories((prev) => ({
        ...prev,
        [activeBoyfriend.id]: [...updatedHistory, fallbackMsg],
      }));
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen w-screen overflow-x-hidden bg-[#070A17] font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Level-Up Celebration Toast */}
      <AffinityCelebration
        levelUpInfo={levelUpCelebration}
        onClose={() => setLevelUpCelebration(null)}
      />

      {/* SCREEN 1: HOME (Galeria de Personagens / Avatares) - Permanece ativa e visível como base/fundo no desktop/tablet */}
      <CharacterGallery
        onSelectCharacter={handleSelectCharacterForProfile}
        relationshipStates={relationshipStates}
        chatHistories={chatHistories}
        userProfile={userProfile}
        onOpenUserProfile={() => setIsUserProfileModalOpen(true)}
        onOpenUpgrade={() => setIsUpgradeModalOpen(true)}
        isDesktopSidebarCollapsed={isDesktopSidebarCollapsed}
        onToggleDesktopSidebar={() => setIsDesktopSidebarCollapsed((prev) => !prev)}
        onStartRelationship={handleStartRelationship}
      />

      {/* SCREEN 2: PERFIL DO PERSONAGEM - Painel vertical alto aberto sobre a Galeria com overlay discreto */}
      {currentScreen === 'profile' && selectedBoyfriend && (
        <CharacterProfileView
          boyfriend={selectedBoyfriend}
          relationship={selectedRelationship}
          allCharacters={BOYFRIENDS}
          onSelectCharacter={(id) => setSelectedCharacterId(id)}
          onBackToGallery={handleBackToGallery}
          onStartRelationship={handleStartRelationship}
          onResetRelationship={handleResetRelationship}
        />
      )}

      {/* SCREEN 3: CHAT FUNCIONAL COM O PERSONAGEM SELECIONADO - Estrutura dividida no Desktop/Tablet */}
      {currentScreen === 'chat' && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-end p-0 overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]"
          role="region"
          aria-label={`Conversa com ${activeBoyfriend.name}`}
        >
          {/* Overlay escuro de fundo no desktop/tablet para destacar a tela sobre a Galeria */}
          <div
            className="fixed inset-0 bg-[#050814]/85 backdrop-blur-xs transition-opacity hidden md:block cursor-pointer"
            onClick={handleBackToGallery}
            aria-hidden="true"
          />

          {/* Estrutura: [ MENU ][ pequeno espaço ][ CHAT ][ espaço visível ][ PAINEL DIREITO ] */}
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative z-10 w-full h-full flex flex-row items-center justify-between transition-all duration-300 pointer-events-none ${
              isDesktopSidebarCollapsed ? 'md:pl-16' : 'md:pl-46'
            }`}
          >
            {/* ÁREA CENTRAL: Distribuição equilibrada e visualmente centralizada do Chat na tela */}
            <div className="flex-1 h-full flex items-center justify-center p-0 md:p-3 lg:p-4 pointer-events-none">
              <main
                className="pointer-events-auto relative w-full md:w-[460px] lg:w-[490px] xl:w-[520px] h-full md:h-[94vh] md:max-h-[94vh] flex flex-col overflow-hidden bg-[#090D1A] md:rounded-2xl md:shadow-2xl md:shadow-black/80 md:border md:border-indigo-500/25 animate-in fade-in zoom-in-95 duration-200 shrink-0"
              >
                {/* Cabeçalho do Chat: Avatar + Nome à esquerda, Upgrade + Nível à direita */}
                <ChatHeader
                  boyfriend={activeBoyfriend}
                  relationship={currentRelationship}
                  isTyping={isTyping}
                  onOpenProfile={() => {
                    setSelectedCharacterId(activeBoyfriend.id);
                    setCurrentScreen('profile');
                  }}
                  onSelectCharacter={handleSwitchCharacterInChat}
                  onOpenUpgrade={() => setIsUpgradeModalOpen(true)}
                />

                {/* Conversation Thread */}
                <ChatArea
                  boyfriend={activeBoyfriend}
                  messages={currentMessages}
                  isTyping={isTyping}
                />

                {/* Message Input with emojis and quick prompts */}
                <ChatInput
                  onSendMessage={handleSendMessage}
                  disabled={isTyping}
                />
              </main>
            </div>

            {/* ÁREA DIREITA: PAINEL DO PERSONAGEM (colado à borda direita, largura levemente reduzida e rolagem própria) */}
            <ChatProfileSidePanel
              boyfriend={activeBoyfriend}
              onBackToGallery={handleBackToGallery}
              onResetChat={handleResetChat}
              onOpenUpgrade={() => setIsUpgradeModalOpen(true)}
            />
          </div>
        </div>
      )}

      {/* Slide-over Profile Drawer (available when clicking info in chat) */}
      <ProfileDrawer
        boyfriend={activeBoyfriend}
        relationship={currentRelationship}
        isOpen={isProfileDrawerOpen}
        onClose={() => setIsProfileDrawerOpen(false)}
        onResetBoyfriendRelationship={handleResetRelationship}
      />

      {/* User Preferences Modal */}
      <UserProfileModal
        userProfile={userProfile}
        isOpen={isUserProfileModalOpen}
        onClose={() => setIsUserProfileModalOpen(false)}
        onSave={(updated) => setUserProfile(updated)}
      />

      {/* NOVO: Modal de Upgrade (Planos & Benefícios) */}
      <UpgradeModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
      />
    </div>
  );
}
