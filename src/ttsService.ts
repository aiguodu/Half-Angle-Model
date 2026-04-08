/**
 * Browser-side TTS Service
 * Calls Volcengine (ByteDance) TTS API via a Vite dev proxy / Express production proxy
 * to avoid CORS issues.
 */

const TTS_PROXY_URL = '/api/tts';

let currentAudio: HTMLAudioElement | null = null;
let currentRevoke: (() => void) | null = null;

export function stopCurrentTts() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (currentRevoke) {
    currentRevoke();
    currentRevoke = null;
  }
}

// Aliasing for compatibility
export const stopTTS = stopCurrentTts;

/**
 * Generate TTS audio for the given text and return an HTMLAudioElement.
 * Automatically stops any previously playing TTS.
 */
export async function generateAndPlayTts(
  text: string,
  onTimeUpdate?: (currentTime: number, duration: number) => void,
  onEnded?: () => void
): Promise<HTMLAudioElement> {
  // Stop any existing TTS
  stopCurrentTts();

  const response = await fetch(TTS_PROXY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`TTS API error ${response.status}: ${errText}`);
  }

  // The proxy returns the raw MP3 bytes
  const arrayBuffer = await response.arrayBuffer();
  const blob = new Blob([arrayBuffer], { type: 'audio/mpeg' });
  const audioUrl = URL.createObjectURL(blob);

  const revoke = () => URL.revokeObjectURL(audioUrl);
  currentRevoke = revoke;

  const audio = new Audio(audioUrl);
  currentAudio = audio;

  if (onTimeUpdate) {
    audio.addEventListener('timeupdate', () => {
      onTimeUpdate(audio.currentTime, audio.duration || 0);
    });
  }

  if (onEnded) {
    audio.addEventListener('ended', () => {
      onEnded();
      revoke();
      currentRevoke = null;
    });
  }

  await audio.play();
  return audio;
}

// Subtitle state management for modular uses
export const ttsService = {
  stop: stopCurrentTts,
  play: async (text: string, onEnded?: () => void) => {
    return generateAndPlayTts(text, undefined, onEnded);
  },
  subscribe: (callback: (state: any) => void) => {
      // Compatibility stub
      return () => {};
  }
};
