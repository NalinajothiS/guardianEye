import { vectorStore } from '../rag/vectorStore.js';

export class RAGRetrievalAgent {
  async run(state) {
    const { query, language = 'en', intent } = state;

    // Search vector knowledge base
    const ragResults = await vectorStore.search(query, language, 3);
    const topMatch = ragResults[0] || null;

    let targetDepartment = null;

    if (topMatch && topMatch.type === 'department') {
      targetDepartment = topMatch;
    } else {
      // Fallback or secondary search specifically for department
      const allDepts = vectorStore.getAllDepartments();
      const lowerQuery = (query || '').toLowerCase();

      for (const dept of allDepts) {
        if (
          lowerQuery.includes(dept.code.toLowerCase()) ||
          lowerQuery.includes(dept.name.toLowerCase()) ||
          dept.synonyms.some((s) => lowerQuery.includes(s.toLowerCase()))
        ) {
          targetDepartment = dept;
          break;
        }
      }

      // Default to Cardiology if "heart" is mentioned, or Lab if "blood" is mentioned
      if (!targetDepartment) {
        if (lowerQuery.includes('heart') || lowerQuery.includes('இதய') || lowerQuery.includes('दिल') || lowerQuery.includes('గుండె')) {
          targetDepartment = vectorStore.getDepartmentByCode('CARD');
        } else if (lowerQuery.includes('blood') || lowerQuery.includes('lab') || lowerQuery.includes('இரத்த') || lowerQuery.includes('खून') || lowerQuery.includes('రక్త')) {
          targetDepartment = vectorStore.getDepartmentByCode('LAB');
        } else if (lowerQuery.includes('scan') || lowerQuery.includes('mri') || lowerQuery.includes('x-ray') || lowerQuery.includes('எக்ஸ்') || lowerQuery.includes('स्कैन')) {
          targetDepartment = vectorStore.getDepartmentByCode('RAD');
        }
      }
    }

    return {
      ...state,
      ragContext: {
        results: ragResults,
        topMatch,
        retrievalScore: topMatch ? topMatch.score : 0.75,
        targetDepartment
      }
    };
  }
}
