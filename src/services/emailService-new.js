// Target email address
const TARGET_EMAIL = 'Ahmad.Geomappingsurveying@gmail.com';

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

// Main email sending function with multiple reliable methods
export const sendEmail = async (formData) => {
  console.log('Sending email for:', formData.name);

  // Method 1: Use Formspree (most reliable free service)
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
        message: `Service Inquiry: ${formData.service || 'General Inquiry'}

Message from ${formData.name}:
${formData.message}

Contact Details:
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Submitted: ${new Date().toLocaleString()}`,
        _replyto: formData.email
      })
    });

    if (response.ok) {
      console.log('Email sent successfully via Formspree');
      return {
        success: true,
        method: 'formspree',
        message: '✅ Message sent successfully! Ahmad will receive your email and respond shortly.',
      };
    }
  } catch (error) {
    console.error('Formspree failed:', error);
  }

  // Method 2: Use Web3Forms
  try {
    const formData_web3 = new FormData();
    formData_web3.append('access_key', 'YOUR_WEB3FORMS_KEY'); // You need to get this from web3forms.com
    formData_web3.append('name', formData.name);
    formData_web3.append('email', formData.email);
    formData_web3.append('phone', formData.phone || 'Not provided');
    formData_web3.append('subject', `Contact from ${formData.name} - ${formData.subject || 'Website Contact'}`);
    formData_web3.append('message', `Service: ${formData.service || 'General'}

Message: ${formData.message}

Contact Details:
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}`);

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData_web3
    });

    const result = await response.json();
    if (result.success) {
      console.log('Email sent successfully via Web3Forms');
      return {
        success: true,
        method: 'web3forms',
        message: '✅ Message sent successfully! Ahmad will receive your email and respond shortly.',
      };
    }
  } catch (error) {
    console.error('Web3Forms failed:', error);
  }

  // Method 3: Use Netlify Forms (if hosted on Netlify)
  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        'form-name': 'contact',
        'name': formData.name,
        'email': formData.email,
        'phone': formData.phone || 'Not provided',
        'subject': formData.subject || 'Contact Form Submission',
        'message': formData.message,
        'service': formData.service || 'General Inquiry'
      }).toString()
    });

    if (response.ok) {
      console.log('Email sent successfully via Netlify Forms');
      return {
        success: true,
        method: 'netlify',
        message: '✅ Message sent successfully! Ahmad will receive your email and respond shortly.',
      };
    }
  } catch (error) {
    console.error('Netlify Forms failed:', error);
  }

  // Method 4: Simple fetch to a backend endpoint (if you have one)
  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: TARGET_EMAIL,
        from: formData.email,
        name: formData.name,
        phone: formData.phone || 'Not provided',
        subject: `New Contact from ${formData.name}`,
        message: `Service: ${formData.service || 'General Inquiry'}

${formData.message}

Contact: ${formData.email}
Phone: ${formData.phone || 'Not provided'}`
      })
    });

    if (response.ok) {
      console.log('Email sent successfully via backend');
      return {
        success: true,
        method: 'backend',
        message: '✅ Message sent successfully! Ahmad will receive your email and respond shortly.',
      };
    }
  } catch (error) {
    console.error('Backend email failed:', error);
  }

  // Method 5: Fallback to email client
  try {
    console.log('Using mailto fallback');
    const mailtoLink = createMailtoLink(formData);
    window.location.href = mailtoLink;
    
    return {
      success: true,
      method: 'mailto',
      message: '📧 Opening your email client to send the message. Please click Send in your email app.',
      requiresUserAction: true,
    };
  } catch (error) {
    console.error('All methods failed:', error);
    return {
      success: false,
      method: 'error',
      message: '❌ Unable to send email automatically. Please contact Ahmad directly at Ahmad.Geomappingsurveying@gmail.com',
    };
  }
};
