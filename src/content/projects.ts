export type ProjectCategory = "ai" | "systems" | "fullstack" | "research";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  tech: string[];
  href: string;
  demoHref?: string;
  featured?: boolean;
  status?: string;
}

export const projects: Project[] = [
  {
    slug: "repo-agent",
    title: "Repo Agent",
    tagline: "An AI agent that reads GitHub repos and safely acts on them",
    description:
      "A real tool-calling agent loop (no framework abstraction hiding what's happening) with a live trace panel showing every tool call, and a safety gate that pauses for explicit human approval before writing anything to a repo. Read actions (list issues, check CI, summarize PRs) run immediately; write actions (comments, labels) always stop for an approve/reject step.",
    category: "ai",
    tech: ["Next.js", "TypeScript", "Gemini API", "Supabase/Postgres", "GitHub API"],
    href: "https://github.com/Adam-Shawky23/AI-agent-that-reads-and-safely-acts-on-GitHub-repos-real-tool-calling-human-approved-writes.",
    featured: true,
    status: "Active",
  },
  {
    slug: "eventflow",
    title: "EventFlow",
    tagline: "Full-stack event management and ticket booking platform",
    description:
      "A four-role (admin/organizer/participant/guest) event platform with real-time capacity-enforced bookings, an OpenStreetMap-integrated venue view, and a custom Biased Matrix Factorization recommendation engine written from scratch -- no ML libraries. Built end to end: auth, uploads, messaging, and CI/CD.",
    category: "fullstack",
    tech: ["NestJS", "Prisma", "PostgreSQL", "React", "Vite", "Leaflet.js"],
    href: "https://github.com/Adam-Shawky23/event-flow",
    demoHref: "https://eventflowfg.netlify.app",
    featured: true,
  },
  {
    slug: "d3-agentic-evasion-detection",
    title: "D3-Agentic Evasion Detection",
    tagline: "Fine-tuned transformers vs. a custom 4-agent LLM reasoning pipeline",
    description:
      "A 3-class NLP system detecting whether political answers evade the question. Benchmarks fine-tuned BERT/DistilBERT/DeBERTa-v3 against a small open-weight LLM used zero-shot and inside a from-scratch 4-agent reasoning pipeline (question intent -> answer content -> gap analysis -> decision), plus a DSPy-optimized variant and a full per-agent ablation study.",
    category: "research",
    tech: ["PyTorch", "Transformers", "DSPy", "Qwen3.5", "BERT/DeBERTa"],
    href: "https://github.com/Adam-Shawky23/d3-agentic-evasion-detection",
    featured: true,
  },
  {
    slug: "kindred",
    title: "Kindred",
    tagline: "A Facebook-style social network, built from scratch",
    description:
      "An independent full-stack social platform covering activity feeds, a friend graph, profiles, comments, reactions, post sharing, and notifications. Enforces three-tier post visibility (public/friends/private) server-side in the query layer rather than the view, implements cursor-based pagination with a tie-breaker to prevent duplicate rows, and backs rotating refresh tokens with a Redis revocation list for instant logout. 121 automated tests across server and client.",
    category: "fullstack",
    tech: ["React", "TypeScript", "Node.js/Express", "PostgreSQL/Prisma", "Redis"],
    href: "https://github.com/Adam-Shawky23/Kindred",
  },
  {
    slug: "threadflow-jms",
    title: "ThreadFlow-JMS",
    tagline: "A Unix job management system built from scratch in C",
    description:
      "Multi-process job scheduler with dynamically-scaling process pools, named-pipe IPC, and POSIX signal handling (SIGSTOP/SIGCONT/SIGTERM). Implements non-blocking pipe polling, signal-safe shutdown, and a reconnect-safe console protocol -- low-level systems programming with no shortcuts.",
    category: "systems",
    tech: ["C", "POSIX", "fork/exec", "Named Pipes", "Signals"],
    href: "https://github.com/Adam-Shawky23/ThreadFlow-JMS",
  },
  {
    slug: "plan-and-execute-agent",
    title: "Plan-and-Execute Agent",
    tagline: "A local-only autonomous agent -- zero cloud API keys",
    description:
      "A from-scratch agent that decomposes a complex task into an ordered list of subtasks, works through each one with a reason-tool-observe loop, then synthesizes a final answer. Runs entirely against a local Ollama model (Qwen2.5) with built-in shell, filesystem, DuckDuckGo search, and URL-fetch tools.",
    category: "ai",
    tech: ["Python", "Ollama", "Qwen2.5", "pytest"],
    href: "https://github.com/Adam-Shawky23/Plan-and-Execute-Agent",
  },
  {
    slug: "reflection-agent",
    title: "Reflection Agent",
    tagline: "A code agent that generates, runs, critiques, and revises its own code",
    description:
      "A local coding agent implementing the reflection design pattern: generate Python code, execute it to capture real output, prompt the model to critique its own result, then decide whether to stop or revise with that critique fed back in as context. Runs fully offline against a local Ollama model, with conservative verdict parsing that requires an explicit success signal before stopping.",
    category: "ai",
    tech: ["Python", "Ollama", "pytest"],
    href: "https://github.com/Adam-Shawky23/Reflection-Agent",
  },
  {
    slug: "bert-clarity-classifier",
    title: "Fine-Tuning Transformers From Scratch",
    tagline: "A backbone-agnostic PyTorch training loop, no Trainer API",
    description:
      "A from-scratch PyTorch fine-tuning pipeline applied to two transformer architectures -- BERT and DeBERTa -- to classify political interview answers by clarity (Clear Reply / Ambivalent / Clear Non-Reply). Implements the full training loop manually: weighted cross-entropy for class imbalance, gradient accumulation, linear warmup scheduling, and early stopping with best-weight restoration.",
    category: "research",
    tech: ["PyTorch", "Transformers", "BERT", "DeBERTa"],
    href: "https://github.com/Adam-Shawky23/bert-clarity-classifier",
  },
  {
    slug: "prompt-engineering-llm-scaling",
    title: "Prompt Engineering at Scale",
    tagline: "12-experiment grid search across model size x prompting strategy",
    description:
      "A systematic study of zero-shot, few-shot, chain-of-thought, and few-shot+CoT prompting across three Qwen3.5 model sizes with zero fine-tuning -- isolating how much prompt design vs. model scale actually matters, with subgroup and error analysis on the best configuration.",
    category: "research",
    tech: ["PyTorch", "Transformers", "Qwen3.5", "Pandas", "Matplotlib"],
    href: "https://github.com/Adam-Shawky23/prompt-engineering-llm-scaling",
  },
  {
    slug: "streamly",
    title: "Streamly",
    tagline: "A full-stack Netflix-style streaming app, built from scratch",
    description:
      "A personal full-stack project covering the whole stack end to end: JWT authentication, multiple profiles per account, a Node.js/Express API, and a React frontend with a live, browsable catalog UI modeled on Netflix's interface.",
    category: "fullstack",
    tech: ["React", "Node.js", "Express", "JWT"],
    href: "https://github.com/Adam-Shawky23/streamly-netflix-clone",
  },
  {
    slug: "stayfinder",
    title: "StayFinder",
    tagline: "An Airbnb-style stay-booking app, built with React",
    description:
      "A responsive accommodation booking app: search and filter listings by location, dates, and preferences, browse detail pages with galleries and reviews, book date ranges with live price calculations, manage a wishlist, and review past bookings. Backed by a mocked API layer (MSW) and an interactive Leaflet map.",
    category: "fullstack",
    tech: ["React 19", "React Router", "Tailwind CSS", "MSW", "Leaflet"],
    href: "https://github.com/Adam-Shawky23/StayFinder-AirBnb-Clone-",
  },
  {
    slug: "travel-log",
    title: "Travel Log",
    tagline: "A full-stack trip-logging app with map pins and public sharing",
    description:
      "A travel journal app: log trips with click-to-pin locations on a Leaflet map (no API keys required), attach validated photos via Multer, and toggle any trip public for a no-login share link with one-click email/WhatsApp sharing. JWT auth with bcrypt-hashed passwords, and ownership enforced server-side -- 403 on someone else's trip, 404 (not 403) on private ones to avoid leaking existence. Covered by Jest/Supertest on the API and Vitest/RTL on the frontend.",
    category: "fullstack",
    tech: ["React", "Vite", "Node.js/Express", "MongoDB/Mongoose", "Leaflet", "JWT"],
    href: "https://github.com/Adam-Shawky23/Travel-Log",
  },
  {
    slug: "muscleup",
    title: "MuscleUp",
    tagline: "A native iOS workout logger I built for my own powerlifting training",
    description:
      "Notes, but for the gym. A SwiftUI + SwiftData iPhone and iPad app: one-tap \"up next\" workouts that follow a training rotation, sets pre-filled with last session's numbers, live PR detection, and a records screen that puts squat, bench and deadlift first. Body weight and goals sit next to strength, so weight class and progress read together. Offline first -- data lives on the phone and syncs to a Supabase account (email auth, Postgres row-level security) after every workout. No third-party dependencies; 114 Swift Testing tests.",
    category: "fullstack",
    tech: ["Swift", "SwiftUI", "SwiftData", "Supabase", "Swift Testing"],
    href: "https://github.com/Adam-Shawky23/Muscle-Up-Project",
    demoHref: "/projects/muscleup-demo.mp4",
  },
  {
    slug: "live-screen-pond",
    title: "Live Screen Pond",
    tagline: "A live koi pond wallpaper for Mac, where the fish dance to music",
    description:
      "A native macOS app that draws a koi pond behind the desktop icons. The fish flee the mouse and play dead when caught, and when one of two chosen songs plays they perform a choreographed show in time with it: a street party with a singing koi, or a slow show in the dark with spotlights. A Core Audio tap listens for bass hits, and a beat clock tests a range of tempos against the last 12 seconds to stay on the beat. Every fish, ripple and light is drawn live with Metal shaders, with no image or video files. No third-party dependencies; 35 XCTest tests.",
    category: "systems",
    tech: ["Swift", "Metal", "Core Audio", "AppKit", "XCTest"],
    href: "https://github.com/Adam-Shawky23/Live-Screen-Pond",
    demoHref: "/projects/live-screen-pond-demo.mp4",
  },
  {
    slug: "fresh-cut-hairstyle-tryon",
    title: "Fresh Cut",
    tagline: "AI hairstyle try-on for a real barbershop",
    description:
      "Customers snap a selfie, pick a cut (skin fade, buzz cut, afro, braids...) or describe their own, and FLUX.1 Kontext shows them wearing it while keeping their face, clothes and background intact. They star favourites in a lookbook and show the barber. Runs entirely on free tiers: an Express API chains pluggable AI providers (Hugging Face Space, then Cloudflare Workers AI, then optional fal.ai/Gemini) with a 5-minute busy cooldown, a per-connection fair-use limiter, and AbortSignal cancellation so abandoned generations don't burn quota. No accounts, no database, photos never stored; installable PWA for iOS and Android. 115 tests.",
    category: "ai",
    tech: ["React", "TypeScript", "Node.js/Express", "FLUX.1 Kontext", "Vitest"],
    href: "https://github.com/Adam-Shawky23/Barber-Cuts-Demo",
  },
  {
    slug: "hurghada-explore",
    title: "Hurghada Explore",
    tagline: "A live booking website for a Red Sea tour company",
    description:
      "A production site for a real tour operator in Hurghada, Egypt: desert safaris, private speedboats, island hopping and day trips. Built by hand in HTML, CSS and vanilla JavaScript with no framework. A booking widget adapts to each tour (group-size limits, tour-specific fields) and turns the request into a pre-filled WhatsApp or email message, so customers book in one tap with no prepayment. Over 80 pages across English, German and Russian (hreflang), with dedicated tour pages, travel guides, schema.org structured data (TouristTrip, FAQPage, ratings) and a sitemap for SEO, plus GA4 conversion tracking on every booking click, a tour-video lightbox and a Three.js hero effect. Installable as a PWA.",
    category: "fullstack",
    tech: ["HTML", "CSS", "JavaScript", "Three.js", "SEO / schema.org", "GA4"],
    href: "https://www.hurghada-explore.com",
  },
  {
    slug: "automated-short-form-video-pipeline",
    title: "Automated Short-Form Video Pipeline",
    tagline: "A one-line idea in, a finished captioned video out",
    description:
      "An end-to-end n8n pipeline that turns a single spreadsheet row into a finished short-form video with zero manual editing: a GPT-4o agent writes per-scene prompts, FLUX.1 generates stills, Runway animates them into clips (with a deactivated Kling branch kept as a live A/B comparison), a Gemini Flash 2.0 agent directs ElevenLabs sound design, and Creatomate composites the final render before it's uploaded to YouTube unlisted for review.",
    category: "ai",
    tech: ["n8n", "GPT-4o", "Runway", "ElevenLabs", "Creatomate"],
    href: "https://github.com/Adam-Shawky23/Automated-Short-Form-Video-Pipeline",
  },
  {
    slug: "voice-image-shopping-assistant",
    title: "Voice & Image Shopping Assistant",
    tagline: "Order by text, voice note, or photo -- all on WhatsApp",
    description:
      "An AI shopping assistant for a fashion brand's WhatsApp channel that takes orders through typed text, a voice note, or a photo of the item a customer wants -- Whisper transcribes voice, Gemini Vision recognizes products from photos, and the workflow checks live inventory before confirming an order.",
    category: "ai",
    tech: ["n8n", "Twilio WhatsApp API", "Whisper", "Gemini Vision"],
    href: "https://github.com/Adam-Shawky23/Voice-Image-Shopping-Assistant-for-WhatsApp",
  },
  {
    slug: "voice-ai-meeting-scheduler",
    title: "Voice AI Meeting Scheduler",
    tagline: "The action layer behind a voice AI phone assistant",
    description:
      "A webhook-driven workflow that takes structured fields extracted mid-call by a voice AI platform and turns them into a real scheduled meeting: an LLM agent books the Google Calendar event with correct timezone handling, logs it to Sheets, and fires confirmation emails to both parties -- closing the loop from conversation to calendar.",
    category: "ai",
    tech: ["n8n", "GPT-3.5", "Google Calendar API", "Google Sheets API"],
    href: "https://github.com/Adam-Shawky23/Voice-AI-Meeting-Scheduler-Calendar-Sheets-Email-n8n-GPT-3.5-",
  },
  {
    slug: "instagram-dm-customer-service-bot",
    title: "Instagram DM Customer Service Bot",
    tagline: "AI-handled Instagram DMs for a fashion brand, with human handoff",
    description:
      "An AI customer service agent that runs a fashion brand's Instagram DMs end to end -- product Q&A, order requests, sizing, and FAQs -- built on Gemini agent nodes in n8n, with a smart handoff to a human teammate via Telegram whenever the bot shouldn't resolve the conversation itself.",
    category: "ai",
    tech: ["n8n", "Gemini", "ManyChat API", "Telegram Bot API"],
    href: "https://github.com/Adam-Shawky23/Instagram-Brand-AI-Customer-Service-Chatbot-for-Instagram-DMs",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
