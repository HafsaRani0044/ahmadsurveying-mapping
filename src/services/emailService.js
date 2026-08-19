import emailjs from '@emailjs/browser';

// Target email address
const TARGET_EMAIL = 'Ahmad.Geomappingsurveying@gmail.com';

// Simple, reliable email service
export const sendEmail = async (formData) => {
  console.log('🚀 Attempting to send email for:', formData.name);

  // Method 1: Use FormSubmit.co (most reliable, no setup required)
  try {
    console.log('📧 Trying FormSubmit.co...');
    
    const submitData = new FormData();
    submitData.append('_subject', `New Contact from ${formData.name} - Ahmad GeoMapping & Surveying`);
    submitData.append('_captcha', 'false');
    submitData.append('_template', 'table');
    submitData.append('_cc', formData.email); // Send copy to user
    submitData.append('name', formData.name);
    submitData.append('email', formData.email);
    submitData.append('phone', formData.phone || 'Not provided');
    submitData.append('service', formData.service || 'General Inquiry');
    submitData.append('subject', formData.subject || 'Contact Form Submission');
    submitData.append('message', formData.message);
    submitData.append('timestamp', new Date().toLocaleString());

    const response = await fetch(`https://formsubmit.co/${TARGET_EMAIL}`, {
      method: 'POST',
      body: submitData
    });

    if (response.ok || response.status === 200) {
      console.log('✅ Email sent successfully via FormSubmit');
      return {
        success: true,
        method: 'formsubmit',
        message: `✅ Message sent successfully! Thank you for messaging. Ahmad will receive your email within minutes. A copy has been sent to ${formData.email}`,
      };
    }
  } catch (error) {
    console.error('❌ FormSubmit failed:', error);
  }

  // Method 2: Use Getform.io (backup service)
  try {
    console.log('📧 Trying Getform.io...');
    
    const response = await fetch('https://getform.io/f/bpjjjera', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || 'Not provided',
        service: formData.service || 'General Inquiry',
        subject: formData.subject || 'Contact Form Submission',
        message: formData.message,
        to_email: TARGET_EMAIL,
        timestamp: new Date().toLocaleString()
      })
    });

    if (response.ok) {
      console.log('✅ Email sent successfully via Getform');
      return {
        success: true,
        method: 'getform',
        message: '✅ Message sent successfully! Thank you for messaging. Ahmad will receive your email within minutes.',
      };
    }
  } catch (error) {
    console.error('❌ Getform failed:', error);
  }

  // Method 3: Use EmailJS (if properly configured)
  try {
    console.log('📧 Trying EmailJS...');
    
    emailjs.init('BRf0YZXU-L5LY6paZ'); // Working public key

    const templateParams = {
      to_name: 'Ahmad',
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone || 'Not provided',
      service: formData.service || 'General Inquiry',
      subject: formData.subject || 'Contact Form Submission',
      message: formData.message,
      timestamp: new Date().toLocaleString()
    };

    const response = await emailjs.send(
      'service_gbfgrkc',
      'template_rw5qk2k',
      templateParams
    );

    if (response.status === 200) {
      console.log('✅ Email sent successfully via EmailJS');
      return {
        success: true,
        method: 'emailjs',
        message: '✅ Message sent successfully! Thank you for messaging. Ahmad will receive your email within minutes.',
      };
    }
  } catch (error) {
    console.error('❌ EmailJS failed:', error);
  }

  // Method 4: Create a working mailto link (improved version)
  try {
    console.log('📧 Using improved mailto method...');
    
    const subject = encodeURIComponent(`Contact from ${formData.name} - Ahmad GeoMapping & Surveying`);
    const body = encodeURIComponent(`Hello Ahmad,

New contact from your surveying website:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CUSTOMER DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Service Interest: ${formData.service || 'General Inquiry'}
Subject: ${formData.subject || 'Contact Form Submission'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MESSAGE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${formData.message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Submitted: ${new Date().toLocaleString()}
From: Your Website Contact Form

To respond, simply reply to this email.
The customer's email is: ${formData.email}`);

    // Try different methods to open mailto
    const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
    
    // Method A: Try window.open first
    try {
      const mailWindow = window.open(mailtoUrl, '_blank');
      if (mailWindow) {
        return {
          success: true,
          method: 'mailto-window',
          message: '📧 Email client opened in new window. Please send the email to complete the process.',
          requiresUserAction: true,
        };
      }
    } catch {
      console.log('Window.open failed, trying location.href');
    }

    // Method B: Try window.location.href
    try {
      window.location.href = mailtoUrl;
      return {
        success: true,
        method: 'mailto-location',
        message: '📧 Email client should open shortly. Please send the email to complete the process.',
        requiresUserAction: true,
      };
    } catch {
      console.log('Location.href failed, trying link click');
    }

    // Method C: Create and click a hidden link
    try {
      const link = document.createElement('a');
      link.href = mailtoUrl;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      return {
        success: true,
        method: 'mailto-link',
        message: '📧 Email client should open. Please send the email to complete the process.',
        requiresUserAction: true,
      };
    } catch {
      console.log('Link click failed');
    }

  } catch (error) {
    console.error('❌ Mailto methods failed:', error);
  }

  // Method 5: Final fallback - provide manual instructions
  console.log('❌ All automatic methods failed, providing manual instructions');
  return {
    success: false,
    method: 'manual',
    message: `📧 Please send an email manually to: ${TARGET_EMAIL}

Include these details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Service: ${formData.service || 'General Inquiry'}
Subject: ${formData.subject || 'Contact Form Submission'}

Message:
${formData.message}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Copy this information and send it to Ahmad at the email address above.`,
    requiresUserAction: true,
  };
};

// Export mailto function for manual use
export const createMailtoLink = (formData) => {
  const subject = encodeURIComponent(`Contact from ${formData.name} - Ahmad GeoMapping & Surveying`);
  const body = encodeURIComponent(`Hello Ahmad,

New contact from your surveying website:

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Service: ${formData.service || 'General Inquiry'}
Subject: ${formData.subject || 'Contact Form Submission'}

Message:
${formData.message}

Submitted: ${new Date().toLocaleString()}
Please reply to: ${formData.email}`);

  return `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
};
