import { Router } from 'express';
import { sendReminders } from '../controllers/workflow.controller.js';

export const workflowRouter = Router();

// POST /api/v1/workflows/subscription/reminder
workflowRouter.post('/subscription/reminder', sendReminders);

export default workflowRouter;