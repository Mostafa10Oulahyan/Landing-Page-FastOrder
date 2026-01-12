# EmailJS Setup Guide

To enable the contact form to send emails to **modev.business@gmail.com**, follow these steps:

## 1. Install EmailJS Package

Run this command in your terminal:
```bash
npm install @emailjs/browser
```

## 2. Create EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## 3. Set Up Email Service

1. Go to **Email Services** in your EmailJS dashboard
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred email service)
4. Connect your Gmail account: **modev.business@gmail.com**
5. Copy your **Service ID** (e.g., `service_abc123`)

## 4. Create Email Template

1. Go to **Email Templates** in your dashboard
2. Click **Create New Template**
3. Use this template structure:

**Subject:**
```
New Contact Form Submission from {{from_name}}
```

**Body:**
```html
<p><strong>Restaurant Name:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Phone:</strong> {{phone}}</p>
<p><strong>Message:</strong></p>
<p>{{message}}</p>
```

4. Set **To Email** to: `modev.business@gmail.com`
5. Save and copy your **Template ID** (e.g., `template_xyz789`)

## 5. Get Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `abc123def456`)

## 6. Update ContactPage.jsx

Open `src/pages/ContactPage.jsx` and replace these placeholders around line 48-52:

```javascript
await emailjs.send(
  'YOUR_SERVICE_ID',    // Replace with your Service ID from step 3
  'YOUR_TEMPLATE_ID',   // Replace with your Template ID from step 4
  templateParams,
  'YOUR_PUBLIC_KEY'     // Replace with your Public Key from step 5
);
```

**Example:**
```javascript
await emailjs.send(
  'service_abc123',
  'template_xyz789',
  templateParams,
  'abc123def456'
);
```

## 7. Test the Form

1. Start your development server: `npm run dev`
2. Navigate to the Contact page
3. Fill out the form and submit
4. Check **modev.business@gmail.com** for the email

## Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- Perfect for a contact form

## Alternative: Using a Backend API

If you prefer not to expose API keys on the frontend, you can create a backend API endpoint:

1. Create a Node.js/Express server
2. Use Nodemailer to send emails
3. Update the form to POST to your API endpoint

Let me know if you need help with the backend approach!

ID: service_01ms8tb
template_fqbrk0g
Public_Key:2Fd0FBQuHbkTtArWg
Private_Key:d80fsH1bsHndFW_xQI0FU