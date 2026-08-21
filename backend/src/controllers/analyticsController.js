import { db } from '../database/inMemoryStore.js';

export const getAnalytics = async (req, res, next) => {
  try {
    const data = db.getAnalyticsData();
    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};
