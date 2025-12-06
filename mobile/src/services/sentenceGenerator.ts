export type Level = 'A1-A2' | 'B1-B2' | 'C1-C2';

interface FallbackSentences {
  [key: string]: string[];
}

const fallbackSentences: FallbackSentences = {
  'A1-A2': [
    'I like to read books every day.',
    'The cat is sleeping on the sofa.',
    'She goes to school by bus.',
    'We eat breakfast at seven o\'clock.',
    'He has a dog and two cats.',
    'My favorite color is blue.',
    'They are watching a movie tonight.',
    'The weather is nice today.',
    'I want to learn English.',
    'She is wearing a red dress.',
    'Do you like ice cream?',
    'The sun is shining brightly.',
    'I have a new phone.',
    'She speaks three languages.',
    'The food is very delicious.',
  ],
  'B1-B2': [
    'Although it was raining, we decided to go for a walk.',
    'She has been studying English for three years now.',
    'The restaurant we visited yesterday had amazing food.',
    'I would have called you if I had known about the meeting.',
    'They are planning to travel to Europe next summer.',
    'The book I\'m reading is about ancient civilizations.',
    'He suggested that we should meet earlier than planned.',
    'Despite feeling tired, she finished all her homework.',
    'The conference will be held in the main auditorium.',
    'I wish I could speak more languages fluently.',
    'If you had told me earlier, I could have helped you.',
    'The company announced that they would expand internationally.',
    'She has always been passionate about environmental conservation.',
    'We ought to reconsider our approach to this problem.',
    'The museum features artwork from various periods.',
  ],
  'C1-C2': [
    'The unprecedented economic downturn necessitated comprehensive policy reforms.',
    'Her dissertation explored the intricate relationship between cognitive development and linguistic acquisition.',
    'The government\'s reluctance to address climate change has sparked widespread controversy.',
    'Notwithstanding the overwhelming evidence, the committee remained skeptical of the proposal.',
    'The philosophical implications of artificial intelligence continue to perplex scholars.',
    'His eloquent articulation of complex theories made the lecture remarkably accessible.',
    'The diplomatic negotiations were characterized by subtle nuances and strategic ambiguity.',
    'Contemporary literature often reflects the fragmented nature of postmodern society.',
    'The archaeological findings challenged long-held assumptions about ancient civilizations.',
    'Her meticulous research methodology ensured the study\'s credibility and reproducibility.',
    'The proliferation of misinformation has exacerbated societal polarization.',
    'His magnum opus synthesized decades of empirical research into a coherent framework.',
    'The paradigm shift fundamentally altered our conceptualization of quantum mechanics.',
    'Paradoxically, the solution to this conundrum lies in embracing its inherent contradictions.',
    'The scholar\'s magisterial treatment of the subject established new standards for academic rigor.',
  ],
};

const levelDescriptions = {
  'A1-A2': 'beginner level with simple vocabulary and basic grammar structures',
  'B1-B2': 'intermediate level with more complex sentences and varied vocabulary',
  'C1-C2': 'advanced level with sophisticated vocabulary and complex grammatical structures',
};

export async function generateSentence(level: Level): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return getRandomFallbackSentence(level);
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: `You are an English language teacher. Generate a single sentence suitable for ${levelDescriptions[level]} English learners. The sentence should be natural, grammatically correct, and appropriate for listening practice. Only respond with the sentence itself, nothing else.`,
          },
          {
            role: 'user',
            content: `Generate one ${level} level English sentence for listening practice.`,
          },
        ],
        temperature: 0.9,
        max_tokens: 100,
      }),
    });

    if (!response.ok) {
      console.error('Groq API error:', response.status);
      return getRandomFallbackSentence(level);
    }

    const data = await response.json();
    const sentence = data.choices[0]?.message?.content?.trim();

    if (!sentence) {
      return getRandomFallbackSentence(level);
    }

    return sentence;
  } catch (error) {
    console.error('Error generating sentence:', error);
    return getRandomFallbackSentence(level);
  }
}

function getRandomFallbackSentence(level: Level): string {
  const sentences = fallbackSentences[level];
  const randomIndex = Math.floor(Math.random() * sentences.length);
  return sentences[randomIndex];
}
