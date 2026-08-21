/**
 * Web Speech API - Speech to Text (STT) Service
 * Supports English, Tamil (ta-IN), Hindi (hi-IN), Telugu (te-IN)
 */

export class SpeechRecognitionService {
  constructor() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.supported = !!SpeechRecognition;
    this.recognition = SpeechRecognition ? new SpeechRecognition() : null;
    this.isListening = false;

    if (this.recognition) {
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;
    }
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

  startListening({ language = 'en', onResult, onError, onEnd }) {
    if (!this.supported || !this.recognition) {
      if (onError) onError(new Error('Speech recognition is not supported in this browser.'));
      return;
    }

    try {
      this.recognition.lang = this.getLangCode(language);
      this.isListening = true;

      this.recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join('');
        const isFinal = event.results[0].isFinal;
        if (onResult) onResult({ transcript, isFinal });
      };

      this.recognition.onerror = (event) => {
        this.isListening = false;
        if (onError) onError(event.error);
      };

      this.recognition.onend = () => {
        this.isListening = false;
        if (onEnd) onEnd();
      };

      this.recognition.start();
    } catch (err) {
      this.isListening = false;
      if (onError) onError(err);
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {}
      this.isListening = false;
    }
  }
}

export const speechRecognition = new SpeechRecognitionService();
