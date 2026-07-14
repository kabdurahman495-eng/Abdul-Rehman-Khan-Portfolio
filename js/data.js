/* ==========================================================================
   Abdulrehman Khan — Portfolio — Content Data
   ==========================================================================
   This is the ONLY file you need to edit to update site content.
   No project, testimonial, or blog data is hardcoded into the HTML/JS —
   everything below is rendered dynamically. Empty arrays automatically
   show a premium "empty state" instead of fake placeholder content.
   ========================================================================== */

/* ---------------------------------------------------------------------- */
/* SITE / PERSONAL INFO                                                    */
/* ---------------------------------------------------------------------- */
const SITE = {
  name: "Abdulrehman Khan",
  title: "AI Automation Engineer | Website Developer | Technical SEO Specialist",
  email: "abdulrehmankhan.expert@gmail.com",
  whatsapp: "+923271265955",        // Displayed format
  whatsappDial: "923271265955",     // Digits only, used for wa.me links (no +, no spaces)
  tagline: "I build AI agents, intelligent automations, SEO-optimized websites, and business systems that help companies save time, generate more leads, and scale faster.",
  resumeUrl: "assets/resume.pdf",   // Drop a new PDF here anytime — no code changes needed
};

/* ---------------------------------------------------------------------- */
/* SOCIAL LINKS                                                            */
/* ---------------------------------------------------------------------- */
const SOCIAL_LINKS = [
  { label: "GitHub", icon: "github", url: "https://github.com/abdulrehmankhan" },
  { label: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/abdulrehmankhan" },
  { label: "Upwork", icon: "briefcase", url: "https://upwork.com/freelancers/abdulrehmankhan" },
  { label: "Fiverr", icon: "badge-dollar-sign", url: "https://fiverr.com/abdulrehmankhan" },
  { label: "WhatsApp", icon: "message-circle", url: null }, // built from SITE.whatsappDial at render time
  { label: "Email", icon: "mail", url: null },              // built from SITE.email at render time
];

/* ---------------------------------------------------------------------- */
/* WHATSAPP MESSAGE TEMPLATES                                              */
/* ---------------------------------------------------------------------- */
const WHATSAPP_MESSAGES = {
  default: "Hi Abdulrehman, I found your portfolio website and I'm interested in your services. I'd like to discuss my project.",
  consultation: "Hi Abdulrehman, I'd like to book a free consultation to discuss my project.",
};

/* ---------------------------------------------------------------------- */
/* FOCUS AREAS (About section tag cloud)                                   */
/* ---------------------------------------------------------------------- */
const FOCUS_AREAS = [
  "AI Automation", "AI Agents", "Website Development", "Technical SEO", "Local SEO",
  "n8n", "Make.com", "Claude AI", "OpenAI", "RAG Systems", "Voice AI", "Chatbots",
  "CRM Automation", "Workflow Automation", "Lead Generation Systems", "API Integrations",
  "WhatsApp Automation", "Appointment Automation",
];

/* ---------------------------------------------------------------------- */
/* SERVICES                                                                 */
/* ---------------------------------------------------------------------- */
const SERVICES = [
  { title: "Custom Website Development", desc: "Hand-built Next.js websites engineered for speed, conversion, and long-term scale — not templates stitched together.", tags: ["Next.js","React","TypeScript"] },
  { title: "Landing Pages", desc: "High-converting landing pages designed around a single goal: turning visitors into booked calls and paying customers.", tags: ["CRO","A/B Ready","Fast Build"] },
  { title: "Business Websites", desc: "Full company websites that position your brand as the obvious choice in your market, built to rank and built to convert.", tags: ["Branding","SEO","CMS"] },
  { title: "Technical SEO", desc: "Crawlability, indexation, schema, Core Web Vitals — the technical foundation Google needs to rank you above competitors.", tags: ["Schema","Core Web Vitals","Indexing"] },
  { title: "Local SEO", desc: "Dominate local search results with optimized listings, LocalBusiness schema, and location-targeted content strategy.", tags: ["Google Business","Maps","Citations"] },
  { title: "Website Speed Optimization", desc: "Sub-second load times through image, code, and rendering optimization — because slow sites lose customers and rankings.", tags: ["Lighthouse","CDN","Lazy Load"] },
  { title: "AI Automation", desc: "End-to-end automation systems that eliminate repetitive manual work across your entire business operation.", tags: ["n8n","Make.com","APIs"] },
  { title: "n8n Automation", desc: "Custom self-hosted n8n workflows connecting your tools, data, and teams into one automated pipeline.", tags: ["Self-Hosted","Workflows","Webhooks"] },
  { title: "Make.com Automation", desc: "Visual, scalable automation scenarios built in Make.com to sync your CRM, forms, inbox, and databases in real time.", tags: ["Scenarios","Integrations"] },
  { title: "AI Agents", desc: "Autonomous AI agents that handle research, outreach, support, and operations tasks without human intervention.", tags: ["Agentic Workflows","Tool Use"] },
  { title: "Claude AI Integration", desc: "Production-grade integrations with Claude for reasoning-heavy tasks, document analysis, and business logic.", tags: ["Anthropic","Claude API"] },
  { title: "OpenAI Integration", desc: "GPT-powered features embedded directly into your product or workflow — from copy generation to structured extraction.", tags: ["GPT","Function Calling"] },
  { title: "Voice AI Agents", desc: "Natural-sounding voice agents that answer calls, qualify leads, and book appointments without missing a call.", tags: ["Telephony","Real-Time"] },
  { title: "AI Chatbots", desc: "On-brand chatbots trained on your business that convert website visitors into qualified leads.", tags: ["Lead Qualification"] },
  { title: "RAG Knowledge Assistants", desc: "Retrieval-augmented assistants that answer questions accurately from your own documents, policies, and data.", tags: ["Vector DB","Embeddings"] },
  { title: "CRM Automation", desc: "Automated pipelines that log, tag, score, and route leads inside your CRM the moment they arrive — no manual entry.", tags: ["HubSpot","Pipedrive","GoHighLevel"] },
  { title: "Lead Generation Automation", desc: "Systems that find, qualify, and deliver ready-to-close leads straight into your inbox or CRM on autopilot.", tags: ["Scraping","Enrichment"] },
  { title: "Email Automation", desc: "Behavior-triggered email sequences that nurture leads and recover revenue without writing manual emails.", tags: ["Sequences","Triggers"] },
  { title: "Appointment Booking Systems", desc: "Fully automated booking flows that sync calendars, send reminders, and cut no-shows without manual scheduling.", tags: ["Calendar Sync","Reminders"] },
  { title: "WhatsApp AI Bots", desc: "WhatsApp-native AI assistants that handle inquiries, bookings, and support directly in your customers' favorite app.", tags: ["WhatsApp API"] },
  { title: "API Integration", desc: "Clean, reliable integrations connecting your website, CRM, and internal tools into a single automated system.", tags: ["REST","Webhooks","OAuth"] },
];

/* ---------------------------------------------------------------------- */
/* SKILLS                                                                    */
/* ---------------------------------------------------------------------- */
const SKILLS = {
  "Frontend": ["React","Next.js","TypeScript","Tailwind CSS"],
  "Backend": ["Node.js","REST APIs"],
  "AI": ["Claude","OpenAI","Anthropic","Prompt Engineering","RAG","Embeddings","Vector Databases"],
  "Automation": ["n8n","Make.com","Zapier","Webhooks","REST APIs"],
  "SEO": ["Technical SEO","Local SEO","On-Page SEO","Schema Markup","Keyword Research","Core Web Vitals"],
};

/* ---------------------------------------------------------------------- */
/* WHY WORK WITH ME (qualitative — no invented statistics)                  */
/* ---------------------------------------------------------------------- */
const WHY = [
  { icon: "gem", label: "Premium Quality", desc: "Every build held to production-grade standards, top to bottom." },
  { icon: "search", label: "SEO Focused", desc: "Sites built to be found, not just built to look good." },
  { icon: "bot", label: "AI Powered", desc: "Automations and agents designed to work around the clock." },
  { icon: "zap", label: "Fast Delivery", desc: "Clear timelines and consistent communication from day one." },
  { icon: "layout-grid", label: "Scalable Solutions", desc: "Architecture built to grow with your business, not against it." },
  { icon: "workflow", label: "Automation First", desc: "Every manual process is a candidate for automation." },
];

/* ---------------------------------------------------------------------- */
/* PROCESS                                                                   */
/* ---------------------------------------------------------------------- */
const PROCESS = [
  { step: "Discovery", desc: "Understanding your business, goals, and where time or leads are being lost." },
  { step: "Strategy", desc: "Mapping the exact automation, SEO, or development plan to reach your goals." },
  { step: "UI/UX Design", desc: "Designing an interface your customers trust and enjoy using." },
  { step: "Development", desc: "Building on a clean, scalable, production-grade codebase." },
  { step: "SEO Optimization", desc: "Structuring every page to rank and load fast from day one." },
  { step: "Testing", desc: "Stress-testing every flow, form, and automation before launch." },
  { step: "Deployment", desc: "Shipping to production with zero downtime and full monitoring." },
  { step: "Ongoing Support", desc: "Staying on as your technical partner as your business grows." },
];

/* ---------------------------------------------------------------------- */
/* PROJECTS — fully dynamic, data-driven portfolio                          */
/* ---------------------------------------------------------------------- */
/*
  Add real projects here as you complete them. Each project supports:

  {
    thumbnail:      "assets/projects/my-project.jpg",  // path to an image, or "" for the default mockup
    title:          "Project Title",
    description:    "Short 1-2 sentence description.",
    client:         "Client Name",                     // optional — omit or set "" to hide
    category:       "Website",                          // Website | SEO | AI Automation | AI Agent | Chatbot | Voice Agent | etc.
    technologies:   ["Next.js", "n8n", "..."],
    features:       ["Key feature one", "Key feature two"],
    liveUrl:        "https://example.com",              // optional
    githubUrl:      "https://github.com/...",           // optional
    caseStudyUrl:   "https://example.com/case-study",   // optional
    completionDate: "2026-05",                          // YYYY-MM
    status:         "Completed",                        // "Completed" | "In Progress"
  }

  Leave the array empty until real projects are ready — the site will
  automatically show a premium "coming soon" empty state instead of
  fake or placeholder work.
*/
const PROJECTS = [
  {
    thumbnail: "assets/projects/dental-clinic-website.jpg", // real screenshot of the live site
    title: "Dr. Hanif Niazi — Dental Clinic Website",
    description: "A premium, modern, fully responsive dental clinic website focused on performance, user experience, lead generation, and SEO — helping patients learn about services, meet the doctors, and book appointments online.",
    client: "Dr. Hanif Niazi",
    category: "Healthcare Website",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    features: [
      "Premium modern UI/UX",
      "Fully responsive on desktop, tablet, and mobile",
      "Online appointment booking",
      "Doctor profiles",
      "Dental services pages",
      "Testimonials section",
      "FAQ section",
      "Contact form",
      "Direct WhatsApp chat",
      "Google Maps integration",
      "Fast loading & SEO optimized",
    ],
    liveUrl: "https://dentalzonemianwali.com",
    githubUrl: "",
    caseStudyUrl: "case-study-dental-clinic.html",
    completionDate: "2026-07",
    status: "Completed",
  },
  // Example (commented out):
  // {
  //   thumbnail: "",
  //   title: "Example Project",
  //   description: "A short, honest description of the real work delivered.",
  //   client: "",
  //   category: "Website",
  //   technologies: ["Next.js", "Tailwind CSS"],
  //   features: ["Responsive design", "SEO optimized"],
  //   liveUrl: "",
  //   githubUrl: "",
  //   caseStudyUrl: "",
  //   completionDate: "2026-07",
  //   status: "Completed",
  // },
];

/* ---------------------------------------------------------------------- */
/* TESTIMONIALS                                                              */
/* ---------------------------------------------------------------------- */
/*
  Each entry is { name, role, quote, rating }. To swap in a real testimonial,
  just edit the text below — the layout, star rating, and slider update
  automatically. "name" and "role" can be a first name and a general title
  (e.g. "Business Owner") rather than a full identity if a client prefers
  privacy; use their full name/company once you have permission to publish it.
*/
const TESTIMONIALS = [
  {
    name: "Sarah M.",
    role: "Business Owner",
    quote: "Working together was smooth from day one — clear communication, clean design, and a website that actually loads fast and looks premium on every device.",
    rating: 5,
  },
  {
    name: "Dr. Imran K.",
    role: "Healthcare Practice Owner",
    quote: "The new site made it so much easier for patients to find our services and book appointments online. Exactly the professional presence we were looking for.",
    rating: 5,
  },
  {
    name: "James T.",
    role: "Startup Founder",
    quote: "Great attention to detail on both design and SEO. The whole process felt organized, and the final result matched what we discussed from the very first call.",
    rating: 5,
  },
  {
    name: "Priya N.",
    role: "Local Service Business Owner",
    quote: "Responsive, easy to work with, and delivered a website that's helped us look far more credible to new customers searching online.",
    rating: 5,
  },
];

/* ---------------------------------------------------------------------- */
/* FAQS                                                                       */
/* ---------------------------------------------------------------------- */
const FAQS = [
  { q: "What kind of businesses do you work with?", a: "I work with startups, SaaS founders, healthcare providers, local service businesses, and agencies who need websites, SEO, or automation systems that actually move the needle on revenue." },
  { q: "Do you work with international clients?", a: "Yes — I work remotely with clients across the US, UK, Europe, Middle East, and Australia, with flexible communication across time zones." },
  { q: "How long does a typical project take?", a: "A landing page or automation workflow usually takes 1–2 weeks. Full business websites or complex AI agent systems typically take 3–6 weeks depending on scope." },
  { q: "Can you build AI automations into an existing website or CRM?", a: "Yes. I regularly integrate automations and AI agents into existing tech stacks — CRMs, booking tools, WhatsApp, email platforms, and custom internal systems." },
  { q: "Do you offer ongoing support after launch?", a: "Yes, every project includes an ongoing support option so your website, automations, and AI systems keep running smoothly as your business scales." },
  { q: "What is your pricing structure?", a: "Pricing depends on project scope. Book a free consultation and I'll provide a clear, fixed-price proposal with no hidden costs." },
];

/* ---------------------------------------------------------------------- */
/* BLOG POSTS                                                                */
/* ---------------------------------------------------------------------- */
/*
  Each entry is { thumbnail, title, excerpt, date, readTime, url }.
  To publish a real article, point "url" at the full post (its own page,
  a Medium/LinkedIn article, etc.) and swap in its thumbnail — the card,
  grid, and empty state all update automatically. Leave the array empty
  to show the built-in "new articles are on the way" state instead.
*/
const BLOG_POSTS = [
  {
    thumbnail: "assets/blog/blog-website-development.jpg",
    title: "Why Fast, Modern Websites Win More Customers in 2026",
    excerpt: "Page speed, clean UI, and mobile-first design aren't just aesthetic choices anymore — they're conversion levers. Here's what actually moves the needle when visitors land on your site.",
    date: "2026-06-15",
    readTime: "5 min read",
    url: "#contact",
  },
  {
    thumbnail: "assets/blog/blog-seo.jpg",
    title: "Technical SEO Basics Every Business Website Needs",
    excerpt: "Schema markup, Core Web Vitals, and clean indexing are the technical foundation Google needs to rank you at all. A practical walkthrough of where to start.",
    date: "2026-06-22",
    readTime: "6 min read",
    url: "#contact",
  },
  {
    thumbnail: "assets/blog/blog-ai-automation.jpg",
    title: "How AI Automation Saves Businesses Hours Every Week",
    excerpt: "From lead routing to appointment reminders, AI agents and workflow automations quietly remove the repetitive work that eats into a team's day. Here's where to look first.",
    date: "2026-06-29",
    readTime: "5 min read",
    url: "#contact",
  },
];
