import { Language } from '../types';

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      console.warn(e);
    }
  }
}

export function speakText(text: string, lang: Language = 'en', onEnd?: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  try {
    stopSpeaking();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'kn' ? 'kn-IN' : 'en-IN';
    utterance.rate = 0.9; // slightly slower for educational clarity
    utterance.pitch = 1.0;

    // Try finding matching voice
    const voices = window.speechSynthesis.getVoices();
    const targetLang = lang === 'kn' ? 'kn' : 'en';
    const voice = voices.find(
      (v) => v.lang.toLowerCase().startsWith(targetLang) || v.lang.toLowerCase().includes(targetLang)
    );
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('Speech synthesis not supported or blocked:', err);
    if (onEnd) onEnd();
  }
}
