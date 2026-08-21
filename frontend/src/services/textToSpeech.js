/**
 * Web Speech API - Text to Speech (TTS) Service
 * Multilingual Speech Synthesis for English, Tamil, Hindi, Telugu
 */

export class TextToSpeechService {
  constructor() {
    this.supported = 'speechSynthesis' in window;
    this.speaking = false;
  }

  getLangCode(language) {
    switch (language) {
      case 'ta':
        return 'ta-IN';
      case 'hi':
        return 'hi-IN';
      case 'te':
        return 'te-IN';
      default:
        return 'en-US';
    }
  }

  speak({ text, language = 'en', onStart, onEnd, onError }) {
    if (!this.supported || !text) {
      if (onEnd) onEnd();
      return;
    }

    try {
      window.speechSynthesis.cancel(); // Stop prior audio

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = this.getLangCode(language);
      utterance.rate = 0.95; // Slightly measured pace for healthcare clarity
      utterance.pitch = 1.0;

      // Match voices if available
      const voices = window.speechSynthesis.getVoices();
      const matchedVoice = voices.find((v) => v.lang.startsWith(language) || v.lang.includes(this.getLangCode(language)));
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.onstart = () => {
        this.speaking = true;
        if (onStart) onStart();
      };

      utterance.onend = () => {
        this.speaking = false;
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        this.speaking = false;
        if (onError) onError(e);
      };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      this.speaking = false;
      if (onError) onError(err);
    }
  }

  stop() {
    if (this.supported) {
      window.speechSynthesis.cancel();
      this.speaking = false;
    }
  }
}

export const textToSpeech = new TextToSpeechService();
