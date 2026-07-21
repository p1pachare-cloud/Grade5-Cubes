import { audioMap } from './audioMap';

const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true }
};

const elevenCache = new Map();
let currentAudio = null;
let currentQueueSymbol = null;

export const say = (text) => ({ text, style: 'statement' });
export const ask = (text) => ({ text, style: 'question' });
export const cheer = (text) => ({ text, style: 'celebration' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think = (text) => ({ text, style: 'thinking' });
export const instruct = (text) => ({ text, style: 'instruction' });

export function stopNarration() {
  currentQueueSymbol = null;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

export async function getAudioUrl(text, style = 'statement', apiKey = import.meta.env?.VITE_ELEVENLABS_API_KEY) {
  if (audioMap[text]) {
    return audioMap[text];
  }
  const cacheKey = `${text}::${style}`;
  if (elevenCache.has(cacheKey)) {
    return elevenCache.get(cacheKey);
  }
  if (!apiKey) {
    return null;
  }

  try {
    const settings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/Xb7hH8MSUJpSbSDYk0k2`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: settings
      })
    });
    if (!response.ok) return null;
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    elevenCache.set(cacheKey, url);
    return url;
  } catch (e) {
    return null;
  }
}

export async function narrate(segments, apiKey = import.meta.env?.VITE_ELEVENLABS_API_KEY, onSegmentStart = null) {
  stopNarration();
  const queueSym = Symbol('narrationQueue');
  currentQueueSymbol = queueSym;

  for (let i = 0; i < segments.length; i++) {
    if (currentQueueSymbol !== queueSym) break;
    const { text, style } = segments[i];

    // Eager preload next segment
    if (i + 1 < segments.length) {
      getAudioUrl(segments[i + 1].text, segments[i + 1].style, apiKey);
    }

    const url = await getAudioUrl(text, style, apiKey);
    if (currentQueueSymbol !== queueSym) break;
    if (!url) continue;

    if (onSegmentStart) onSegmentStart(i);
    await new Promise((resolve) => {
      const audio = new Audio(url);
      currentAudio = audio;
      audio.onended = () => {
        if (currentAudio === audio) currentAudio = null;
        resolve();
      };
      audio.onerror = () => {
        if (currentAudio === audio) currentAudio = null;
        resolve();
      };
      audio.play().catch(resolve);
    });
  }
}
