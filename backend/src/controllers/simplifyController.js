import { MedicalSimplifierAgent } from '../agents/medicalSimplifierAgent.js';

const simplifierAgent = new MedicalSimplifierAgent();

export const handleSimplify = async (req, res, next) => {
  try {
    const { medicalText, language = 'en' } = req.body;

    if (!medicalText) {
      return res.status(400).json({ error: 'medicalText is required for simplification' });
    }

    const state = await simplifierAgent.run({
      query: medicalText,
      language
    });

    res.json({
      success: true,
      data: state.medicalSimplification
    });
  } catch (err) {
    next(err);
  }
};
