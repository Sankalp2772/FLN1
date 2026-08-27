import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { soundManager } from '../services/audio';
import { Language } from '../types';

interface AudioSpeakerButtonProps {
  textKn: string;
  textEn: string;
  lang: Language;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export const AudioSpeakerButton: React.FC<AudioSpeakerButtonProps> = ({
  textKn,
  textEn,
  lang,
  className = '',
  size = 'md',
  label,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => {
      // Cleanup any ongoing speech on unmount
      if (isPlaying) {
        soundManager.stopSpeech();
      }
    };
  }, [isPlaying]);

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      soundManager.stopSpeech();
      setIsPlaying(false);
      return;
    }

    const textToSpeak = lang === 'kn' ? textKn : textEn;
    if (!textToSpeak) return;

    soundManager.playClickSound();
    setIsPlaying(true);
    soundManager.speak(textToSpeak, lang, () => {
      setIsPlaying(false);
    });
  };

  const sizeClasses = {
    sm: 'p-1.5 text-xs',
    md: 'p-2 text-sm',
    lg: 'px-3 py-2 text-base',
  };

  const iconSizes = {
    sm: 16,
    md: 18,
    lg: 22,
  };

  return (
    <button
      id={`tts-btn-${Math.random().toString(36).substring(7)}`}
      type="button"
      onClick={handleSpeak}
      title={lang === 'kn' ? 'ಧ್ವನಿ ಆಲಿಸಿ' : 'Listen to text'}
      className={`inline-flex items-center justify-center gap-1.5 font-medium rounded-full transition-all duration-200 shadow-xs focus:outline-none focus:ring-2 focus:ring-amber-400 active:scale-95 ${
        isPlaying
          ? 'bg-amber-500 text-white ring-2 ring-amber-300 animate-pulse'
          : 'bg-amber-100/90 text-amber-900 hover:bg-amber-200 border border-amber-300/80 dark:bg-amber-950/50 dark:text-amber-200'
      } ${sizeClasses[size]} ${className}`}
      aria-label={lang === 'kn' ? 'ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ' : 'Listen with text-to-speech'}
    >
      {isPlaying ? (
        <>
          <Volume2 size={iconSizes[size]} className="animate-bounce" />
          <span className="text-xs font-semibold">{lang === 'kn' ? 'ಆಲಿಸುತ್ತಿದೆ...' : 'Playing...'}</span>
        </>
      ) : (
        <>
          <Volume2 size={iconSizes[size]} className="text-amber-700 dark:text-amber-300" />
          {label && <span className="text-xs font-semibold">{label}</span>}
        </>
      )}
    </button>
  );
};
