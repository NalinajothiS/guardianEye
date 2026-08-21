import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class VectorStore {
  constructor() {
    this.documents = [];
    this.vocab = new Map();
    this.idf = new Map();
    this.initialized = false;
    this.knowledgeBase = null;
  }

  async initialize() {
    if (this.initialized) return;

    try {
      const kbPath = path.join(__dirname, 'knowledgeBase.json');
      const rawData = fs.readFileSync(kbPath, 'utf8');
      this.knowledgeBase = JSON.parse(rawData);

      // Index departments
      this.knowledgeBase.departments.forEach((dept) => {
        const textContent = `Department: ${dept.name} (${dept.code}). Floor ${dept.floor}, Room ${dept.room}, Wing: ${dept.wing}. Synonyms: ${dept.synonyms.join(', ')}. Head: ${dept.headDoctor}. Services: ${dept.services.join(', ')}. Wait time: ${dept.waitTimeMinutes} mins. Wheelchair: ${dept.accessibility.wheelchairRoute}. Nearest Elevator: ${dept.accessibility.elevatorNearest}. Guidelines: ${dept.preparationGuidelines}`;
        this.addDocument({
          id: `dept_${dept.code}`,
          type: 'department',
          code: dept.code,
          name: dept.name,
          floor: dept.floor,
          room: dept.room,
          wing: dept.wing,
          waitTimeMinutes: dept.waitTimeMinutes,
          accessibility: dept.accessibility,
          services: dept.services,
          synonyms: dept.synonyms,
          content: textContent
        });
      });

      // Index FAQs
      this.knowledgeBase.faqs.forEach((faq, idx) => {
        this.addDocument({
          id: `faq_${idx}`,
          type: 'faq',
          question: faq.question,
          answer: faq.answer,
          tamilAnswer: faq.tamilAnswer,
          hindiAnswer: faq.hindiAnswer,
          teluguAnswer: faq.teluguAnswer,
          content: `FAQ: ${faq.question} Answer: ${faq.answer} ${faq.tamilAnswer || ''} ${faq.hindiAnswer || ''} ${faq.teluguAnswer || ''}`
        });
      });

      // Index Insurance
      this.addDocument({
        id: 'insurance_info',
        type: 'insurance',
        content: `Insurance & TPA: Empaneled providers include ${this.knowledgeBase.insuranceAndBilling.empaneledProviders.join(', ')}. TPA desk located at ${this.knowledgeBase.insuranceAndBilling.tpaDeskLocation}. ${this.knowledgeBase.insuranceAndBilling.cashlessClaimProcedure}`
      });

      // Index General Rules
      this.addDocument({
        id: 'general_rules',
        type: 'general',
        content: `Visiting Hours: ${this.knowledgeBase.generalHospitalRules.visitingHours}. Wi-Fi: ${this.knowledgeBase.generalHospitalRules.wifiNetwork}. Cafeteria: ${this.knowledgeBase.generalHospitalRules.cafeteriaLocation}. Help Desk: ${this.knowledgeBase.generalHospitalRules.helpDesk}`
      });

      this._buildEmbeddings();
      this.initialized = true;
      console.log(`[RAG VectorStore] Initialized successfully with ${this.documents.length} vector embeddings.`);
    } catch (err) {
      console.error('[RAG VectorStore] Initialization error:', err);
    }
  }

  addDocument(doc) {
    this.documents.push({
      ...doc,
      tokens: this._tokenize(doc.content)
    });
  }

  _tokenize(text) {
    if (!text) return [];
    return text
      .toLowerCase()
      .replace(/[\.,-\/#!$%\^&\*;:{}=\-_`~()?"']/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length > 1);
  }

  _buildEmbeddings() {
    const docCount = this.documents.length;
    const docFreq = new Map();

    // Compute document frequency
    this.documents.forEach((doc) => {
      const uniqueTokens = new Set(doc.tokens);
      uniqueTokens.forEach((tok) => {
        docFreq.set(tok, (docFreq.get(tok) || 0) + 1);
      });
    });

    // Compute IDF
    let index = 0;
    docFreq.forEach((count, tok) => {
      this.vocab.set(tok, index++);
      this.idf.set(tok, Math.log((docCount + 1) / (count + 1)) + 1);
    });

    // Compute vector for each document
    this.documents.forEach((doc) => {
      doc.vector = this._vectorize(doc.tokens);
    });
  }

  _vectorize(tokens) {
    const vec = new Float32Array(this.vocab.size);
    const termCounts = new Map();
    tokens.forEach((t) => termCounts.set(t, (termCounts.get(t) || 0) + 1));

    termCounts.forEach((count, token) => {
      const idx = this.vocab.get(token);
      if (idx !== undefined) {
        const tf = count / tokens.length;
        const idfVal = this.idf.get(token) || 1;
        vec[idx] = tf * idfVal;
      }
    });

    // Normalize
    let norm = 0;
    for (let i = 0; i < vec.length; i++) norm += vec[i] * vec[i];
    norm = Math.sqrt(norm);
    if (norm > 0) {
      for (let i = 0; i < vec.length; i++) vec[i] /= norm;
    }
    return vec;
  }

  _cosineSimilarity(vecA, vecB) {
    if (!vecA || !vecB) return 0;
    let dot = 0;
    for (let i = 0; i < vecA.length; i++) {
      dot += vecA[i] * vecB[i];
    }
    return dot;
  }

  async search(query, language = 'en', topK = 3) {
    if (!this.initialized) await this.initialize();

    const queryTokens = this._tokenize(query);
    const queryVec = this._vectorize(queryTokens);
    const lowerQuery = query.toLowerCase();

    const results = this.documents.map((doc) => {
      let score = this._cosineSimilarity(queryVec, doc.vector);

      // Exact synonym or keyword boost
      if (doc.synonyms) {
        for (const syn of doc.synonyms) {
          if (lowerQuery.includes(syn.toLowerCase())) {
            score += 0.45;
            break;
          }
        }
      }

      // Department name direct match boost
      if (doc.name && lowerQuery.includes(doc.name.toLowerCase())) {
        score += 0.5;
      }

      // Multi-lingual token matching (Tamil, Hindi, Telugu)
      if (doc.tamilAnswer && language === 'ta' && (lowerQuery.includes('இதய') || lowerQuery.includes('மருத்துவர்') || lowerQuery.includes('இரத்த'))) {
        score += 0.35;
      }
      if (doc.hindiAnswer && language === 'hi' && (lowerQuery.includes('दिल') || lowerQuery.includes('डॉक्टर') || lowerQuery.includes('खून'))) {
        score += 0.35;
      }
      if (doc.teluguAnswer && language === 'te' && (lowerQuery.includes('గుండె') || lowerQuery.includes('వైద్యుడు') || lowerQuery.includes('రక్త'))) {
        score += 0.35;
      }

      return {
        doc,
        score
      };
    });

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, topK).map((r) => ({
      score: Math.min(1.0, r.score),
      ...r.doc
    }));
  }

  getDepartmentByCode(code) {
    if (!this.knowledgeBase) return null;
    return this.knowledgeBase.departments.find((d) => d.code === code) || null;
  }

  getAllDepartments() {
    return this.knowledgeBase ? this.knowledgeBase.departments : [];
  }
}

export const vectorStore = new VectorStore();
