import { Router } from 'express';
import { sendReminders } from '../controllers/workflow.controller.js';

export const workflowRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Workflows
 *   description: Workflow automation and background job processing endpoints
 */

/**
 * @swagger
 * /api/v1/workflows/subscription/reminder:
 *   post:
 *     summary: Trigger subscription reminder workflow
 *     tags: [Workflows]
 *     description: |
 *       Initiates a workflow to send automated email reminders for a subscription.
 *       The workflow will schedule reminders at 7, 5, 2, and 1 days before the renewal date.
 *       This endpoint is typically called automatically when a subscription is created.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - subscriptionId
 *             properties:
 *               subscriptionId:
 *                 type: string
 *                 description: The ID of the subscription to set up reminders for
 *                 example: 507f1f77bcf86cd799439012
 *     responses:
 *       200:
 *         description: Workflow triggered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Reminder workflow triggered successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     workflowId:
 *                       type: string
 *                       description: Unique identifier for the workflow execution
 *                       example: workflow-123-456
 *                     scheduledReminders:
 *                       type: array
 *                       description: List of scheduled reminder dates
 *                       items:
 *                         type: object
 *                         properties:
 *                           daysBefore:
 *                             type: number
 *                             example: 7
 *                           reminderDate:
 *                             type: string
 *                             format: date-time
 *                             example: 2024-01-25T00:00:00.000Z
 *       400:
 *         description: Invalid request or subscription not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Workflow execution failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
workflowRouter.post('/subscription/reminder', sendReminders);

export default workflowRouter;