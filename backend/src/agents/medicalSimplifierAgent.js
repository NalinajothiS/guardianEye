/**
 * Medical Language Simplifier Agent
 * Transforms complex clinical terminology into clear, compassionate, patient-friendly explanations.
 * SAFETY RULES: NEVER diagnose, NEVER prescribe treatments.
 */

export const MEDICAL_DICTIONARY = [
  {
    pattern: /hypertension\s+with\s+elevated\s+systolic\s+blood\s+pressure/i,
    en: 'Your blood pressure reading is higher than normal and should be monitored by your doctor.',
    ta: 'உங்கள் இரத்த அழுத்தம் சாதாரண அளவை விட அதிகமாக உள்ளது, இதனை மருத்துவரிடம் காண்பித்து கண்காணிக்க வேண்டும்.',
    hi: 'आपका रक्तचाप (Blood Pressure) सामान्य से अधिक है और इसे डॉक्टर द्वारा जांचा जाना चाहिए।',
    te: 'మీ రక్తపోటు సాధారణం కంటే ఎక్కువగా ఉంది మరియు వైద్యుని పర్యవేక్షణ అవసరం.'
  },
  {
    pattern: /follow-up\s+with\s+cardiology\s+for\s+arrhythmia\s+evaluation/i,
    en: 'Please visit a heart specialist to check an irregular heartbeat.',
    ta: 'ஒழுங்கற்ற இதயத்துடிப்பை பரிசோதிக்க இதய நோய் மருத்துவரை அணுகவும்.',
    hi: 'अनियमित दिल की धड़कन की जांच के लिए कृपया हृदय रोग विशेषज्ञ से मिलें।',
    te: 'క్రమరహిత గుండె కొట్టుకోవడాన్ని పరీక్షించడానికి దయచేసి గుండె నిపుణుడిని సంప్రదించండి.'
  },
  {
    pattern: /hyperglycemia|elevated\s+hba1c/i,
    en: 'Your blood sugar levels are higher than usual, which indicates the need for dietary review and blood sugar management.',
    ta: 'உங்கள் இரத்த சர்க்கரை அளவு வழக்கத்தை விட அதிகமாக உள்ளது, இதனை உணவு கட்டுப்பாடு மற்றும் மருத்துவ ஆலோசனையுடன் நிர்வகிக்க வேண்டும்.',
    hi: 'आपके खून में शुगर का स्तर बढ़ा हुआ है, जिसके लिए डॉक्टर से सलाह और खान-पान में सुधार जरूरी है।',
    te: 'మీ రక్తంలో చక్కెర స్థాయి సాధారణం కంటే ఎక్కువగా ఉంది, ఆహార నియమాలు పాటించాలి.'
  },
  {
    pattern: /lumbar\s+spine\s+disc\s+herniation\s+with\s+radiculopathy/i,
    en: 'A spinal disc in your lower back is pressing on a nerve, which can cause back ache or leg tingling.',
    ta: 'உங்கள் கீழ் முதுகில் உள்ள தண்டுவட சவ்வு நரம்பை அழுத்துவதால் முதுகு வலி அல்லது கால் மரத்துப்போதல் ஏற்படலாம்.',
    hi: 'आपकी निचली पीठ में एक डिस्क नस पर दबाव डाल रही है, जिससे पीठ में दर्द या पैरों में झनझनाहट हो सकती है।',
    te: 'మీ నడుము భాగంలో డిస్క్ నరంపై ఒత్తిడి కలిగించడం వల్ల వెన్నునొప్పి రావచ్చు.'
  },
  {
    pattern: /osteopenia|reduced\s+bone\s+mineral\s+density/i,
    en: 'Your bone density is slightly lower than normal, meaning your bones may need extra calcium, vitamin D, and gentle exercise.',
    ta: 'உங்கள் எலும்பின் அடர்த்தி வழக்கத்தை விட சற்று குறைவாக உள்ளது, கால்சியம் மற்றும் வைட்டமின் டி சத்து தேவைப்படலாம்.',
    hi: 'आपकी हड्डियों का घनत्व सामान्य से थोड़ा कम है, इसलिए कैल्शियम और विटामिन डी की आवश्यकता हो सकती है।',
    te: 'మీ ఎముకల సాంద్రత కొద్దిగా తగ్గింది, కాల్షియం మరియు విటమిన్ డి తీసుకోవడం మంచిది.'
  },
  {
    pattern: /renal\s+insufficiency|elevated\s+serum\s+creatinine/i,
    en: 'Your kidneys are filtering waste slightly more slowly than normal and need further review by a kidney doctor.',
    ta: 'உங்கள் சிறுநீரகங்கள் கழிவுகளை சற்று மெதுவாக வடிகட்டுகின்றன, இதனை சிறுநீரக மருத்துவரிடம் பரிசோதிக்க வேண்டும்.',
    hi: 'आपकी किडनी सामान्य से थोड़ी धीमी गति से काम कर रही है, जिसके लिए गुर्दा रोग विशेषज्ञ से जांच आवश्यक है।',
    te: 'మీ మూత్రపిండాలు వ్యర్థాలను ఫిల్టర్ చేయడంలో కాస్త ఆలస్యం చేస్తున్నాయి, డాక్టర్‌ని సంప్రదించండి.'
  }
];

export class MedicalSimplifierAgent {
  async run(state) {
    const { query, language = 'en', intent } = state;
    const text = (query || '').trim();

    let simplifiedText = '';
    let foundMatch = false;

    // Scan dictionary for exact or regex matches
    for (const entry of MEDICAL_DICTIONARY) {
      if (entry.pattern.test(text)) {
        simplifiedText = entry[language] || entry.en;
        foundMatch = true;
        break;
      }
    }

    if (!foundMatch) {
      // General medical terminology simplifier logic
      let simplified = text
        .replace(/hypertension/gi, 'high blood pressure')
        .replace(/hypotension/gi, 'low blood pressure')
        .replace(/tachycardia/gi, 'rapid heart rate')
        .replace(/bradycardia/gi, 'slow heart rate')
        .replace(/dyspnea/gi, 'shortness of breath')
        .replace(/edema/gi, 'swelling from fluid')
        .replace(/myocardial infarction/gi, 'heart attack')
        .replace(/cerebrovascular accident/gi, 'stroke')
        .replace(/hyperglycemia/gi, 'high blood sugar')
        .replace(/hypoglycemia/gi, 'low blood sugar')
        .replace(/benign/gi, 'non-cancerous')
        .replace(/malignant/gi, 'cancerous')
        .replace(/febrile/gi, 'having a fever')
        .replace(/analgesic/gi, 'pain-relief medicine')
        .replace(/phlebotomy/gi, 'routine blood sample collection');

      if (language === 'ta') {
        simplifiedText = `மருத்துவ விளக்கம்: "${simplified}" - இது மருத்துவ கலைச்சொற்கள் இல்லாத எளிய விளக்கம். உங்கள் மருத்துவருடன் ஆலோசனை பெறவும்.`;
      } else if (language === 'hi') {
        simplifiedText = `सरल चिकित्सा विवरण: "${simplified}" - यह सामान्य भाषा में विवरण है। कृपया उपचार के लिए अपने डॉक्टर से परामर्श लें।`;
      } else if (language === 'te') {
        simplifiedText = `సరళమైన వైద్య వివరణ: "${simplified}" - ఇది సులభమైన వివరణ. దయచేసి చికిత్స కోసం వైద్యుడిని సంప్రదించండి.`;
      } else {
        simplifiedText = `Plain-Language Summary: "${simplified}" (Note: This is an educational simplification to help you understand your records. Always review treatment choices directly with your physician.)`;
      }
    }

    const disclaimer = {
      en: 'GuardianEye provides medical language simplification for informational clarity only. We do not diagnose conditions or prescribe medications.',
      ta: 'கார்டியன்ஐ (GuardianEye) மருத்துவ புரிதலுக்காக மட்டுமே தகவல்களை எளிதாக்குகிறது. இது நோய் கண்டறிதல் அல்லது மருந்து பரிந்துரை அல்ல.',
      hi: 'गार्डियनआई केवल सूचना की स्पष्टता के लिए भाषा को सरल बनाता है। यह कोई चिकित्सीय निदान या नुस्खा नहीं है।',
      te: 'గార్డియన్‌ఐ సమాచార స్పష్టత కొరకు మాత్రమే వివరిస్తుంది. ఇది వ్యాధి నిర్ధారణ లేదా ఔషధ సూచన కాదు.'
    };

    return {
      ...state,
      medicalSimplification: {
        originalText: text,
        simplifiedText,
        language,
        disclaimer: disclaimer[language] || disclaimer.en
      }
    };
  }
}
