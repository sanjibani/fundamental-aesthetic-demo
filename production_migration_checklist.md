# Production Deployment Checklist
When you are ready to move from this demo to a real production build of the new Next.js site, you will need to migrate several underlying assets from your old live site to ensure no functionality is lost. 

I've broken this down into Design Assets, Functional Scripts, and SEO/Content.

### 1. Design & Media Assets
Currently, we are using AI-generated placeholder images. You will need to export the real assets from your current hosting provider:
* **The Logo:** The high-resolution SVG or PNG of the actual "Fundamental Aesthetic Medical Clinic" logo.
* **Clinic Photos:** Real, high-quality professional photos of the clinic interior (to replace the hero background).
* **Doctor Profile:** The official professional headshot of Dr. Sy Li Lin.
* **Treatment Photos:** Any specific before/after photos or treatment showcase images you legally own.
* **Brand Colors (Verification):** Double check that the exact hex codes we are using (`#5c4333`, `#e5ddd0`, `#d4af37`) perfectly match your official brand guidelines.

### 2. Analytics & Tracking Scripts
If your old website was running ads or tracking traffic, you **must** migrate these to the Next.js `<head>` (in `layout.tsx`) or you will lose your data:
* **Google Analytics / Google Tag Manager:** Your `G-XXXXXXX` or `GTM-XXXXXXX` tracking tags.
* **Meta (Facebook) Pixel:** If you run Instagram or Facebook ads, you must port over the pixel script.
* **WhatsApp/Chat Widgets:** If you have an automated chat widget script (other than the direct WhatsApp link we used), that snippet needs to be moved over.

### 3. Domains & SEO
To ensure you don't lose your current Google ranking:
* **Current Domain Name:** You'll need access to your registrar (GoDaddy, Namecheap, etc.) to point `fundamentalaestheticclinic.com.sg` to your new Next.js hosting provider (like Vercel or Netlify).
* **SSL Certificate:** Your new host will likely auto-provision this, but you need admin access to approve it.
* **Favicon:** The small icon that appears in the browser tab (`favicon.ico` or `.png`).
* **Sitemap & Robots.txt:** Ensure the new Next.js site generates a `sitemap.xml` mapping your new routes, and set up a `robots.txt`.
* **301 Redirects:** *Crucial Step.* If your old site had pages like `/about-dr-sy-li-lin`, you need to set up 301 redirects in Next.js (`next.config.js`) pointing those old links to the new URLs so you don't get 404 errors and lose SEO juice.

### 4. Third-Party Integrations
* **Booking System Integration:** How are bookings currently handled? If the old site integrated directly with a clinic management software (like a CRM or scheduling API), you'll need those API keys and endpoints to wire up our new `/book-consultation` form. Currently, our form is just a visual frontend.
* **Email Service:** To make the contact form actually send emails, you'll need an API key for a service like Resend, Sendgrid, or Mailgun.
