export type RelationshipLevelNumber = 1 | 2 | 3 | 4 | 5;

export interface RelationshipMilestone {
  level: RelationshipLevelNumber;
  title: string;
  description: string;
  requiredPoints: number;
  perks: string[];
}

export interface BoyfriendPersona {
  id: string;
  name: string;
  archetype: string;
  age: number;
  occupation: string;
  location: string;
  bio: string;
  quote: string;
  avatar: string;
  bannerGradient: string;
  themeColor: string;
  traits: string[];
  physicalDescription?: string;
  galleryImages?: string[];
  characterHistory?: string;
  hobbies: string[];
  loveLanguage: string;
  favoriteThings: {
    music: string;
    food: string;
    place: string;
    dateIdea: string;
  };
  initialGreeting: string;
  systemPrompt: string;
  customNicknamesForUser: string[];
}

export interface RelationshipState {
  characterId: string;
  level: RelationshipLevelNumber;
  levelName: string;
  points: number;
  pointsToNextLevel: number;
  totalMessagesExchanged: number;
  streakDays: number;
  unlockedMilestones: number[];
  customNickname?: string;
  customSituation?: string;
  lastInteraction: string;
}

export interface ChatMessage {
  id: string;
  characterId: string;
  sender: 'user' | 'boyfriend';
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  affectionGained?: number;
}

export interface UserProfile {
  name: string;
  nicknamePreference: string;
  pronouns: string;
  statusMessage: string;
}

export interface ChatApiRequest {
  characterId: string;
  userMessage: string;
  conversationHistory: { role: 'user' | 'model'; text: string }[];
  relationshipState: RelationshipState;
  userProfile: UserProfile;
}

export interface ChatApiResponse {
  reply: string;
  affectionDelta: number;
  reactionEmoji?: string;
}
