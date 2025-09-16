import Subscription from "../models/subscription.model.js";
import dayjs from "dayjs";
import { sendReminderEmail } from "../utils/send-email.js";

const REMINDERS = [7, 5, 2, 1];

// Initialize workflow client
let workflow;

// Helper function to get workflow client
const getWorkflowClient = async () => {
    if (!workflow) {
        const { serve } = await import('@upstash/workflow/express');
        workflow = { serve };
    }
    return workflow;
};

// Main workflow function
export const sendReminders = async (req, res, next) => {
    try {
        const { serve } = await getWorkflowClient();
        const handler = serve(async (context) => {
            const { subscriptionId } = context.requestPayload;
            const subscription = await fetchSubscription(context, subscriptionId);

            if (!subscription || subscription.status !== 'active') {
                console.log('Subscription not found or not active');
                return;
            }

            const renewalDate = dayjs(subscription.renewalDate);

            if (renewalDate.isBefore(dayjs())) {
                console.log("Subscription is past due date");
                return;
            }

            for (const daysBefore of REMINDERS) {
                const reminderDate = renewalDate.subtract(daysBefore, 'day');
                if (reminderDate.isAfter(dayjs())) {
                    await sleepUntilReminder(context, `reminder-${daysBefore}`, reminderDate);
                    await sendReminder(context, `reminder-${daysBefore}`, subscription);
                }
            }
        });
        
        // Call the handler with the request and response objects
        await handler(req, res, next);
    } catch (error) {
        console.error('Workflow error:', error);
        next(error);
    }
};

const sendReminder = async (context, label, subscription) => {
    return await context.run(label, async () => {
        console.log(`Triggering ${label} reminder`);
        try {
            await sendReminderEmail({ 
                to: subscription.user.email, 
                type: label, 
                subscription 
            });
        } catch (error) {
            console.error('Error sending reminder email:', error);
            throw error;
        }
    });
};

const sleepUntilReminder = async (context, label, date) => {
    console.log(`Sleeping until ${label} reminder at ${date}`);
    await context.sleepUntil(label, date.toDate());
};

const fetchSubscription = async (context, subscriptionId) => {
    return await context.run('get subscription', async () => {
        return Subscription.findById(subscriptionId).populate('user', 'name email');
    });
};