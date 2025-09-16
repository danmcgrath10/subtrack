import { sendReminderEmail } from './utils/send-email.js';

// Test data for the branded email
const testSubscription = {
    user: {
        name: 'Daniel McGrath',
        email: 'danmcgrath1035@gmail.com'
    },
    name: 'Adobe Creative Cloud',
    price: 52.99,
    currency: 'USD',
    frequency: 'Monthly',
    paymentMethod: 'Credit Card ending in 4567',
    renewalDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
};

async function testBrandedEmail() {
    try {
        console.log('🎨 Testing updated SubTrack branded email template...');
        console.log('📧 Sending to: danmcgrath1035@gmail.com');
        console.log('📋 Subscription: Adobe Creative Cloud');
        console.log('⏰ Reminder: 7 days before renewal\n');
        
        await sendReminderEmail({
            to: 'danmcgrath1035@gmail.com',
            type: '7 days before reminder',
            subscription: testSubscription
        });
        
        console.log('✅ Branded email sent successfully!');
        console.log('📬 Check your inbox at danmcgrath1035@gmail.com');
        console.log('\n🎯 Branding improvements:');
        console.log('• Consistent SubTrack branding throughout');
        console.log('• Professional gradient header design');
        console.log('• Improved color scheme and typography');
        console.log('• Better visual hierarchy and spacing');
        console.log('• Enhanced footer with company information');
        console.log('• Cleaner, more professional subject lines');
        
    } catch (error) {
        console.error('❌ Error sending branded email:', error.message);
    }
}

// Run the test
testBrandedEmail();
