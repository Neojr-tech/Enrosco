import { BoyfriendPersona, ChatMessage, RelationshipState, UserProfile } from '../types';
import { BOYFRIENDS, INITIAL_USER_PROFILE, RELATIONSHIP_MILESTONES } from '../data/characters';

const STORAGE_KEYS = {
  USER_PROFILE: 'nv_user_profile',
  RELATIONSHIPS: 'nv_relationships',
  CHATS: 'nv_chats',
  ACTIVE_CHARACTER: 'nv_active_character_id',
};

export function loadUserProfile(): UserProfile {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Erro ao carregar perfil do usuário:', e);
  }
  return INITIAL_USER_PROFILE;
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.warn('Erro ao salvar perfil do usuário:', e);
  }
}

export function loadRelationshipStates(): Record<string, RelationshipState> {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.RELATIONSHIPS);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Erro ao carregar relacionamentos:', e);
  }

  // Initialize initial state for all boyfriends
  const initial: Record<string, RelationshipState> = {};
  for (const bf of BOYFRIENDS) {
    initial[bf.id] = {
      characterId: bf.id,
      level: 1,
      levelName: RELATIONSHIP_MILESTONES[0].title,
      points: 15,
      pointsToNextLevel: RELATIONSHIP_MILESTONES[1].requiredPoints,
      totalMessagesExchanged: 1,
      streakDays: 1,
      unlockedMilestones: [1],
      lastInteraction: new Date().toISOString(),
    };
  }
  return initial;
}

export function saveRelationshipStates(states: Record<string, RelationshipState>): void {
  try {
    localStorage.setItem(STORAGE_KEYS.RELATIONSHIPS, JSON.stringify(states));
  } catch (e) {
    console.warn('Erro ao salvar relacionamentos:', e);
  }
}

export function loadChatHistory(): Record<string, ChatMessage[]> {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.CHATS);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Erro ao carregar histórico de chat:', e);
  }

  // Initial greeting message for each boyfriend
  const initialChats: Record<string, ChatMessage[]> = {};
  for (const bf of BOYFRIENDS) {
    initialChats[bf.id] = [
      {
        id: `init-${bf.id}`,
        characterId: bf.id,
        sender: 'boyfriend',
        text: bf.initialGreeting,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read',
      },
    ];
  }
  return initialChats;
}

export function saveChatHistory(chats: Record<string, ChatMessage[]>): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
  } catch (e) {
    console.warn('Erro ao salvar histórico de chat:', e);
  }
}

export function loadActiveCharacterId(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.ACTIVE_CHARACTER);
    if (saved && BOYFRIENDS.some(b => b.id === saved)) {
      return saved;
    }
  } catch (e) {
    console.warn('Erro ao carregar personagem ativo:', e);
  }
  return BOYFRIENDS[0].id; // Lucas Silva by default
}

export function saveActiveCharacterId(id: string): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_CHARACTER, id);
  } catch (e) {
    console.warn('Erro ao salvar personagem ativo:', e);
  }
}

// Calculate level and points progression
export function addAffectionPoints(
  currentState: RelationshipState,
  delta: number
): { updatedState: RelationshipState; leveledUp: boolean; newMilestoneTitle?: string } {
  const newPoints = currentState.points + delta;
  let newLevel = currentState.level;
  let leveledUp = false;
  let newMilestoneTitle: string | undefined = undefined;

  for (let i = RELATIONSHIP_MILESTONES.length - 1; i >= 0; i--) {
    const m = RELATIONSHIP_MILESTONES[i];
    if (newPoints >= m.requiredPoints) {
      if (m.level > currentState.level) {
        leveledUp = true;
        newMilestoneTitle = m.title;
      }
      newLevel = m.level;
      break;
    }
  }

  const currentMilestone = RELATIONSHIP_MILESTONES.find(m => m.level === newLevel)!;
  const nextMilestone = RELATIONSHIP_MILESTONES.find(m => m.level === (newLevel + 1));
  const pointsToNext = nextMilestone ? nextMilestone.requiredPoints : currentMilestone.requiredPoints;

  const unlockedMilestones = [...currentState.unlockedMilestones];
  if (!unlockedMilestones.includes(newLevel)) {
    unlockedMilestones.push(newLevel);
  }

  const updatedState: RelationshipState = {
    ...currentState,
    points: newPoints,
    level: newLevel,
    levelName: currentMilestone.title,
    pointsToNextLevel: pointsToNext,
    totalMessagesExchanged: currentState.totalMessagesExchanged + 1,
    unlockedMilestones,
    lastInteraction: new Date().toISOString(),
  };

  return { updatedState, leveledUp, newMilestoneTitle };
}
