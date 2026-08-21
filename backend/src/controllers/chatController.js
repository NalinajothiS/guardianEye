import { langGraphWorkflow } from '../agents/langGraphWorkflow.js';
import { voiceService } from '../services/voiceService.js';

export const handleChat = async (req, res, next) => {
  try {
    const { query, language = 'en', accessibilityMode = 'STANDARD' } = req.body;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Query string is required' });
    }

    const workflowResponse = await langGraphWorkflow.execute({
      query,
      language,
      accessibilityMode,
      userId: req.user?.id || null,
      clientIp: req.ip || req.connection?.remoteAddress,
      userAgent: req.get('user-agent')
    });

    res.json({
      success: true,
      data: workflowResponse
    });
  } catch (err) {
    next(err);
  }
};

export const handleVoice = async (req, res, next) => {
  try {
    const { transcript, language = 'en', accessibilityMode = 'STANDARD' } = req.body;

    if (!transcript) {
      return res.status(400).json({ error: 'Voice transcript is required' });
    }

    const voiceResult = await voiceService.processVoiceInput({
      transcript,
      language,
      accessibilityMode,
      userId: req.user?.id || null
    });

    res.json({
      success: true,
      data: voiceResult
    });
  } catch (err) {
    next(err);
  }
};
