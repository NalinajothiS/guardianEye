export const TRANSLATIONS = {
  en: {
    appName: "GuardianEye",
    tagline: "Guiding Every Patient Through Healthcare, Intelligently.",
    nav: {
      patientPortal: "Patient AI Assistant",
      hospitalOps: "Hospital Operations",
      medicalSimplifier: "Medical Simplifier",
      careJourney: "Care Journey",
      fhirExplorer: "FHIR R4 Inspector",
      hospitalMap: "Live Navigation Map"
    },
    chat: {
      title: "AI Patient Navigation Assistant",
      placeholder: "Ask where to go, simplify medical terms, or track your visit...",
      send: "Send",
      speak: "Speak",
      listening: "Listening...",
      stopListening: "Stop",
      quickPrompts: [
        "I need to see a heart specialist.",
        "Where should I go for my blood test?",
        "Explain: Hypertension with elevated systolic BP",
        "Generate my cardiac care journey",
        "Wheelchair accessible route to Radiology"
      ],
      ragVerified: "Verified via Hospital Knowledge Base (RAG)",
      confidence: "Confidence",
      suggestedNext: "Suggested Next Actions:"
    },
    simplifier: {
      title: "Medical Language Simplifier",
      subtitle: "Convert complex clinical doctor notes and diagnostic jargon into easy-to-understand plain language.",
      inputLabel: "Enter Medical Term or Doctor's Note:",
      outputLabel: "Patient-Friendly Explanation:",
      buttonText: "Simplify Terminology",
      sampleRecords: "Click a sample clinical note to test:",
      samples: [
        { label: "Hypertension Report", text: "Hypertension with elevated systolic blood pressure." },
        { label: "Cardiology Referral", text: "Follow-up with cardiology for arrhythmia evaluation." },
        { label: "MRI Spine Findings", text: "Lumbar spine disc herniation with radiculopathy." },
        { label: "Kidney Profile", text: "Renal insufficiency with elevated serum creatinine." }
      ]
    },
    journey: {
      title: "Personalized Care Journey Pathway",
      subtitle: "Visual step-by-step guidance from registration to consultation, diagnostics, and follow-up.",
      generateBtn: "Generate Pathway",
      inputPlaceholder: "Enter reason for visit or referral (e.g. Referred for cardiac evaluation)",
      steps: "Care Steps",
      estimatedDuration: "Estimated Visit Time"
    },
    accessibility: {
      title: "Accessibility Modes",
      standard: "Standard",
      wheelchair: "Wheelchair (Ramps & Lifts)",
      blind: "Low Vision (Voice Guided)",
      deaf: "Hard of Hearing (Visual Haptics)",
      elderly: "Elderly Mode (Large Text & Easy Paths)",
      highContrast: "High Contrast",
      largeText: "Large Font"
    },
    hospitalOps: {
      title: "Hospital Operations Command Center",
      subtitle: "Real-time patient flow, referral triage, missed follow-ups, and AI operational insights.",
      todayPatients: "Today's Patients",
      activeNavigation: "Active Navigation Requests",
      pendingReferrals: "Pending Clinic Referrals",
      missedFollowUps: "Missed Follow-Ups",
      aiInsightsTitle: "AI Operational Intelligence",
      patientQueueTab: "Live Patient Queue",
      referralTriageTab: "Referral Triage",
      missedFollowUpTab: "Overdue Recalls",
      analyticsTab: "Hospital Analytics"
    }
  },
  ta: {
    appName: "கார்டியன்ஐ (GuardianEye)",
    tagline: "ஒவ்வொரு நோயாளியையும் புத்திசாலித்தனமாக வழிநடத்துகிறது.",
    nav: {
      patientPortal: "நோயாளி AI உதவியாளர்",
      hospitalOps: "மருத்துவமனை செயல்பாடுகள்",
      medicalSimplifier: "மருத்துவ சொல் விளக்கம்",
      careJourney: "பராமரிப்பு வழித்தடம்",
      fhirExplorer: "FHIR தரவு ஆய்வாளர்",
      hospitalMap: "நேரலை வரைபடம்"
    },
    chat: {
      title: "AI நோயாளி வழிகாட்டுதல் உதவியாளர்",
      placeholder: "எங்கு செல்ல வேண்டும் என்று கேளுங்கள் அல்லது மருத்துவ அறிக்கையை அறியவும்...",
      send: "அனுப்பு",
      speak: "பேசவும்",
      listening: "கேட்கிறது...",
      stopListening: "நிறுத்து",
      quickPrompts: [
        "எனக்கு இதய மருத்துவரை பார்க்க வேண்டும்",
        "எனது இரத்த பரிசோதனை எங்கு செய்ய வேண்டும்?",
        "விளக்குக: உயர் இரத்த அழுத்தம் (Hypertension)",
        "எனது இதய பராமரிப்பு வழித்தடத்தை உருவாக்குங்கள்",
        "ரேடியாலஜிக்கு சக்கர நாற்காலி பாதை"
      ],
      ragVerified: "மருத்துவமனை தரவுத்தளத்தால் சரிபார்க்கப்பட்டது (RAG)",
      confidence: "நம்பகத்தன்மை",
      suggestedNext: "அடுத்த பரிந்துரைக்கப்பட்ட படிகள்:"
    },
    simplifier: {
      title: "மருத்துவ மொழி எளிதாக்கி",
      subtitle: "கடினமான மருத்துவச் சொற்களை எளிமையான தமிழில் புரிந்து கொள்ளுங்கள்.",
      inputLabel: "மருத்துவ குறிப்பு அல்லது நோயறிதலை உள்ளிடவும்:",
      outputLabel: "எளிய விளக்கம்:",
      buttonText: "சொல்லை எளிதாக்கு",
      sampleRecords: "மாதிரி மருத்துவ குறிப்புகளை தேர்ந்தெடுக்கவும்:",
      samples: [
        { label: "இரத்த அழுத்த அறிக்கை", text: "Hypertension with elevated systolic blood pressure." },
        { label: "இதய ஆலோசனை", text: "Follow-up with cardiology for arrhythmia evaluation." },
        { label: "முதுகுத்தண்டு MRI", text: "Lumbar spine disc herniation with radiculopathy." },
        { label: "சிறுநீரக அறிக்கை", text: "Renal insufficiency with elevated serum creatinine." }
      ]
    },
    journey: {
      title: "தனிப்பயனாக்கப்பட்ட பராமரிப்பு வழித்தடம்",
      subtitle: "பதிவு முதல் மருத்துவ ஆலோசனை, ஆய்வகம் மற்றும் பின்தொடர் சந்திப்பு வரையிலான நேரடி வழிகாட்டுதல்.",
      generateBtn: "வழித்தடத்தை உருவாக்கு",
      inputPlaceholder: "வருகைக்கான காரணத்தை உள்ளிடவும் (எ.கா. இதய பரிசோதனை பரிந்துரை)",
      steps: "பராமரிப்பு நிலைகள்",
      estimatedDuration: "மதிப்பிடப்பட்ட நேரம்"
    },
    accessibility: {
      title: "அணுகல்தன்மை முறைகள்",
      standard: "வழக்கமான முறை",
      wheelchair: "சக்கர நாற்காலி (சாய்தளம் & லிப்ட்)",
      blind: "பார்வைக் குறைபாடு (குரல் வழிகாட்டுதல்)",
      deaf: "செவித்திறன் குறைபாடு (காட்சி வழிகாட்டுதல்)",
      elderly: "முதியோர் முறை (பெரிய எழுத்து & எளிய பாதை)",
      highContrast: "உயர் மாறுபாடு (High Contrast)",
      largeText: "பெரிய எழுத்துக்கள்"
    },
    hospitalOps: {
      title: "மருத்துவமனை செயல்பாட்டு கட்டளை மையம்",
      subtitle: "நேரலை நோயாளி வரிசை, பரிந்துரை மேலாண்மை மற்றும் AI நுண்ணறிவு.",
      todayPatients: "இன்றைய நோயாளிகள்",
      activeNavigation: "நேரலை வழிகாட்டல் கோரிக்கைகள்",
      pendingReferrals: "நிலுவையிலுள்ள பரிந்துரைகள்",
      missedFollowUps: "தவறவிட்ட பின்தொடர்வுகள்",
      aiInsightsTitle: "AI செயல்பாட்டு நுண்ணறிவு",
      patientQueueTab: "நேரலை நோயாளி வரிசை",
      referralTriageTab: "பரிந்துரை மேலாண்மை",
      missedFollowUpTab: "மீட்டழைப்பு எச்சரிக்கைகள்",
      analyticsTab: "புள்ளிவிவரங்கள்"
    }
  },
  hi: {
    appName: "गार्डियनआई (GuardianEye)",
    tagline: "हर मरीज का बुद्धिमानी से मार्गदर्शन।",
    nav: {
      patientPortal: "मरीज AI सहायक",
      hospitalOps: "अस्पताल संचालन",
      medicalSimplifier: "चिकित्सा भाषा अनुवाद",
      careJourney: "केयर जर्नी",
      fhirExplorer: "FHIR R4 इंस्पेक्टर",
      hospitalMap: "लाइव नेविगेशन मैप"
    },
    chat: {
      title: "AI मरीज नेविगेशन सहायक",
      placeholder: "पूछें कि कहां जाना है, मेडिकल टर्म समझें या अपॉइंटमेंट ट्रैक करें...",
      send: "भेजें",
      speak: "बोलें",
      listening: "सुन रहे हैं...",
      stopListening: "रोकें",
      quickPrompts: [
        "मुझे दिल के डॉक्टर को देखना है।",
        "मुझे अपने खून की जांच कहां करानी चाहिए?",
        "समझाएं: Hypertension with elevated systolic BP",
        "मेरी कार्डियक केयर जर्नी बनाएं",
        "रेडियोलॉजी के लिए व्हीलचेयर का रास्ता"
      ],
      ragVerified: "अस्पताल डेटाबेस द्वारा सत्यापित (RAG)",
      confidence: "विश्वसनीयता",
      suggestedNext: "सुझाए गए अगले कदम:"
    },
    simplifier: {
      title: "चिकित्सा शब्दावली सरल बनाएं",
      subtitle: "जटिल डॉक्टर नोट्स और जांच रिपोर्ट को सरल हिंदी में समझें।",
      inputLabel: "डॉक्टर का नोट या मेडिकल टर्म लिखें:",
      outputLabel: "सरल भाषा में व्याख्या:",
      buttonText: "सरल करें",
      sampleRecords: "नमूना नोट चुनें:",
      samples: [
        { label: "हाई ब्लड प्रेशर", text: "Hypertension with elevated systolic blood pressure." },
        { label: "दिल की धड़कन जांच", text: "Follow-up with cardiology for arrhythmia evaluation." },
        { label: "रीढ़ की हड्डी MRI", text: "Lumbar spine disc herniation with radiculopathy." },
        { label: "किडनी रिपोर्ट", text: "Renal insufficiency with elevated serum creatinine." }
      ]
    },
    journey: {
      title: "व्यक्तिगत केयर जर्नी",
      subtitle: "पंजीकरण से लेकर डॉक्टर परामर्श, लैब टेस्ट और फॉलो-अप तक का विजुअल मैप।",
      generateBtn: "केयर जर्नी बनाएं",
      inputPlaceholder: "आने का कारण लिखें (उदा. कार्डियक जांच के लिए भेजा गया)",
      steps: "चरण",
      estimatedDuration: "अनुमानित समय"
    },
    accessibility: {
      title: "सुलभता विकल्प (Accessibility)",
      standard: "मानक (Standard)",
      wheelchair: "व्हीलचेयर (रैंप और लिफ्ट)",
      blind: "दृष्टिबाधित (आवाज मार्गदर्शन)",
      deaf: "श्रवण बाधित (दृश्य मार्गदर्शन)",
      elderly: "बुजुर्ग मोड (बड़े अक्षर और आसान रास्ता)",
      highContrast: "हाई कंट्रास्ट",
      largeText: "बड़े अक्षर"
    },
    hospitalOps: {
      title: "अस्पताल संचालन कमांड सेंटर",
      subtitle: "रीयल-टाइम मरीज प्रवाह, रेफरल प्राथमिकता और AI अंतर्दृष्टि।",
      todayPatients: "आज के मरीज",
      activeNavigation: "सक्रिय नेविगेशन अनुरोध",
      pendingReferrals: "लंबित रेफरल",
      missedFollowUps: "छूटे हुए फॉलो-अप",
      aiInsightsTitle: "AI परिचालन अंतर्दृष्टि",
      patientQueueTab: "लाइव मरीज कतार",
      referralTriageTab: "रेफरल ट्रायज",
      missedFollowUpTab: "फॉलो-अप अलर्ट",
      analyticsTab: "एनालिटिक्स"
    }
  },
  te: {
    appName: "గార్డియన్‌ఐ (GuardianEye)",
    tagline: "ప్రతి రోగిని సరైన మార్గంలో నడిపించే తెలివైన వ్యవస్థ.",
    nav: {
      patientPortal: "పేషెంట్ AI అసిస్టెంట్",
      hospitalOps: "హాస్పిటల్ ఆపరేషన్స్",
      medicalSimplifier: "వైద్య పదాల వివరణ",
      careJourney: "కేర్ జర్నీ",
      fhirExplorer: "FHIR R4 ఇన్‌స్పెక్టర్",
      hospitalMap: "లైవ్ నావిగేషన్ మ్యాప్"
    },
    chat: {
      title: "AI పేషెంట్ నావిగేషన్ అసిస్టెంట్",
      placeholder: "ఎక్కడికి వెళ్లాలో అడగండి లేదా మెడికల్ రిపోర్ట్ వివరాలు తెలుసుకోండి...",
      send: "పంపు",
      speak: "మాట్లాడండి",
      listening: "వింటున్నాము...",
      stopListening: "ఆపు",
      quickPrompts: [
        "నాకు గుండె నిపుణుడిని కలవాలి.",
        "రక్త పరీక్ష ఎక్కడ చేయించుకోవాలి?",
        "వివరించండి: Hypertension with elevated systolic BP",
        "నా కార్డియాక్ కేర్ జర్నీ రూపొందించండి",
        "రేడియాలజీకి వీల్‌చైర్ మార్గం"
      ],
      ragVerified: "హాస్పిటల్ డేటాబేస్ ద్వారా ధృవీకరించబడింది (RAG)",
      confidence: "విశ్వసనీయత",
      suggestedNext: "సూచించబడిన తదుపరి దశలు:"
    },
    simplifier: {
      title: "వైద్య భాష సరళీకరణ",
      subtitle: "క్లిష్టమైన మెడికల్ రిపోర్టులు మరియు డాక్టర్ నోట్లను సరళమైన తెలుగులో అర్థం చేసుకోండి.",
      inputLabel: "మెడికల్ నోట్ లేదా పదాన్ని నమోదు చేయండి:",
      outputLabel: "సులభమైన వివరణ:",
      buttonText: "వివరించండి",
      sampleRecords: "నమూనా మెడికల్ నోట్స్:",
      samples: [
        { label: "రక్తపోటు రిపోర్ట్", text: "Hypertension with elevated systolic blood pressure." },
        { label: "గుండె తనిఖీ రిఫరల్", text: "Follow-up with cardiology for arrhythmia evaluation." },
        { label: "వెన్నెముక MRI", text: "Lumbar spine disc herniation with radiculopathy." },
        { label: "కిడ్నీ ప్రొఫైల్", text: "Renal insufficiency with elevated serum creatinine." }
      ]
    },
    journey: {
      title: "వ్యక్తిగత కేర్ జర్నీ మార్గం",
      subtitle: "రిజిస్ట్రేషన్ నుండి డాక్టర్ కన్సల్టేషన్, డయాగ్నోస్టిక్స్ మరియు ఫాలో-అప్ వరకు స్పష్టమైన మార్గం.",
      generateBtn: "జర్నీ రూపొందించు",
      inputPlaceholder: "కారణాన్ని నమోదు చేయండి (ఉదా. గుండె పరీక్ష రిఫరల్)",
      steps: "దశలు",
      estimatedDuration: "అంచనా సమయం"
    },
    accessibility: {
      title: "యాక్సెసిబిలిటీ ఎంపికలు",
      standard: "సాధారణ విధానం",
      wheelchair: "వీల్‌చైర్ (ర్యాంప్‌లు & లిఫ్ట్‌లు)",
      blind: "దృష్టి లోపం (వాయిస్ గైడెన్స్)",
      deaf: "వినికిడి లోపం (విజువల్ గైడెన్స్)",
      elderly: "వృద్ధుల మోడ్ (పెద్ద అక్షరాలు & సులువైన దారి)",
      highContrast: "హై కాంట్రాస్ట్",
      largeText: "పెద్ద అక్షరాలు"
    },
    hospitalOps: {
      title: "హాస్పిటల్ ఆపరేషన్స్ కమాండ్ సెంటర్",
      subtitle: "రియల్ టైమ్ పేషెంట్ క్యూ, రిఫరల్స్ మరియు AI అంతర్దృష్టులు.",
      todayPatients: "నేటి రోగులు",
      activeNavigation: "యాక్టివ్ నావిగేషన్ అభ్యర్థనలు",
      pendingReferrals: "పెండింగ్ రిఫరల్స్",
      missedFollowUps: "మిస్ అయిన ఫాలో-అప్‌లు",
      aiInsightsTitle: "AI ఆపరేషనల్ ఇంటెలిజెన్స్",
      patientQueueTab: "లైవ్ పేషెంట్ క్యూ",
      referralTriageTab: "రిఫరల్ ట్రయాజ్",
      missedFollowUpTab: "ఫాలో-అప్ అలర్ట్స్",
      analyticsTab: "విశ్లేషణలు"
    }
  }
};
