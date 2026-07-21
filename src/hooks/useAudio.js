import { useCallback } from 'react';
import { narrate, stopNarration } from '../utils/audio';

export function useAudio(audioEnabled = true) {
  const speak = useCallback((segments, onSegmentStart = null) => {
    if (!audioEnabled) return;
    narrate(segments, undefined, onSegmentStart);
  }, [audioEnabled]);

  const stop = useCallback(() => {
    stopNarration();
  }, []);

  return { speak, stop };
}
