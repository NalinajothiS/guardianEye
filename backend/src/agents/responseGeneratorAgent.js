/**
 * Response Generator Agent
 * Formulates the final conversational message in the patient's language
 * with structured navigation, journey, and safety metadata.
 */

export class ResponseGeneratorAgent {
  async run(state) {
    const {
      query,
      intent,
      language = 'en',
      ragContext,
      navigation,
      medicalSimplification,
      careJourney
    } = state;

    let textResponse = '';
    let speechText = '';

    if (intent === 'MEDICAL_SIMPLIFICATION' && medicalSimplification) {
      textResponse = medicalSimplification.simplifiedText;
      speechText = medicalSimplification.simplifiedText;
    } else if (intent === 'CARE_JOURNEY' && careJourney) {
      if (language === 'ta') {
        textResponse = `உங்கள் பராமரிப்பு வழித்தடம் (${careJourney.title}) உருவாக்கப்பட்டுள்ளது. இதில் மொத்தம் ${careJourney.steps.length} நிலைகள் உள்ளன.`;
      } else if (language === 'hi') {
        textResponse = `आपकी केयर जर्नी (${careJourney.title}) तैयार कर दी गई है। इसमें कुल ${careJourney.steps.length} चरण शामिल हैं।`;
      } else if (language === 'te') {
        textResponse = `మీ కేర్ జర్నీ (${careJourney.title}) రూపొందించబడింది. ఇందులో మొత్తం ${careJourney.steps.length} దశలు ఉన్నాయి.`;
      } else {
        textResponse = `Your personalized care pathway for "${careJourney.title}" has been generated with ${careJourney.steps.length} sequential steps.`;
      }
      speechText = textResponse;
    } else if (navigation) {
      const floorStr = navigation.floor === 0 ? 'Ground Floor' : `Floor ${navigation.floor}`;

      if (language === 'ta') {
        textResponse = `தயவுசெய்து ${navigation.departmentName} துறைக்கு செல்லவும், ${floorStr}, அறை ${navigation.room} (${navigation.wing}). மதிப்பிடப்பட்ட நடை நேரம் சுமார் ${navigation.estimatedWalkTimeMinutes} நிமிடங்கள்.`;
        speechText = `தயவுசெய்து ${navigation.departmentName} துறைக்கு செல்லவும், ${floorStr}, அறை ${navigation.room}.`;
      } else if (language === 'hi') {
        textResponse = `कृपया ${navigation.departmentName}, ${floorStr}, कमरा नंबर ${navigation.room} (${navigation.wing}) पर जाएं। अनुमानित पैदल समय लगभग ${navigation.estimatedWalkTimeMinutes} मिनट है।`;
        speechText = `कृपया ${navigation.departmentName}, ${floorStr}, कमरा नंबर ${navigation.room} पर जाएं।`;
      } else if (language === 'te') {
        textResponse = `దయచేసి ${navigation.departmentName}, ${floorStr}, రూమ్ నెం ${navigation.room} (${navigation.wing}) ని సందర్శించండి. సుమారు నడక సమయం ${navigation.estimatedWalkTimeMinutes} నిమిషాలు.`;
        speechText = `దయచేసి ${navigation.departmentName}, ${floorStr}, రూమ్ నెం ${navigation.room} ని సందర్శించండి.`;
      } else {
        textResponse = `Please visit ${navigation.departmentName}, ${floorStr}, Room ${navigation.room} (${navigation.wing}). Estimated walk time is approximately ${navigation.estimatedWalkTimeMinutes} minute(s).`;
        speechText = textResponse;
      }
    } else if (ragContext?.results && ragContext.results.length > 0) {
      const topResult = ragContext.results[0];
      if (topResult.type === 'faq') {
        textResponse =
          (language === 'ta' && topResult.tamilAnswer) ||
          (language === 'hi' && topResult.hindiAnswer) ||
          (language === 'te' && topResult.teluguAnswer) ||
          topResult.answer;
      } else {
        textResponse = topResult.content;
      }
      speechText = textResponse;
    } else {
      if (language === 'ta') {
        textResponse = 'வணக்கம்! நான் உங்கள் கார்டியன்ஐ (GuardianEye) மருத்துவ வழிகாட்டி. நீங்கள் செல்ல வேண்டிய துறை அல்லது மருத்துவ விளக்கத்திற்கு என்னிடம் கேளுங்கள்.';
      } else if (language === 'hi') {
        textResponse = 'नमस्ते! मैं आपका गार्डियनआई सहायक हूं। अस्पताल नेविगेशन या मेडिकल रिपोर्ट समझने के लिए मुझसे पूछें।';
      } else if (language === 'te') {
        textResponse = 'నమస్కారం! నేను మీ గార్డియన్‌ఐ అసిస్టెంట్‌ని. హాస్పిటల్ నావిగేషన్ లేదా మెడికల్ రిపోర్ట్ అర్థం చేసుకోవడానికి నన్ను అడగండి.';
      } else {
        textResponse = 'Hello! I am your GuardianEye Hospital Navigation & Care Assistant. How can I guide you today?';
      }
      speechText = textResponse;
    }

    return {
      ...state,
      finalResponse: {
        text: textResponse,
        speechText,
        language,
        intent,
        confidence: state.intentConfidence || 0.9,
        navigation: navigation || null,
        medicalSimplification: medicalSimplification || null,
        careJourney: careJourney || null,
        ragSources: (ragContext?.results || []).map((r) => ({
          type: r.type,
          name: r.name || r.id,
          score: r.score
        }))
      }
    };
  }
}
