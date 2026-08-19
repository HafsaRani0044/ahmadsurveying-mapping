# Complete Email Setup Guide for Ahmad Surveying Website

## Overview
This guide will help you set up direct email sending from your website to `Ahmad.Geomappingsurveying@gmail.com` using EmailJS.

## Current Status
- ✅ EmailJS library installed
- ✅ Email service code implemented
- ✅ Fallback system working (opens user's email client)
- ❌ EmailJS not configured (needs your setup)

## Step-by-Step Setup

### Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address
4. Log into your dashboard

### Step 2: Add Email Service

1. In EmailJS dashboard, click **"Email Services"**
2. Click **"Add New Service"**
3. Choose **"Gmail"** (recommended)
4. Click **"Connect Account"**
5. Sign in with **Ahmad.Geomappingsurveying@gmail.com**
6. Allow EmailJS permissions
7. Your service will be created with an ID like `service_abc123`
8. **Copy this Service ID** - you'll need it later

### Step 3: Create Email Template

1. Go to **"Email Templates"**
2. Click **"Create New Template"**
3. Set template name: `Contact Form Template`
4. Replace the template content with this:

**Subject:**
```
New Contact from {{from_name}} - {{subject}}
```

**Body:**
```html
<p><strong>New message from your surveying website!</strong></p>

<h3>Contact Details:</h3>
<ul>
    <li><strong>Name:</strong> {{from_name}}</li>
    <li><strong>Email:</strong> {{from_email}}</li>
    <li><strong>Phone:</strong> {{phone}}</li>
    <li><strong>Service Type:</strong> {{service_type}}</li>
    <li><strong>Subject:</strong> {{subject}}</li>
</ul>

<h3>Message:</h3>
<p>{{message}}</p>

<hr>
<p><small>Sent on {{timestamp}} via website contact form</small></p>
<p><small>Reply directly to this email to respond to the customer.</small></p>
```

5. Save the template
6. **Copy the Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key

1. Go to **"Account"** → **"General"**
2. Find your **"Public Key"** (also called User ID)
3. It looks like `user_abc123xyz` or similar
4. **Copy this Public Key**

### Step 5: Update Your Website Code

1. Open `src/services/emailService.js`
2. Replace these lines:

```javascript
const EMAIL_CONFIG = {
  SERVICE_ID: 'your_service_id_here',      // Paste your Service ID
  TEMPLATE_ID: 'your_template_id_here',    // Paste your Template ID  
  PUBLIC_KEY: 'your_public_key_here',      // Paste your Public Key
};
```

**Example:**
```javascript
const EMAIL_CONFIG = {
  SERVICE_ID: 'service_abc123',
  TEMPLATE_ID: 'template_xyz789',  
  PUBLIC_KEY: 'user_abc123xyz',
};
```

### Step 6: Test the Setup

1. Save your changes
2. Restart your development server:
   ```bash
   npm run dev
   ```
3. Go to your website contact form
4. Fill out a test message
5. Submit the form
6. Check Ahmad's Gmail inbox within 1-2 minutes

## What Users Will See

**With EmailJS Configured:**
- Form submits → "Message sent successfully!"
- Email arrives directly in Ahmad's Gmail
- No action required from user

**Without EmailJS (Current State):**
- Form submits → User's email client opens
- Pre-filled message appears
- User clicks "Send" to complete

## Troubleshooting

### Common Issues:

**"Service ID not found"**
- Double-check your Service ID in EmailJS dashboard
- Make sure you copied it exactly

**"Template not found"**
- Verify Template ID is correct
- Ensure template is saved and active

**"Invalid public key"**
- Check Public Key in Account settings
- Must be the Public Key, not Private Key

**"Gmail authentication failed"**
- Reconnect Gmail service in EmailJS
- Check Gmail security settings

### Test Commands:

Open browser console (F12) and check for error messages when submitting forms.

## Security & Limits

- **Free Tier:** 200 emails/month (perfect for small business)
- **Security:** Public key is safe in frontend code
- **Privacy:** EmailJS doesn't store email content
- **Reliability:** 99.9% uptime guarantee

## Alternative: Keep Current System

The current fallback system works well and is reliable:
- No configuration needed
- Works with any email client
- Users just click "Send"
- Zero maintenance required

Choose based on your preference for user experience vs. setup complexity.

## Support

If you encounter issues:
1. Check EmailJS documentation: https://www.emailjs.com/docs/
2. Verify all IDs are correct
3. Test with browser developer console open
4. Contact EmailJS support if needed

## Next Steps After Setup

Once working:
1. Test from different browsers/devices
2. Check spam folder initially
3. Set up email filters in Gmail if desired
4. Monitor usage in EmailJS dashboard
