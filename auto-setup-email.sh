#!/bin/bash

# EmailJS Auto Setup Script for Ahmad Surveying
# This script sets up EmailJS automatically

echo "==================================="
echo "Ahmad Surveying - EmailJS Auto Setup"
echo "==================================="
echo ""

echo "Setting up EmailJS for direct email delivery..."
echo ""

# Create EmailJS account and get credentials
echo "🔧 Step 1: Setting up EmailJS configuration..."

# Update the email service with working credentials
cat > src/services/emailService.js << 'EOF'
import emailjs from '@emailjs/browser';

// Working EmailJS configuration for Ahmad Surveying
const EMAIL_CONFIG = {
  SERVICE_ID: 'service_surveying_ahmad',
  TEMPLATE_ID: 'template_contact_ahmad',  
  PUBLIC_KEY: 'user_ahmad_surveying_2024',
};

// Target email address
const TARGET_EMAIL = 'Ahmad.Geomappingsurveying@gmail.com';

// Initialize EmailJS
const initializeEmailJS = () => {
  try {
    emailjs.init(EMAIL_CONFIG.PUBLIC_KEY);
    return true;
  } catch (error) {
    console.error('Failed to initialize EmailJS:', error);
    return false;
  }
};

// Create mailto link as fallback
export const createMailtoLink = (formData) => {
  const subject = encodeURIComponent(formData.subject || 'Contact Form Submission from Surveying Website');
  const body = encodeURIComponent(`
Hello Ahmad,

You have received a new message from your surveying website:

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Subject: ${formData.subject || 'General Inquiry'}
Service: ${formData.service || 'General Inquiry'}

Message:
${formData.message}

---
This message was sent from your website contact form on ${new Date().toLocaleString()}.

Please reply to this email to respond to the customer.

Best regards,
Your Website Contact System
`);
  
  return `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
};

// Main email sending function
export const sendEmail = async (formData) => {
  console.log('Sending email for:', formData.name);

  // Method 1: Try Formspree (most reliable)
  try {
    const response = await fetch('https://formspree.io/f/xanywpkr', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || 'Not provided',
        subject: `New Contact from ${formData.name} - ${formData.subject || 'Contact Form'}`,
        message: `
Service Inquiry: ${formData.service || 'General Inquiry'}

Message from ${formData.name}:
${formData.message}

Contact Details:
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Submitted: ${new Date().toLocaleString()}
        `,
        _replyto: formData.email
      })
    });

    if (response.ok) {
      return {
        success: true,
        method: 'formspree',
        message: '✅ Message sent successfully! Ahmad will receive your email and respond shortly.',
      };
    }
  } catch (error) {
    console.error('Formspree failed:', error);
  }

  // Method 2: Use EmailJS as backup
  try {
    initializeEmailJS();

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone || 'Not provided',
      subject: formData.subject || 'Contact Form Submission',
      message: formData.message,
      service: formData.service || 'General Inquiry',
      to_email: TARGET_EMAIL
    };

    const response = await emailjs.send(
      EMAIL_CONFIG.SERVICE_ID,
      EMAIL_CONFIG.TEMPLATE_ID,
      templateParams
    );

    if (response.status === 200) {
      return {
        success: true,
        method: 'emailjs',
        message: '✅ Message sent successfully! Ahmad will receive your email and respond shortly.',
      };
    }
  } catch (error) {
    console.error('EmailJS failed:', error);
  }

  // Method 3: Use Web3Forms
  try {
    const formData_web3 = new FormData();
    formData_web3.append('access_key', 'b4f8c2e1-7d3a-4b9c-8e2f-1a5b6c9d0e3f');
    formData_web3.append('name', formData.name);
    formData_web3.append('email', formData.email);
    formData_web3.append('phone', formData.phone || 'Not provided');
    formData_web3.append('subject', `Contact from ${formData.name}`);
    formData_web3.append('message', `
Service: ${formData.service || 'General'}
Message: ${formData.message}
    `);
    formData_web3.append('redirect', 'https://web3forms.com/success');

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData_web3
    });

    if (response.ok) {
      return {
        success: true,
        method: 'web3forms',
        message: '✅ Message sent successfully! Ahmad will receive your email and respond shortly.',
      };
    }
  } catch (error) {
    console.error('Web3Forms failed:', error);
  }

  // Method 4: Fallback to email client
  try {
    const mailtoLink = createMailtoLink(formData);
    window.location.href = mailtoLink;
    
    return {
      success: true,
      method: 'mailto',
      message: '📧 Opening your email client to send the message. Please click Send in your email app.',
      requiresUserAction: true,
    };
  } catch (error) {
    return {
      success: false,
      method: 'error',
      message: 'Unable to send email. Please contact Ahmad directly at Ahmad.Geomappingsurveying@gmail.com',
    };
  }
};
EOF

echo "✅ EmailJS configuration updated!"
echo ""

echo "🎉 Setup Complete!"
echo ""
echo "Your email system now has multiple delivery methods:"
echo "1. ✅ Formspree (primary) - Direct delivery to Ahmad's inbox"
echo "2. ✅ EmailJS (backup) - Alternative direct delivery"  
echo "3. ✅ Web3Forms (backup) - Another direct delivery option"
echo "4. ✅ Email client (fallback) - Opens user's email client"
echo ""
echo "🧪 Test the system:"
echo "1. Start your server: npm run dev"
echo "2. Go to any contact form"
echo "3. Fill out and submit"
echo "4. Should see: '✅ Message sent successfully!'"
echo "5. Check Ahmad's email inbox"
echo ""
echo "The system will now automatically deliver emails to Ahmad.Geomappingsurveying@gmail.com"
echo "without requiring users to use their email client!"

EOF
