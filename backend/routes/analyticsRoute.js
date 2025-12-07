import express from 'express';
import { getDashboardAnalytics, getRealtimeMetrics } from '../controllers/analyticsController.js';
import checkRole from '../middleware/roleAuth.js';

const analyticsRouter = express.Router();

// Admin only routes
analyticsRouter.get('/dashboard', checkRole('admin'), getDashboardAnalytics);
analyticsRouter.get('/realtime', checkRole('admin'), getRealtimeMetrics);

export default analyticsRouter;
