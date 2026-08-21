import { IntentClassifierAgent } from './intentClassifierAgent.js';
import { RouteDecisionAgent } from './routeDecisionAgent.js';
import { RAGRetrievalAgent } from './ragRetrievalAgent.js';
import { MedicalSimplifierAgent } from './medicalSimplifierAgent.js';
import { NavigationAgent } from './navigationAgent.js';
import { ResponseGeneratorAgent } from './responseGeneratorAgent.js';
import { AuditLoggerAgent } from './auditLoggerAgent.js';
import { pathwayService } from '../services/pathwayService.js';

export class LangGraphHealthcareWorkflow {
  constructor() {
    this.intentAgent = new IntentClassifierAgent();
    this.routeAgent = new RouteDecisionAgent();
    this.ragAgent = new RAGRetrievalAgent();
    this.simplifierAgent = new MedicalSimplifierAgent();
    this.navigationAgent = new NavigationAgent();
    this.responseAgent = new ResponseGeneratorAgent();
    this.auditAgent = new AuditLoggerAgent();
  }

  async execute(initialState) {
    let state = { ...initialState };

    // Step 1: Intent Classification
    state = await this.intentAgent.run(state);

    // Step 2: Route Decision (Accessibility constraints)
    state = await this.routeAgent.run(state);

    // Step 3: RAG Retrieval (Grounded knowledge search)
    state = await this.ragAgent.run(state);

    // Step 4: Medical Simplification (if intent is simplification or medical query)
    if (state.intent === 'MEDICAL_SIMPLIFICATION' || state.query.toLowerCase().includes('blood pressure') || state.query.toLowerCase().includes('hypertension') || state.query.toLowerCase().includes('arrhythmia')) {
      state = await this.simplifierAgent.run(state);
    }

    // Step 5: Care Journey Generation (if care journey requested)
    if (state.intent === 'CARE_JOURNEY') {
      const journey = pathwayService.generatePathway({
        query: state.query,
        targetDepartment: state.ragContext?.targetDepartment,
        language: state.language
      });
      state.careJourney = journey;
    }

    // Step 6: Navigation Agent
    if (state.intent === 'NAVIGATION' || state.ragContext?.targetDepartment) {
      state = await this.navigationAgent.run(state);
    }

    // Step 7: Response Generator
    state = await this.responseAgent.run(state);

    // Step 8: Audit Logger
    state = await this.auditAgent.run(state);

    return state.finalResponse;
  }
}

export const langGraphWorkflow = new LangGraphHealthcareWorkflow();
