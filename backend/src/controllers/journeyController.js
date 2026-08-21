import { pathwayService } from '../services/pathwayService.js';
import { db } from '../database/inMemoryStore.js';
import { vectorStore } from '../rag/vectorStore.js';

export const generateCareJourney = async (req, res, next) => {
  try {
    const { referralText, departmentCode, language = 'en', patientId } = req.body;

    const dept = departmentCode ? vectorStore.getDepartmentByCode(departmentCode) : null;
    const pathway = pathwayService.generatePathway({
      query: referralText || '',
      targetDepartment: dept,
      language
    });

    // Persist to store if patient profile exists
    if (patientId) {
      db.createCareJourney({
        patientId,
        title: pathway.title,
        steps: pathway.steps,
        estimatedDurationMinutes: pathway.estimatedTotalTimeMinutes,
        status: 'IN_PROGRESS'
      });
    }

    res.json({
      success: true,
      data: pathway
    });
  } catch (err) {
    next(err);
  }
};

export const getCareJourneys = async (req, res, next) => {
  try {
    const patientId = req.query.patientId || (req.user?.role === 'PATIENT' ? 'prof-101' : null);
    const journeys = db.getCareJourneys(patientId);

    res.json({
      success: true,
      data: journeys
    });
  } catch (err) {
    next(err);
  }
};
