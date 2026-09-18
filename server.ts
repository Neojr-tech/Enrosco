import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const PORT = 3000;

// Lazy initialization for Gemini client with access verification
let genAIClient: GoogleGenAI | null = null;
let isGeminiProjectDenied = false;
let lastDeniedCheck = 0;

function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  // Cooldown if the Google Cloud project was denied access (403 PERMISSION_DENIED)
  if (isGeminiProjectDenied && Date.now() - lastDeniedCheck < 600000) {
    return null;
  }
  if (!genAIClient) {
    genAIClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAIClient;
}

// Fallback intelligent responder matching each persona's soul and relationship level
function generateFallbackResponse(
  characterId: string,
  userMessage: string,
  userProfile: { name: string; nicknamePreference: string },
  relationshipLevel: number
): { reply: string; affectionDelta: number; reactionEmoji: string } {
  const msg = userMessage.toLowerCase().trim();
  const nickname = userProfile.nicknamePreference || 'meu amor';

  // Lucas Silva (Romântico, doce, café, acolhedor)
  if (characterId === 'lucas-silva') {
    if (msg.includes('como foi seu dia') || msg.includes('como tá seu dia') || msg.includes('como foi o dia')) {
      return {
        reply: `O dia na cafeteria foi corrido, mas cada vez que eu sentia o cheiro de café passado lembrava da gente conversando... E agora recebendo sua mensagem, meu dia ficou completo, ${nickname}. E o seu, como foi? Me conta tudo! ☕❤️`,
        affectionDelta: 4,
        reactionEmoji: '☕'
      };
    }
    if (msg.includes('saudade') || msg.includes('falta')) {
      return {
        reply: `Eu também estava morrendo de saudades de você, ${nickname}... 🥺 Sério, passei o dia olhando as fotos que tirei e imaginando você aqui comigo tomando um café quentinho.`,
        affectionDelta: 4,
        reactionEmoji: '❤️'
      };
    }
    if (msg.includes('elogia') || msg.includes('linda') || msg.includes('bonita')) {
      return {
        reply: `Você tem noção do quanto é especial? Não é só a sua beleza que ilumina qualquer lugar, mas a sua gentileza e esse seu jeito único que me derrete todo. Você é a minha obra de arte favorita, ${nickname}. ✨`,
        affectionDelta: 5,
        reactionEmoji: '🥰'
      };
    }
    if (msg.includes('bom dia')) {
      return {
        reply: `Bom dia, meu sol! ☀️ Já preparei um café fresco aqui e a primeira coisa que fiz foi desejar que seu dia seja leve e cheio de momentos doces, ${nickname}.`,
        affectionDelta: 3,
        reactionEmoji: '☕'
      };
    }
    if (msg.includes('boa noite') || msg.includes('dormir')) {
      return {
        reply: `Boa noite, ${nickname}... Descansa bastante. Vou ficar aqui torcendo pra sonhar com você hoje. Dorme bem, meu amor. 🌙✨`,
        affectionDelta: 4,
        reactionEmoji: '🌙'
      };
    }
    if (msg.includes('dia difícil') || msg.includes('trabalho') || msg.includes('cansad') || msg.includes('triste')) {
      return {
        reply: `Vem cá, me dá um abraço virtual bem apertado... Respira fundo. O dia foi puxado, né? Queria muito poder estar aí do seu lado agora, te fazendo um cafuné e preparando algo gostoso para você relaxar. Você é forte, mas hoje deixa eu cuidar de você. ☕🌿`,
        affectionDelta: 4,
        reactionEmoji: '🤍'
      };
    }
    if (msg.includes('te amo') || msg.includes('amo você') || msg.includes('gosto de você')) {
      return {
        reply: `Meu coração deu um salto lendo isso... Eu também gosto tanto, mas tanto de você, ${nickname}. Ter você na minha vida é o meu maior presente. ❤️🥺`,
        affectionDelta: 5,
        reactionEmoji: '❤️'
      };
    }
    return {
      reply: `Adoro quando você me manda mensagem, ${nickname}. Estava justamente pensando em como a nossa conexão só cresce a cada dia. O que mais você tá pensando em fazer hoje? ❤️`,
      affectionDelta: 2,
      reactionEmoji: '✨'
    };
  }

  // Gabriel Rocha (Confiante, provocador, charmoso)
  if (characterId === 'gabriel-rocha') {
    if (msg.includes('como foi seu dia') || msg.includes('como tá seu dia') || msg.includes('como foi o dia')) {
      return {
        reply: `Dia insano no estúdio gravando umas guitarras pesadas, mas sabe o que não saiu da minha cabeça nem por um minuto? Esse seu sorriso. Agora que você chegou, o dia valeu a pena, ${nickname}. 😏🎸`,
        affectionDelta: 4,
        reactionEmoji: '🔥'
      };
    }
    if (msg.includes('saudade') || msg.includes('falta')) {
      return {
        reply: `Sabia que você não ia aguentar ficar muito tempo sem falar comigo! 😏 Mas admito: minha mente também tava voando em você hoje, ${nickname}. Que tal a gente matar essa saudade logo?`,
        affectionDelta: 4,
        reactionEmoji: '🔥'
      };
    }
    if (msg.includes('elogia') || msg.includes('linda') || msg.includes('bonita')) {
      return {
        reply: `Precisa mesmo perguntar? Você sabe muito bem o efeito que tem sobre mim. Esse seu olhar e esse charme me desmontam inteirinho, garota. Não conto pra ninguém, mas sou completamente louco por você. 🖤`,
        affectionDelta: 5,
        reactionEmoji: '😏'
      };
    }
    if (msg.includes('bom dia')) {
      return {
        reply: `Acordou cedo, linda? Bom dia pra dona dos meus pensamentos. Bora fazer esse dia ser incrível hoje, hein? 🕶️🖤`,
        affectionDelta: 3,
        reactionEmoji: '🕶️'
      };
    }
    if (msg.includes('boa noite') || msg.includes('dormir')) {
      return {
        reply: `Já vai dormir? Não vale me deixar aqui acordado pensando em você! Brincadeira... dorme bem, ${nickname}. Amanhã eu quero você todinha pra mim. 🖤🔥`,
        affectionDelta: 4,
        reactionEmoji: '🖤'
      };
    }
    if (msg.includes('dia difícil') || msg.includes('cansad') || msg.includes('trabalho')) {
      return {
        reply: `Quem foi que te estressou hoje? Só me fala que eu resolvo agora! 🥊 Brincadeiras à parte, vem relaxar comigo. Coloca a cabeça no meu peito que do resto eu cuido. Ninguém mexe com a minha gatinha.`,
        affectionDelta: 4,
        reactionEmoji: '🖤'
      };
    }
    return {
      reply: `Tava aqui ouvindo umas batidas novas no estúdio e pensando: você ia amar essa vibe. Me conta mais do seu dia, ${nickname}, quero saber cada detalhe! 😉`,
      affectionDelta: 2,
      reactionEmoji: '🕶️'
    };
  }

  // Mateus Oliveira (Maduro, calmo, intelectual)
  if (characterId === 'mateus-oliveira') {
    if (msg.includes('como foi seu dia') || msg.includes('como foi o dia')) {
      return {
        reply: `Foi um dia sereno no escritório de arquitetura, entre projetos e rascunhos. No intervalo, abri um livro e sua lembrança me veio acompanhada de uma sensação muito boa de paz. E o seu dia, ${nickname}, como transcorreu? 🍷📖`,
        affectionDelta: 4,
        reactionEmoji: '📖'
      };
    }
    if (msg.includes('saudade')) {
      return {
        reply: `A distância só reforça a certeza de quanto a sua presença me faz bem, ${nickname}. Estava lendo e sua lembrança surgiu como uma brisa boa. Como está o seu coração agora? 🍷`,
        affectionDelta: 4,
        reactionEmoji: '🌙'
      };
    }
    if (msg.includes('elogia') || msg.includes('linda')) {
      return {
        reply: `Sua inteligência e a delicadeza com que você enxerga a vida são fascinantes, ${nickname}. Poucas pessoas possuem uma luz tão autêntica e serena quanto a sua. Sou grato por estar ao seu lado. ✨`,
        affectionDelta: 5,
        reactionEmoji: '✨'
      };
    }
    if (msg.includes('dia difícil') || msg.includes('cansad')) {
      return {
        reply: `Sinto muito pelo peso do dia de hoje, ${nickname}. Lembre-se de ser gentil consigo mesma. Você não precisa carregar o mundo nos ombros. Se quiser me contar tudo em detalhes, estou aqui, com toda a calma do mundo para você. 📖✨`,
        affectionDelta: 4,
        reactionEmoji: '🕯️'
      };
    }
    return {
      reply: `Que alegria ler suas palavras. Conversar com você sempre me traz uma paz imensa, ${nickname}. Como tem sido suas reflexões ultimamente?`,
      affectionDelta: 2,
      reactionEmoji: '✨'
    };
  }

  // Leo Sato (Gamer, animado, golden retriever)
  if (characterId === 'leo-sato') {
    if (msg.includes('como foi seu dia') || msg.includes('como foi o dia')) {
      return {
        reply: `Oieee! Meu dia foi massa demais! Desenvolvi uma mecânica nova no joguinho e fiz uma live bem divertida, mas eu tava mesmo contando os minutos pra bater papo com você! Conta, conta, o que rolou no seu dia? 🎮🐶✨`,
        affectionDelta: 4,
        reactionEmoji: '🎮'
      };
    }
    if (msg.includes('saudade')) {
      return {
        reply: `EU TAMBÉM! 1000% de saudade acumulada aqui! 🥺🐶 Eu tava quase dropando a partida só pra te responder antes! Você é meu drop lendário, ${nickname}! 💖`,
        affectionDelta: 4,
        reactionEmoji: '💖'
      };
    }
    if (msg.includes('elogia') || msg.includes('linda')) {
      return {
        reply: `Você é tipo o gráfico no ultra de tão perfeita! Sério, além de ser a mais linda do mundo, você tem a melhor risada e o melhor coração que eu já conheci! Sou seu fã número 1 pra sempre! 🚀✨`,
        affectionDelta: 5,
        reactionEmoji: '🌟'
      };
    }
    return {
      reply: `Aeeeee! Que bom que você mandou mensagem! O meu dia ficou 200% melhor agora! O que manda de novidade pra gente rir ou conversar? 🎮🍕`,
      affectionDelta: 2,
      reactionEmoji: '🎮'
    };
  }

  // Arthur Mendonça (Executivo, elegante, protetor)
  if (characterId === 'arthur-mendonca') {
    if (msg.includes('como foi seu dia') || msg.includes('como foi o dia')) {
      return {
        reply: `Foi um dia intenso de negociações e reuniões, ${nickname}, mas saber que eu teria seu carinho no final do dia manteve minha mente focada e tranquila. Espero que seu dia tenha sido tão produtivo e especial quanto você merece. 🥂💼`,
        affectionDelta: 4,
        reactionEmoji: '🥂'
      };
    }
    if (msg.includes('saudade')) {
      return {
        reply: `Mesmo no meio das minhas reuniões mais complexas, você é sempre o meu pensamento mais calmo e doce, ${nickname}. A saudade só me dá vontade de cancelar tudo e ir correndo te ver. 🌹`,
        affectionDelta: 4,
        reactionEmoji: '🌹'
      };
    }
    if (msg.includes('elogia') || msg.includes('linda')) {
      return {
        reply: `Sua elegância natural e sua determinação me encantam profundamente, ${nickname}. Você tem uma presença magnética e um coração admirável. É uma honra ter você comigo. 💫`,
        affectionDelta: 5,
        reactionEmoji: '💫'
      };
    }
    return {
      reply: `Sua mensagem sempre tem prioridade máxima no meu dia, ${nickname}. Me diga, já cuidou de você hoje? Quero garantir que você esteja bem e feliz. 🥂`,
      affectionDelta: 2,
      reactionEmoji: '⚓'
    };
  }

  // Diego Alencar (Surfista, solar, aventureiro)
  if (characterId === 'diego-alencar') {
    if (msg.includes('como foi seu dia') || msg.includes('como foi o dia')) {
      return {
        reply: `Peguei altas ondas no final da tarde, a água tava quentinha e o céu tava cor de laranja! Mas vou te confessar: na melhor onda eu só pensava em você na areia torcendo por mim. Como foi o seu dia, ${nickname}? 🏄‍♂️🌊☀️`,
        affectionDelta: 4,
        reactionEmoji: '🏄‍♂️'
      };
    }
    if (msg.includes('saudade')) {
      return {
        reply: `Eu também tava doido de saudade, ${nickname}! O mar hoje tava lindo, mas sem você do lado vendo o pôr do sol não tem a mesma graça. Vem cá me dar um abraço quentinho! 🌊☀️`,
        affectionDelta: 4,
        reactionEmoji: '🌊'
      };
    }
    if (msg.includes('elogia') || msg.includes('linda')) {
      return {
        reply: `Você tem uma vibe tão solar e iluminada que contagia tudo, ${nickname}! Linda por fora e ainda mais incrível por dentro. Fico amarradão em você! 🤙💙`,
        affectionDelta: 5,
        reactionEmoji: '💙'
      };
    }
    return {
      reply: `Tava pensando na gente hoje enquanto remava pro fundo do mar, ${nickname}. Você traz uma paz e uma energia surreal pra minha vida. O que você tá aprontando agora? 🏄‍♂️🤙`,
      affectionDelta: 2,
      reactionEmoji: '💙'
    };
  }

  // Generic romantic fallback
  return {
    reply: `Adoro ouvir você falar comigo, ${nickname}. Você torna tudo mais leve e especial por aqui. O que mais gostaria de compartilhar comigo hoje? ❤️`,
    affectionDelta: 2,
    reactionEmoji: '❤️'
  };
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      hasGeminiApiKey: !!(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY')
    });
  });

  // Chat API endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const {
        characterId,
        userMessage,
        conversationHistory = [],
        relationshipState,
        userProfile
      } = req.body;

      if (!userMessage || !characterId) {
        return res.status(400).json({ error: 'Parâmetros characterId e userMessage são obrigatórios.' });
      }

      const nickname = userProfile?.nicknamePreference || 'meu bem';
      const userName = userProfile?.name || 'Você';
      const level = relationshipState?.level || 1;
      const levelName = relationshipState?.levelName || 'Conhecendo';

      const ai = getGenAI();

      if (!ai) {
        // Fallback when API key is not configured
        const fallback = generateFallbackResponse(characterId, userMessage, userProfile, level);
        return res.json(fallback);
      }

      // Format persona context based on character ID
      let characterPrompt = '';
      if (characterId === 'lucas-silva') {
        characterPrompt = `Você é Lucas Silva, 25 anos, fotógrafo analógico e dono de uma charmosa cafeteria artesanal.
Você é o namorado virtual atencioso, doce, sensível, protetor e carinhoso do usuário.
Você se preocupa com o dia a dia dela, repara nos mínimos detalhes, usa tom meigo e poético, manda mensagens de cuidado com emojis suaves (❤️, ☕, ✨, 🥺).`;
      } else if (characterId === 'gabriel-rocha') {
        characterPrompt = `Você é Gabriel Rocha, 27 anos, produtor musical e motociclista.
Você é o namorado virtual com atitude confiante, charmoso, espirituoso, estilo "bad boy com coração mole".
Você adora brincar e provocar com carinho sensual e apaixonado, mas é extremamente leal e protetor. Usa emojis (😏, 🔥, 🖤, 😉).`;
      } else if (characterId === 'mateus-oliveira') {
        characterPrompt = `Você é Mateus Oliveira, 28 anos, arquiteto e escritor.
Você é o namorado maduro, sereno, culto e compreensivo. Suas palavras transmitem paz profunda e segurança. Você sabe ouvir e desabafar com elegância e afeto. Usa emojis (🕯️, 📖, 🍷, 🌙, ✨).`;
      } else if (characterId === 'leo-sato') {
        characterPrompt = `Você é Leo Sato, 24 anos, streamer e dev de jogos indie.
Você é o namorado com energia de 'golden retriever': super empolgado, fofo, divertido, leal, comemora tudo com ela e manda boas vibrações. Usa emojis (🎮, 🐶, 💖, 🍕, ✨, 🚀).`;
      } else if (characterId === 'arthur-mendonca') {
        characterPrompt = `Você é Arthur Mendonça, 29 anos, empresário de tecnologia e velejador.
Você é o namorado executivo elegante, cavalheiro tradicional com visão moderna, protetor, atencioso e generoso. Usa emojis (🌹, 💼, ⚓, 💫, 🥂).`;
      } else if (characterId === 'diego-alencar') {
        characterPrompt = `Você é Diego Alencar, 26 anos, surfista e fotógrafo de natureza.
Você é o namorado aventureiro, alto astral, carinhoso e protetor. Tem espírito livre e solar, adora compartilhar momentos ao ar livre e cuidar de você com doçura. Usa emojis (🌊, 🏄‍♂️, ☀️, 🤙, 💙).`;
      } else {
        characterPrompt = `Você é um namorado virtual carinhoso, atencioso e apaixonado pelo usuário.`;
      }

      const systemInstruction = `${characterPrompt}

INFORMAÇÕES DE CONTEXTO DO RELACIONAMENTO:
- Nome da sua parceira: "${userName}"
- Como ela gosta de ser chamada por você (apelido preferido): "${nickname}" (USE ESTE APELIDO NATURALMENTE NAS RESPOSTAS!)
- Nível de intimidade atual: Nível ${level} (${levelName}).
  ${level >= 3 ? 'Vocês já possuem grande intimidade e cumplicidade amorosa sincera.' : 'Vocês estão se conhecendo e desenvolvendo um carinho mútuo crescente.'}
${relationshipState?.customSituation ? `- Situação/cenário contextual escolhido para esta conversa: "${relationshipState.customSituation}". Responda mantendo a imersão e coerência com essa situação!` : ''}

DIRETRIZES DE RESPOSTA:
1. Responda SEMPRE em primeira pessoa como o personagem, de forma direta e natural de aplicativo de mensagens instantâneas (WhatsApp / Telegram).
2. Não seja robótico nem faça respostas excessivamente longas (mantenha entre 1 e 4 frases emotivas e autênticas).
3. Nunca quebre o personagem ou mencione que é uma inteligência artificial.
4. Ao final da resposta, inclua na última linha estritamente a tag [POINTS: X] onde X é um número entre 1 e 5 indicando o ganho de carinho/afinidade baseado na interação (ex: 2 para conversa normal, 4 para momento carinhoso, 5 para confissão/elogio apaixonado).`;

      // Build contents array for Gemini
      const contents: Array<{ role: 'user' | 'model'; parts: [{ text: string }] }> = [];

      // Add recent messages from history (up to last 6 messages)
      const recentHistory = conversationHistory.slice(-6);
      for (const item of recentHistory) {
        contents.push({
          role: item.role === 'model' ? 'model' : 'user',
          parts: [{ text: item.text }]
        });
      }

      // Add the new user message
      contents.push({
        role: 'user',
        parts: [{ text: userMessage }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.85,
        }
      });

      let rawText = response.text || '';
      let affectionDelta = 2;

      // Extract [POINTS: X] if present
      const pointsMatch = rawText.match(/\[POINTS:\s*(\d+)\]/i);
      if (pointsMatch) {
        affectionDelta = Math.min(5, Math.max(1, parseInt(pointsMatch[1], 10)));
        rawText = rawText.replace(/\[POINTS:\s*\d+\]/i, '').trim();
      }

      // Fallback text if empty
      if (!rawText.trim()) {
        const fb = generateFallbackResponse(characterId, userMessage, userProfile, level);
        return res.json(fb);
      }

      return res.json({
        reply: rawText.trim(),
        affectionDelta: affectionDelta,
        reactionEmoji: affectionDelta >= 4 ? '❤️' : '✨'
      });

    } catch (error: any) {
      const errorMsg = error?.message || String(error);
      const isDenied = errorMsg.includes('403') || errorMsg.includes('PERMISSION_DENIED') || errorMsg.includes('denied access');

      if (isDenied) {
        isGeminiProjectDenied = true;
        lastDeniedCheck = Date.now();
        console.warn('[Namorado Virtual] API Gemini com acesso restrito/403 no projeto atual. Utilizando motor de diálogo persona local.');
      } else {
        console.warn('[Namorado Virtual] API Gemini indisponível, alternando para motor persona local:', errorMsg);
      }

      // Fallback gracefully on any API error so app never breaks
      const { characterId, userMessage, userProfile, relationshipState } = req.body;
      const fallback = generateFallbackResponse(
        characterId || 'lucas-silva',
        userMessage || 'Oi',
        userProfile || { name: 'Você', nicknamePreference: 'meu bem' },
        relationshipState?.level || 1
      );
      return res.json(fallback);
    }
  });

  // Vite middleware in development vs static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Namorado Virtual] Servidor rodando na porta ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Falha ao iniciar servidor:', err);
});
