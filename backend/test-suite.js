/**
 * GuardianEye Automated End-to-End Validation Suite
 */

const BASE_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('🧪 Starting GuardianEye Healthcare Platform Test Suite...\n');
  let passed = 0;
  let total = 0;

  async function test(name, fn) {
    total++;
    try {
      await fn();
      console.log(`✅ [PASS] ${name}`);
      passed++;
    } catch (err) {
      console.error(`❌ [FAIL] ${name}:`, err.message);
    }
  }

  // 1. Health Check
  await test('GET /api/health - RAG Knowledge Store Online', async () => {
    const res = await fetch(`${BASE_URL}/health`);
    const data = await res.json();
    if (data.status !== 'online' || !data.ragStore.initialized) {
      throw new Error(`RAG Store not initialized: ${JSON.stringify(data)}`);
    }
  });

  // 2. Multilingual Voice / Chat Flow (Tamil Query)
  await test('POST /api/chat - Tamil Cardiology Navigation Flow ("எனக்கு இதய மருத்துவரை பார்க்க வேண்டும்")', async () => {
    const res = await fetch(`${BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: 'எனக்கு இதய மருத்துவரை பார்க்க வேண்டும்',
        language: 'ta',
        accessibilityMode: 'STANDARD'
      })
    });
    const json = await res.json();
    if (!json.success || !json.data.navigation) {
      throw new Error(`Invalid chat response: ${JSON.stringify(json)}`);
    }
    const nav = json.data.navigation;
    if (nav.departmentCode !== 'CARD' || nav.room !== '214' || nav.floor !== 2) {
      throw new Error(`Expected Cardiology Room 214 on Floor 2, got ${nav.departmentCode} Room ${nav.room}`);
    }
    console.log(`   ↳ AI Response in Tamil: "${json.data.text.substring(0, 60)}..."`);
    console.log(`   ↳ Destination: ${nav.departmentName}, Floor: ${nav.floorDisplay}, Room: ${nav.room}, Walk Time: ~${nav.estimatedWalkTimeMinutes} mins`);
  });

  // 3. Multilingual Blood Test (Hindi Query)
  await test('POST /api/chat - Hindi Lab Query ("मुझे अपने खून की जांच कहां करानी चाहिए?")', async () => {
    const res = await fetch(`${BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: 'मुझे अपने खून की जांच कहां करानी चाहिए?',
        language: 'hi',
        accessibilityMode: 'WHEELCHAIR'
      })
    });
    const json = await res.json();
    if (!json.success || !json.data.navigation) {
      throw new Error(`Invalid response: ${JSON.stringify(json)}`);
    }
    const nav = json.data.navigation;
    if (nav.departmentCode !== 'LAB' || nav.room !== '108') {
      throw new Error(`Expected Pathology Lab Room 108, got ${nav.departmentCode} Room ${nav.room}`);
    }
    console.log(`   ↳ AI Response in Hindi: "${json.data.text.substring(0, 60)}..."`);
  });

  // 4. Medical Language Simplifier
  await test('POST /api/simplify - Medical Terminology Simplification & Guardrail Check', async () => {
    const res = await fetch(`${BASE_URL}/simplify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        medicalText: 'Hypertension with elevated systolic blood pressure.',
        language: 'en'
      })
    });
    const json = await res.json();
    if (!json.success || !json.data.simplifiedText) {
      throw new Error(`Simplifier failed: ${JSON.stringify(json)}`);
    }
    console.log(`   ↳ Original: "Hypertension with elevated systolic blood pressure."`);
    console.log(`   ↳ Simplified: "${json.data.simplifiedText}"`);
    console.log(`   ↳ Safety Disclaimer: "${json.data.disclaimer.substring(0, 50)}..."`);
  });

  // 5. Care Journey Generator
  await test('POST /api/care-journey - Cardiac Referral Pathway Generation', async () => {
    const res = await fetch(`${BASE_URL}/care-journey`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        referralText: 'I was referred for a cardiac evaluation.',
        language: 'en'
      })
    });
    const json = await res.json();
    if (!json.success || !json.data.steps || json.data.steps.length < 4) {
      throw new Error(`Invalid care journey generated: ${JSON.stringify(json)}`);
    }
    console.log(`   ↳ Pathway Title: "${json.data.title}" (${json.data.steps.length} sequential steps, ~${json.data.estimatedTotalTimeMinutes} mins)`);
  });

  // 6. Navigation Route & Accessibility Waypoints
  await test('POST /api/navigation/route - Wheelchair Step-Free Navigation', async () => {
    const res = await fetch(`${BASE_URL}/navigation/route`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        departmentCode: 'RAD',
        accessibilityMode: 'WHEELCHAIR'
      })
    });
    const json = await res.json();
    if (!json.success || !json.data.waypoints) {
      throw new Error(`Route calculation failed: ${JSON.stringify(json)}`);
    }
    console.log(`   ↳ Wheelchair Route: "${json.data.accessibilityRoute}"`);
  });

  // 7. HL7 FHIR R4 Patient & Bundle
  await test('GET /api/fhir/patient/p-101 - FHIR R4 Patient Resource', async () => {
    const res = await fetch(`${BASE_URL}/fhir/patient/p-101`);
    const patient = await res.json();
    if (patient.resourceType !== 'Patient' || patient.id !== 'p-101') {
      throw new Error(`Invalid FHIR Patient: ${JSON.stringify(patient)}`);
    }
    console.log(`   ↳ FHIR Patient: ${patient.name[0].text} (MRN: ${patient.identifier[0].value}, Lang: ${patient.communication[0].language.coding[0].display})`);
  });

  await test('GET /api/fhir/bundle - SMART-on-FHIR Searchset Bundle', async () => {
    const res = await fetch(`${BASE_URL}/fhir/bundle`);
    const bundle = await res.json();
    if (bundle.resourceType !== 'Bundle' || !bundle.entry || bundle.entry.length === 0) {
      throw new Error(`Invalid FHIR Bundle: ${JSON.stringify(bundle)}`);
    }
    console.log(`   ↳ Total FHIR Resources in Bundle: ${bundle.total}`);
  });

  // 8. Hospital Operations Analytics & Live Queue
  await test('GET /api/analytics - Hospital Operational Metrics & Recharts Datasets', async () => {
    const res = await fetch(`${BASE_URL}/analytics`);
    const json = await res.json();
    if (!json.success || !json.data.departmentTraffic || !json.data.languageDistribution) {
      throw new Error(`Analytics data missing: ${JSON.stringify(json)}`);
    }
    console.log(`   ↳ Total Patients: ${json.data.totalPatientsToday}, Active Navs: ${json.data.activeNavigationRequests}, Monitored Depts: ${json.data.departmentTraffic.length}`);
  });

  console.log(`\n======================================================`);
  console.log(`🎯 Test Summary: ${passed} / ${total} Tests Passed Successfully!`);
  console.log(`======================================================\n`);
}

runTests();
