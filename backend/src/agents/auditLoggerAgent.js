import { db } from '../database/inMemoryStore.js';

export class AuditLoggerAgent {
  async run(state) {
    const { userId, query, intent, language, finalResponse, clientIp, userAgent } = state;

    try {
      db.logAudit({
        userId: userId || null,
        action: `AGENT_WORKFLOW_${intent || 'UNKNOWN'}`,
        resource: finalResponse?.navigation?.departmentName || 'Healthcare Assistant',
        ipAddress: clientIp || '127.0.0.1',
        userAgent: userAgent || 'GuardianEye Web',
        metadata: {
          query,
          intent,
          language,
          confidence: finalResponse?.confidence,
          hasNavigation: !!finalResponse?.navigation,
          hasSimplification: !!finalResponse?.medicalSimplification,
          hasCareJourney: !!finalResponse?.careJourney
        }
      });
    } catch (err) {
      console.error('[AuditLoggerAgent] Error recording audit log:', err);
    }

    return state;
  }
}
