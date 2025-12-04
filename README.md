# Roundi Contact Form

A Next.js contact form integrated with MailerLite for email marketing automation.

## Features

- ✅ Responsive design with clean UI
- ✅ Real-time form validation
- ✅ Toast notifications for success/error feedback
- ✅ MailerLite integration for subscriber management
- ✅ TypeScript support
- ✅ Server-side API route for secure credential handling
- ✅ Error handling and duplicate subscriber management

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get MailerLite API Key & Group ID

1. Go to [MailerLite](https://app.mailerlite.com)
2. Navigate to **Integrations** → **API** (or Account Settings → API)
3. Create a new API token and copy it
4. Get your Enquiries Group ID:
   - Go to **Subscribers** → **Groups**
   - Find and click on the **"Enquiries"** group
   - The Group ID will be displayed in the group settings or visible in the URL
   - Copy this ID for the next step

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and add your credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
MAILERLITE_API_KEY=your_actual_api_key_here
MAILERLITE_GROUP_ID=your_group_id_here  # Optional
```

> **Important:** Never commit `.env.local` to version control. The API key is sensitive.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the form.

## Form Fields

- **Full Name** (Required) - Contact person's name
- **Email Address** (Required) - Email for correspondence
- **Phone Number** (Optional) - Contact phone number
- **Subject** (Required) - Issue category (General, Support, Sales, Partnership, Feedback, Other)
- **Message** (Required) - Min 10 characters

## How It Works

1. User fills out the form and clicks "Send Message"
2. Client-side validation checks all required fields
3. Form data is sent to `/api/contact` endpoint
4. Server validates the data again
5. Contact information is added/updated in MailerLite as a subscriber
6. Success/error notification is shown to the user
7. Form is reset on successful submission

## API Endpoint

**POST** `/api/contact`

Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+254 700 000 000",
  "subject": "general",
  "message": "Your message here..."
}
```

Response on success:
```json
{
  "success": true,
  "message": "Contact form submitted successfully"
}
```

## File Structure

```
app/
├── page.tsx              # Home page
├── page.css              # Home page styles
├── layout.tsx            # Root layout
├── globals.css           # Global styles
├── components/
│   └── ContactForm.tsx   # Contact form component
└── api/
    └── contact/
        └── route.ts      # Contact form API endpoint
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variables in project settings:
   - `MAILERLITE_API_KEY`
   - `MAILERLITE_GROUP_ID` (optional)
5. Deploy

### Deploy to Other Platforms

Add your environment variables to your hosting platform before deploying.

## Customization

### Change Form Title/Description

Edit `app/components/ContactForm.tsx`:

```tsx
<h2 className="form-title">Get in Touch</h2>
<p className="form-description">
  Your custom description here...
</p>
```

### Change Subject Options

Edit the select options in `ContactForm.tsx`:

```tsx
<select id="subject" name="subject" className="form-select">
  <option value="">Select a subject</option>
  <option value="custom">Your Custom Option</option>
  // Add more options...
</select>
```

### Customize Styling

Edit `app/globals.css` to change colors, fonts, and spacing.

## Troubleshooting

### API Key Error
- Verify API key is correct in `.env.local`
- Check that MAILERLITE_API_KEY is set in environment

### Subscriber Already Exists
- The form automatically handles updating existing subscribers
- No error is thrown, submission succeeds

### Form Not Sending
- Check browser console for errors
- Verify MailerLite API is accessible
- Ensure all required fields are filled

### Port Already in Use
```bash
npm run dev -- -p 3001
```

## Build for Production

```bash
npm run build
npm start
```

## License

MIT
