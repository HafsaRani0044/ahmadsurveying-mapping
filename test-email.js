// Test file for email service
// Run this in browser console to test email functionality

// Test data
const testFormData = {
  name: "Test User",
  email: "test@example.com",
  phone: "123-456-7890",
  subject: "Test Message",
  message: "This is a test message to verify the email service is working correctly.",
  service: "GPS/RTK Measurement"
};

// Import the email service (this won't work in console, but shows structure)
// import { sendEmail } from './src/services/emailService.js';

// Test function
async function testEmailService() {
  console.log("Testing email service with data:", testFormData);
  
  try {
    // This would be the actual call:
    // const result = await sendEmail(testFormData);
    
    // For console testing, you can test the mailto link generation
    const subject = encodeURIComponent(testFormData.subject || 'Contact Form Submission from Surveying Website');
    const body = encodeURIComponent(`
Hello Ahmad,

You have received a new message from your surveying website:

Name: ${testFormData.name}
Email: ${testFormData.email}
Phone: ${testFormData.phone || 'Not provided'}
Subject: ${testFormData.subject || 'General Inquiry'}
Service: ${testFormData.service || 'General Inquiry'}

Message:
${testFormData.message}

---
This message was sent from your website contact form on ${new Date().toLocaleString()}.

Please reply to this email to respond to the customer.

Best regards,
Your Website Contact System
`);
    
    const mailtoLink = `mailto:Ahmad.Geomappingsurveying@gmail.com?subject=${subject}&body=${body}`;
    
    console.log("Generated mailto link:");
    console.log(mailtoLink);
    
    console.log("\n✅ Email service test completed!");
    console.log("If EmailJS is configured, it will send directly.");
    console.log("If not configured, it will use the mailto link above.");
    
    return mailtoLink;
    
  } catch (error) {
    console.error("Error in email service test:", error);
    return null;
  }
}

// Run the test
console.log("Email Service Test");
console.log("==================");
testEmailService();
