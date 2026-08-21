/**
 * Intent Classification Agent
 * Evaluates patient requests across English, Tamil, Hindi, and Telugu
 */

export const INTENTS = {
  NAVIGATION: 'NAVIGATION',
  MEDICAL_SIMPLIFICATION: 'MEDICAL_SIMPLIFICATION',
  CARE_JOURNEY: 'CARE_JOURNEY',
  APPOINTMENT_REFERRAL: 'APPOINTMENT_REFERRAL',
  GENERAL_FAQ: 'GENERAL_FAQ'
};

export class IntentClassifierAgent {
  async run(state) {
    const { query, language = 'en' } = state;
    const lowerQuery = (query || '').toLowerCase().trim();

    let detectedIntent = INTENTS.NAVIGATION;
    let confidence = 0.85;
    let detectedLanguage = language;

    // Detect language if not explicitly provided
    if (/[\u0B80-\u0BFF]/.test(query)) detectedLanguage = 'ta';
    else if (/[\u0900-\u097F]/.test(query)) detectedLanguage = 'hi';
    else if (/[\u0C00-\u0C7F]/.test(query)) detectedLanguage = 'te';

    // 1. Check for Care Journey keywords
    if (
      lowerQuery.includes('care journey') ||
      lowerQuery.includes('pathway') ||
      lowerQuery.includes('what are the steps') ||
      lowerQuery.includes('step by step') ||
      lowerQuery.includes('referred for') ||
      lowerQuery.includes('complete process') ||
      lowerQuery.includes('வழித்தடம்') ||
      lowerQuery.includes('प्रक्रिया') ||
      lowerQuery.includes('దశలు')
    ) {
      detectedIntent = INTENTS.CARE_JOURNEY;
      confidence = 0.94;
    }
    // 2. Check for Medical Simplification keywords
    else if (
      lowerQuery.includes('simplify') ||
      lowerQuery.includes('what does this mean') ||
      lowerQuery.includes('explain this term') ||
      lowerQuery.includes('hypertension') ||
      lowerQuery.includes('arrhythmia') ||
      lowerQuery.includes('systolic') ||
      lowerQuery.includes('osteopenia') ||
      lowerQuery.includes('myocardial') ||
      lowerQuery.includes('edema') ||
      lowerQuery.includes('மருத்துவ சொல் விளக்கம்') ||
      lowerQuery.includes('सरल भाषा') ||
      lowerQuery.includes('అర్థం ఏమిటి')
    ) {
      detectedIntent = INTENTS.MEDICAL_SIMPLIFICATION;
      confidence = 0.95;
    }
    // 3. Check for Appointments / Referrals
    else if (
      lowerQuery.includes('appointment') ||
      lowerQuery.includes('book') ||
      lowerQuery.includes('referral') ||
      lowerQuery.includes('reschedule') ||
      lowerQuery.includes('முன்பதிவு') ||
      lowerQuery.includes('अपॉइंटमेंट') ||
      lowerQuery.includes('అపాయింట్‌మెంట్')
    ) {
      detectedIntent = INTENTS.APPOINTMENT_REFERRAL;
      confidence = 0.91;
    }
    // 4. Check for General FAQ
    else if (
      lowerQuery.includes('visiting hours') ||
      lowerQuery.includes('insurance') ||
      lowerQuery.includes('tpa') ||
      lowerQuery.includes('wifi') ||
      lowerQuery.includes('cafeteria') ||
      lowerQuery.includes('பார்வையாளர் நேரம்') ||
      lowerQuery.includes('बीमा') ||
      lowerQuery.includes('భీమా')
    ) {
      detectedIntent = INTENTS.GENERAL_FAQ;
      confidence = 0.92;
    }
    // 5. Default to Navigation (specialist lookup, floor, room, blood test, radiology)
    else {
      detectedIntent = INTENTS.NAVIGATION;
      confidence = 0.96;
    }

    return {
      ...state,
      intent: detectedIntent,
      language: detectedLanguage,
      intentConfidence: confidence
    };
  }
}
