import { GoogleGenAI, Modality } from "@google/genai";
import { ANGEL_SYS_INSTRUCTION_BASE } from "../constants";
import { AngelResponse, UserSelection, Gender, Language } from "../types";
import { decode, decodeAudioData } from "./audioUtils";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateAngelExperience(
  selection: UserSelection
): Promise<AngelResponse> {
  const genderTerm = selection.gender === Gender.Custom ? selection.customGender : selection.gender;
  
  // Determine the noun for the second sentence
  // If Custom -> use the custom term directly.
  // If Male/Female -> use "男孩"/"女孩" (or boy/girl in EN).
  let targetNoun = '';
  if (selection.gender === Gender.Custom) {
      targetNoun = selection.customGender || '';
  } else {
      if (selection.language === Language.en) {
          targetNoun = selection.gender === Gender.Male ? 'boy' : 'girl';
      } else {
          targetNoun = selection.gender === Gender.Male ? '男孩' : '女孩';
      }
  }

  // Define strict rules for the script based on language
  const rules = {
      [Language.zhTW]: {
          intro: '我是你的天使',
          // Second sentence structure: 你是一個[Encouraging Adjective]的[Noun]
          secondSentenceTemplate: `你是一個[encouraging adjective]的${targetNoun}`,
          outro: '記住，你本來就很美',
          fallback: '我是你的天使，無論發生什麼，記住，你本來就很美。'
      },
      [Language.zhCN]: {
          intro: '我是你的天使',
          secondSentenceTemplate: `你是一个[encouraging adjective]的${targetNoun}`,
          outro: '记住，你本来就很美',
          fallback: '我是你的天使，无论发生什么，记住，你本来就很美。'
      },
      [Language.en]: {
          intro: 'I am your angel',
          secondSentenceTemplate: `You are a [encouraging adjective] ${targetNoun}`,
          outro: 'Remember, you were already beautiful',
          fallback: 'I am your angel. No matter what happens, remember, you were already beautiful.'
      }
  };

  const rule = rules[selection.language];
  
  const promptText = `The user is a ${genderTerm} struggling with: "${selection.struggle}". Speak to them directly in their selected language.`;

  // 1. Generate Script (Text)
  const textResponse = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: promptText,
    config: {
      systemInstruction: `${ANGEL_SYS_INSTRUCTION_BASE}
      Language: ${selection.language}.
      
      STRICT STRUCTURE REQUREMENTS:
      1. Start exactly with: "${rule.intro}".
      2. The second sentence MUST be in this format: "${rule.secondSentenceTemplate}" (Replace [bracketed part] with an adjective that encourages them regarding their specific struggle: "${selection.struggle}").
      3. Follow with 1-2 sentences of specific comfort.
      4. End exactly with: "${rule.outro}".
      `,
      temperature: 0.7,
    },
  });

  const script = textResponse.text || rule.fallback;

  // 2. Generate Image
  // Prompt for a man in a dark blue suit, iceberg background, resembling Sun Yizhou
  const imagePrompt = `A photorealistic portrait of a handsome Asian man resembling actor Sun Yizhou, wearing a sharp dark blue suit. He is standing in front of a majestic iceberg and glacial ocean background. He has a comforting, empathetic expression, looking directly at the viewer. Cinematic lighting, cool tones, high resolution, 8k.`;

  const imageResponse = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: {
      parts: [{ text: imagePrompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: "9:16", // Portrait for mobile feel
      },
    },
  });

  let imageUrl = "https://picsum.photos/400/600"; // Fallback
  for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  // 3. Generate Audio (TTS)
  // We perform this client side using the generated script
  const ttsResponse = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: script }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { 
            // Use 'Puck' for a male voice that is not too deep (Fenrir) and not female (Kore).
            voiceName: 'Puck' 
          },
        },
      },
    },
  });

  let audioBuffer: AudioBuffer | null = null;
  const base64Audio = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

  if (base64Audio) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const audioContext = new AudioContextClass({ sampleRate: 24000 });
    audioBuffer = await decodeAudioData(
      decode(base64Audio),
      audioContext,
      24000,
      1
    );
  }

  return {
    script,
    imageUrl,
    audioBuffer,
  };
}