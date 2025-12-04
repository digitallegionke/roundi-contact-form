# Embedding the Roundi Contact Form

Once deployed to Vercel, you can embed the Roundi Contact Form on any website using an iframe.

## Deployment Steps

1. **Connect to Vercel:**
   - Go to https://vercel.com
   - Click "Add New"
   - Select "Project"
   - Import your GitHub repository: `git@github.com:digitallegionke/roundi-contact-form.git`

2. **Configure Environment Variables:**
   - During deployment, add these environment variables:
     - `MAILERLITE_API_KEY`: Your MailerLite API key
     - `MAILERLITE_GROUP_ID`: Your Enquiries group ID from MailerLite
   - Click Deploy

3. **Get Your Vercel URL:**
   - After deployment, Vercel will give you a URL like: `https://roundi-contact-form.vercel.app`

## Embedding Methods

### Method 1: Simple iframe Embed (Recommended)

The form now has a transparent background showing only the card. Copy and paste this iframe anywhere on your website:

```html
<iframe 
  src="https://roundi-contact-form.vercel.app" 
  width="100%" 
  height="800" 
  frameborder="0" 
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  style="border: none; background: transparent;">
</iframe>
```

### Method 2: Responsive iframe Embed

For a responsive embed that adjusts to container size:

```html
<div style="position: relative; padding-bottom: 60%; height: 0; overflow: hidden; max-width: 600px; margin: 20px auto;">
  <iframe 
    src="https://roundi-contact-form.vercel.app" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none; background: transparent;">
  </iframe>
</div>
```

### Method 3: Bootstrap Container Embed

For Bootstrap 5 projects:

```html
<div class="container my-5">
  <div class="row">
    <div class="col-lg-8 mx-auto">
      <iframe 
        src="https://roundi-contact-form.vercel.app" 
        width="100%" 
        height="800" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        style="border: none; background: transparent;">
      </iframe>
    </div>
  </div>
</div>
```

## Custom Styling

You can customize the appearance by wrapping the iframe with your own styling:

```html
<div style="
  max-width: 600px; 
  margin: 40px auto; 
  background: white;
  border-radius: 12px; 
  overflow: hidden; 
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);">
  <iframe 
    src="https://roundi-contact-form.vercel.app" 
    width="100%" 
    height="800" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    style="border: none; background: transparent;">
  </iframe>
</div>
```

## Vercel Deployment URL Format

Your deployed form will be available at:
- **Production:** `https://roundi-contact-form.vercel.app`
- **Custom Domain:** `https://your-custom-domain.com` (if configured in Vercel)

Replace `https://roundi-contact-form.vercel.app` with your actual Vercel deployment URL in any of the embed codes above.

## Form Integration

When users submit the form through the iframe:
1. The form data is validated on the client
2. Data is sent to your `/api/contact` endpoint
3. Subscriber is created in MailerLite
4. Subscriber is automatically added to the **Enquiries group**
5. User sees a success toast notification

## Troubleshooting

**Form not loading in iframe?**
- Check that the Vercel deployment is live
- Verify environment variables are set correctly in Vercel
- Check browser console for CORS errors

**Data not going to MailerLite?**
- Verify MAILERLITE_API_KEY is correct
- Check MAILERLITE_GROUP_ID is valid
- Review Vercel logs for API errors

## Next Steps

1. Deploy to Vercel using the steps above
2. Test the form at `https://your-vercel-url.vercel.app`
3. Copy the iframe embed code
4. Paste on any website you want to embed the form

For more information, visit:
- [Vercel Documentation](https://vercel.com/docs)
- [MailerLite API Docs](https://developers.mailerlite.com)
