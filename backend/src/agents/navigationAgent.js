/**
 * Navigation Agent
 * Generates turn-by-turn hospital navigation instructions with accessibility awareness
 */

export class NavigationAgent {
  async run(state) {
    const { ragContext, routeCriteria, language = 'en' } = state;
    const dept = ragContext?.targetDepartment;

    if (!dept) {
      return {
        ...state,
        navigation: null
      };
    }

    const isWheelchair = routeCriteria?.mode === 'WHEELCHAIR' || routeCriteria?.avoidStairs;
    const isBlind = routeCriteria?.mode === 'BLIND';
    const isElderly = routeCriteria?.mode === 'ELDERLY';

    // Calculate walking time
    let walkTimeSeconds = 60 + (dept.floor || 0) * 45;
    if (isWheelchair) walkTimeSeconds += 30; // elevator boarding
    if (isElderly) walkTimeSeconds += 60; // slower pace + rest stop

    const estimatedWalkTimeMinutes = Math.max(1, Math.ceil(walkTimeSeconds / 60));

    // Turn-by-turn waypoints
    const waypoints = [];

    // Step 1: Start at Main Lobby
    waypoints.push({
      step: 1,
      instruction: {
        en: 'Start at the Main Hospital Lobby on Ground Floor.',
        ta: 'தரைத்தளத்தில் உள்ள பிரதான மருத்துவமனை நுழைவு வாயிலிலிருந்து தொடங்குங்கள்.',
        hi: 'ग्राउंड फ्लोर पर मुख्य अस्पताल लॉबी से शुरुआत करें।',
        te: 'గ్రౌండ్ ఫ్లోర్‌లోని ప్రధాన హాస్పిటల్ లాబీ నుండి ప్రారంభించండి.'
      },
      icon: 'map-pin',
      floor: 0,
      landmark: 'Main Reception & Help Desk'
    });

    // Step 2: Floor Transition
    if (dept.floor === 0) {
      waypoints.push({
        step: 2,
        instruction: {
          en: `Proceed straight through the Central Corridor past the Pharmacy (Room G-110).`,
          ta: `மருந்தகத்தை (Room G-110) கடந்து மத்திய தாழ்வாரம் வழியாக நேராக செல்லவும்.`,
          hi: `फार्मेसी (Room G-110) को पार करते हुए सेंट्रल कॉरिडोर से सीधे आगे बढ़ें।`,
          te: `ఫార్మసీ (రూమ్ G-110) దాటి సెంట్రల్ కారిడార్ గుండా నేరుగా వెళ్ళండి.`
        },
        icon: 'footprints',
        floor: 0,
        landmark: 'Pharmacy & Billing Counter'
      });
    } else {
      const elevatorChoice = dept.accessibility?.elevatorNearest || 'Elevator Bank A';
      waypoints.push({
        step: 2,
        instruction: {
          en: isWheelchair || isElderly
            ? `Take ${elevatorChoice} directly to Floor ${dept.floor}. (Step-free ramp access enabled).`
            : `Take ${elevatorChoice} or the adjacent wide stairs to Floor ${dept.floor}.`,
          ta: `${elevatorChoice} வழியாக ${dept.floor}-வது மாடிக்கு செல்லவும் (படி இல்லாத சாய்தள வசதி உள்ளது).`,
          hi: `${elevatorChoice} से सीधे ${dept.floor} मंजिल पर जाएं (व्हीलचेयर रैंप उपलब्ध है)।`,
          te: `${elevatorChoice} ద్వారా ${dept.floor}వ అంతస్తుకు వెళ్లండి (మెట్లు లేని ర్యాంప్ అందుబాటులో ఉంది).`
        },
        icon: 'elevator',
        floor: dept.floor,
        landmark: elevatorChoice
      });
    }

    // Step 3: Corridor & Room Arrival
    waypoints.push({
      step: 3,
      instruction: {
        en: `Exit into ${dept.wing}, proceed 25 meters. Room ${dept.room} (${dept.name}) is on your right.`,
        ta: `${dept.wing} பகுதிக்குள் நுழைந்து 25 மீட்டர்கள் செல்லவும். அறை ${dept.room} (${dept.name}) உங்கள் வலதுபுறம் உள்ளது.`,
        hi: `${dept.wing} में निकलें और 25 मीटर आगे बढ़ें। कमरा ${dept.room} (${dept.name}) आपके दाईं ओर है।`,
        te: `${dept.wing} లోకి వెళ్లి 25 మీటర్లు నడవండి. రూమ్ ${dept.room} (${dept.name}) మీ కుడి వైపున ఉంది.`
      },
      icon: 'door-open',
      floor: dept.floor,
      landmark: `Room ${dept.room}`
    });

    const accessibilityRouteSummary = isWheelchair
      ? `Step-Free Accessible Route: Main Lobby Ramp → Elevator Bank A → Wide Hallway → Room ${dept.room}. Automated door access available.`
      : isBlind
      ? `Acoustic & Tactile Route: Tactile floor guidance strip connects Lobby to Elevator A. Voice beacon active at Room ${dept.room}.`
      : `Standard Route: Lobby → Elevator/Stairs → Floor ${dept.floor} ${dept.wing} → Room ${dept.room}.`;

    return {
      ...state,
      navigation: {
        departmentCode: dept.code,
        departmentName: dept.name,
        floor: dept.floor,
        floorDisplay: dept.floor === 0 ? 'Ground Floor' : `Floor ${dept.floor}`,
        room: dept.room,
        wing: dept.wing,
        headDoctor: dept.headDoctor,
        waitTimeMinutes: dept.waitTimeMinutes,
        estimatedWalkTimeMinutes,
        isWheelchairAccessible: dept.accessibility?.tactilePath !== false,
        accessibilityRoute: accessibilityRouteSummary,
        waypoints,
        nearestElevator: dept.accessibility?.elevatorNearest || 'Elevator Bank A'
      }
    };
  }
}
