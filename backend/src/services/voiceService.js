import { langGraphWorkflow } from '../agents/langGraphWorkflow.js';

export class VoiceService {
  /**
   * Process incoming voice text / audio transcription
   */
  async processVoiceInput({ transcript, language = 'en', accessibilityMode = 'STANDARD', userId }) {
    // Pass transcription to the multi-agent LangGraph workflow
    const result = await langGraphWorkflow.execute({
      query: transcript,
      language,
      accessibilityMode,
      userId,
      isVoiceInput: true
    });

    return {
      transcript,
      detectedLanguage: result.language,
      intent: result.intent,
      textResponse: result.text,
      speechResponse: result.speechText,
      navigation: result.navigation,
      medicalSimplification: result.medicalSimplification,
      careJourney: result.careJourney,
      confidence: result.confidence
    };
  }
}

export const voiceService = new VoiceService();
