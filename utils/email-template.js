export const generateEmailTemplate = ({
                                          userName,
                                          subscriptionName,
                                          renewalDate,
                                          planName,
                                          price,
                                          paymentMethod,
                                          accountSettingsLink,
                                          supportLink,
                                          daysLeft,
                                      }) => `
<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 0; background-color: #f4f7fa;">
    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
        <tr>
            <td style="background: linear-gradient(135deg, #4a90e2 0%, #357abd 100%); text-align: center; padding: 30px 20px;">
                <h1 style="font-size: 48px; line-height: 48px; font-weight: 800; color: #ffffff; margin: 0; letter-spacing: -1px;">SubTrack</h1>
                <p style="font-size: 14px; color: #e8f4fd; margin: 8px 0 0 0; font-weight: 300;">Subscription Management Platform</p>
            </td>
        </tr>
        <tr>
            <td style="padding: 40px 30px;">                
                <p style="font-size: 16px; margin-bottom: 25px; color: #333;">Hello <strong style="color: #4a90e2;">${userName}</strong>,</p>
                
                <p style="font-size: 16px; margin-bottom: 25px; color: #333;">Your <strong style="color: #2c3e50;">${subscriptionName}</strong> subscription is set to renew on <strong style="color: #4a90e2;">${renewalDate}</strong> (${daysLeft} days from today).</p>
                
                <table cellpadding="15" cellspacing="0" border="0" width="100%" style="background-color: #f8fbff; border-radius: 10px; margin-bottom: 25px; border: 1px solid #e3f2fd;">
                    <tr>
                        <td style="font-size: 16px; border-bottom: 1px solid #e3f2fd; padding: 15px;">
                            <strong style="color: #2c3e50;">Plan:</strong> <span style="color: #4a90e2;">${planName}</span>
                        </td>
                    </tr>
                    <tr>
                        <td style="font-size: 16px; border-bottom: 1px solid #e3f2fd; padding: 15px;">
                            <strong style="color: #2c3e50;">Price:</strong> <span style="color: #4a90e2; font-weight: 600;">${price}</span>
                        </td>
                    </tr>
                    <tr>
                        <td style="font-size: 16px; padding: 15px;">
                            <strong style="color: #2c3e50;">Payment Method:</strong> <span style="color: #4a90e2;">${paymentMethod}</span>
                        </td>
                    </tr>
                </table>
                
                <p style="font-size: 16px; margin-bottom: 25px; color: #333;">If you'd like to make changes or cancel your subscription, please visit your <a href="${accountSettingsLink}" style="color: #4a90e2; text-decoration: none; font-weight: 600;">account settings</a> before the renewal date.</p>
                
                <p style="font-size: 16px; margin-top: 30px; color: #333;">Need help? <a href="${supportLink}" style="color: #4a90e2; text-decoration: none; font-weight: 600;">Contact our support team</a> anytime.</p>
                
                <p style="font-size: 16px; margin-top: 30px; color: #333;">
                    Best regards,<br>
                    <strong style="color: #4a90e2;">The SubTrack Team</strong>
                </p>
            </td>
        </tr>
        <tr>
            <td style="background: linear-gradient(135deg, #f8fbff 0%, #e3f2fd 100%); padding: 25px; text-align: center; font-size: 14px; border-top: 1px solid #e3f2fd;">
                <p style="margin: 0 0 15px; color: #2c3e50; font-weight: 600;">
                    SubTrack Inc. | Professional Subscription Management
                </p>
                <p style="margin: 0; color: #666;">
                    <a href="#" style="color: #4a90e2; text-decoration: none; margin: 0 15px; font-weight: 500;">Unsubscribe</a> | 
                    <a href="#" style="color: #4a90e2; text-decoration: none; margin: 0 15px; font-weight: 500;">Privacy Policy</a> | 
                    <a href="#" style="color: #4a90e2; text-decoration: none; margin: 0 15px; font-weight: 500;">Terms of Service</a>
                </p>
                <p style="margin: 15px 0 0 0; color: #999; font-size: 12px;">
                    This email was sent to ${userName} regarding their SubTrack subscription management.
                </p>
            </td>
        </tr>
    </table>
</div>
`;

export const emailTemplates = [
    {
        label: "7 days before reminder",
        generateSubject: (data) =>
            `SubTrack: ${data.subscriptionName} subscription renews in 7 days`,
        generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 7 }),
    },
    {
        label: "5 days before reminder",
        generateSubject: (data) =>
            `SubTrack: ${data.subscriptionName} subscription renews in 5 days`,
        generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 5 }),
    },
    {
        label: "2 days before reminder",
        generateSubject: (data) =>
            `SubTrack: ${data.subscriptionName} subscription renews in 2 days`,
        generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 2 }),
    },
    {
        label: "1 days before reminder",
        generateSubject: (data) =>
            `SubTrack: ${data.subscriptionName} subscription renews tomorrow`,
        generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 1 }),
    },
];