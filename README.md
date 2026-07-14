# Abdulrehman Khan — Portfolio (Static HTML/CSS/JS)

Pure HTML, CSS, and JavaScript — no build tools, no npm, no framework. Open `index.html` or upload the folder to any host.

## Files

```
index.html          ← Page markup (all sections)
css/style.css        ← All styles
js/data.js            ← ALL editable content lives here (see below)
js/script.js          ← All interactivity — you shouldn't need to touch this
assets/
  og-image.png        ← Social share image
  resume.pdf           ← Downloadable resume (linked from the Hero section)
  projects/             ← Drop project thumbnail images here
robots.txt
sitemap.xml
```

## Run Locally

```bash
python3 -m http.server 8000
# or
npx serve .
```
Visit `http://localhost:8000`.

## Everything Is Data-Driven

**`js/data.js` is the only file you should need to edit.** Nothing is hardcoded into the HTML — Services, Skills, Projects, Testimonials, FAQs, Blog Posts, Social Links, and Contact Details are all arrays/objects in this one file, rendered dynamically by `js/script.js`.

If an array is empty, the site automatically shows a premium **empty state** instead of fake or placeholder content — it never fabricates projects, reviews, or statistics.

### Adding a real project

Open `js/data.js`, find `const PROJECTS = []`, and add an object:

```js
const PROJECTS = [
  {
    thumbnail: "assets/projects/dental-clinic.jpg", // or "" to use the default mockup graphic
    title: "Dental Clinic Website",
    description: "A short, honest description of what was actually delivered.",
    client: "Bright Smile Dental",      // optional — omit/empty to hide
    category: "Website",                 // Website | SEO | AI Automation | AI Agent | Chatbot | Voice Agent | ...
    technologies: ["Next.js", "Tailwind CSS"],
    features: ["Online booking", "Mobile responsive", "Technical SEO"],
    liveUrl: "https://example.com",      // optional
    githubUrl: "",                        // optional
    caseStudyUrl: "",                     // optional
    completionDate: "2026-06",           // YYYY-MM
    status: "Completed",                  // "Completed" | "In Progress"
  },
];
```
The portfolio grid, project modal, and empty state all update automatically — no HTML/JS changes needed.

### Adding a real testimonial

```js
const TESTIMONIALS = [
  { name: "Real Client Name", role: "Title, Company", quote: "Their actual words." },
];
```
Leave the array empty and the testimonials section shows an honest "coming soon" message instead of the slider.

### Adding a blog post

```js
const BLOG_POSTS = [
  { title: "...", excerpt: "...", date: "2026-07-01", readTime: "6 min read", url: "https://..." },
];
```

### Services, Skills, FAQs, Process

Same pattern — edit the corresponding array/object in `js/data.js`.

## WhatsApp Integration

A floating WhatsApp button (bottom-right, always visible) opens a chat with a pre-filled message. It's configured in `js/data.js`:

```js
const SITE = {
  whatsapp: "+923271265955",       // displayed format
  whatsappDial: "923271265955",     // digits only, used to build wa.me links
  ...
};

const WHATSAPP_MESSAGES = {
  default: "Hi Abdulrehman, I found your portfolio website and I'm interested in your services. I'd like to discuss my project.",
  consultation: "Hi Abdulrehman, I'd like to book a free consultation to discuss my project.",
};
```

WhatsApp is used in four places:
1. **Floating button** (bottom-right, all pages) — opens chat with the default message.
2. **"Book a Free Consultation"** button in the Hero — opens chat with the consultation message.
3. **Contact form → "Send via WhatsApp"** — opens chat with all the form fields formatted into a message.
4. **Quick Contact card** in the Contact section.

To change the number, just update `whatsapp` and `whatsappDial` in `js/data.js` — every button updates automatically.

## Contact Form (Email + WhatsApp)

The contact form has two submit buttons:
- **Send via Email** — uses EmailJS to deliver the inquiry to `abdulrehmankhan.expert@gmail.com`.
- **Send via WhatsApp** — opens WhatsApp with the same details formatted into a message, ready to send.

### EmailJS Setup

1. Create a free account at [emailjs.com](https://emailjs.com)
2. Add an Email Service (e.g. Gmail) → note the **Service ID**
3. Create an Email Template with variables `{{from_name}}`, `{{reply_to}}`, `{{company}}`, `{{phone}}`, `{{service}}`, `{{budget}}`, `{{message}}` → note the **Template ID**
4. Copy your **Public Key** from Account settings
5. Open `js/script.js` and replace the three placeholders:
   ```js
   emailjs.init({ publicKey: "YOUR_EMAILJS_PUBLIC_KEY" });
   ...
   await emailjs.sendForm("YOUR_EMAILJS_SERVICE_ID", "YOUR_EMAILJS_TEMPLATE_ID", form);
   ```

## Resume Download

The Hero section's "Download Resume" button links to `assets/resume.pdf`. Replace that file anytime — the link never needs to change (it's read from `SITE.resumeUrl` in `js/data.js`).

## Customize Colors / Fonts

Open `css/style.css` → edit the `:root` variables at the top:

```css
:root {
  --bg: #0b0b0b;
  --blue: #3b82f6;
  --cyan: #22d3ee;
  --font-display: 'Space Grotesk', sans-serif;
  --font-sans: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```
Light mode overrides are in `html.light { ... }` right below it.

## Deploy

Any static host works — upload the whole folder:
- **Netlify / Vercel** — drag-and-drop the folder in their dashboard
- **GitHub Pages** — push to a repo, enable Pages on the branch
- **Any shared hosting** — upload via FTP to your `public_html`

No build step, no server required.

## What's Included

- Fully dynamic content architecture — one data file, no hardcoded content
- Honest empty states (no fake projects, reviews, or statistics — ever)
- Dark/light mode toggle (saved to localStorage)
- Custom cursor with magnetic hover states
- Animated SVG "automation graph" in the hero
- Scroll-reveal animations (IntersectionObserver)
- Portfolio project modal with client, features, tech stack, dates, status
- Testimonial slider (auto-hides when empty)
- FAQ accordion
- Floating WhatsApp button with tooltip and pulse animation
- Dual contact form (EmailJS + WhatsApp)
- Quick contact cards (Email + WhatsApp)
- Dynamic social links, resume link, consultation link — all driven from `js/data.js`
- JSON-LD schema (Person, LocalBusiness, FAQPage, Breadcrumb)
- Open Graph + Twitter Card meta tags
- robots.txt + sitemap.xml
- Fully responsive, accessible, reduced-motion aware

## Notes

- Icons: [Lucide](https://lucide.dev) via CDN (pinned version `0.383.0`)
- Fonts: Google Fonts (Space Grotesk, Inter, JetBrains Mono) via CDN `@import`
- Email: [EmailJS](https://emailjs.com) via CDN — no backend needed
- WhatsApp: uses the standard `wa.me` deep link — no API key or backend needed
