# Silver Gap AI

I need to create a landing page for my AI consulting business. Here is a summary of what we do. I need to have individual sections for each workshop to store subscription and student information and serve as a repository for training materials, to include:

checklists
study guides
quizzes

The Silver Gap — Complete Business Summary

Business Identity

Name: The Silver Gap

Domain: thesilvergap.com

Founder/Lead Instructor: Gregg Maynard

Tagline: "Bridge the silver gap — turn experience into leverage with AI."

Type: AI consulting and training business

Mission

Help experienced, older workforce professionals (primarily 45–70) who have little or no AI skill become confident and productive with AI tools. Simultaneously, help companies retain institutional expertise and upgrade team productivity through practical AI workflows, training, and enablement programs.

The Core Problem Being Solved

There's a growing gap in the workforce: the people with the deepest professional experience — decades of judgment, relationships, and domain knowledge — are the ones least supported in learning AI tools. Most existing AI training is designed for younger, tech-native audiences. It moves too fast, uses too much jargon, and assumes baseline technical comfort that many experienced professionals don't have.

The "silver gap" is this divide between experienced professionals who have the most to gain from AI and the lack of training designed for how they actually learn. This business bridges that gap.

Target Audiences

Individuals (B2C)

Age range: 45–70

Profile: Experienced professionals — project managers, directors, HR leaders, operations managers, executives

Mindset: Anxious about "AI replacing them," overwhelmed by hype, prefer step-by-step guidance over self-directed learning

Key fears: Job displacement, privacy concerns, feeling "not technical enough," being talked down to

Motivation: Stay relevant, get promoted, save time, not be left behind by colleagues who are already using AI

Companies (B2B)

Profile: HR/L&D leaders, Operations directors, small-to-mid-size business owners

Motivation: Upskill teams without causing chaos, retain experienced employees, increase productivity, develop AI governance policies

Key concern: How to roll out AI training across a team without overwhelming people or creating compliance risks

Brand & Tone

Clear, calm, confidence-building — never hype-driven or intimidating

Zero jargon — everything explained in plain language

Practical and respectful — acknowledges that experienced professionals are intelligent people who just need the right guide

Positioning: Experience is an advantage, not a liability. AI amplifies expertise rather than replacing it.

Visual identity: Slate gray primary palette with subtle orange accents, high contrast, generous spacing, readable typography (18px+ base font), modern but not trendy

Services & Products

For Individuals

Package Price Format AI Work Starter $197 90-minute 1:1 private video session, tailored to the learner's role/industry, 3-5 custom AI workflows, recording + notes, 1 week follow-up support 4-Week Small Group Cohort $497 4 weekly 90-min live sessions, max 8 participants, hands-on exercises with real work, peer community, certificate of completion, lifetime access to materials Custom Coaching Package Custom Flexible schedule, tailored curriculum, ongoing 1:1 support, progress tracking

For Companies

Package Price Format Team Workshop (Half-Day) $2,497 4-hour interactive workshop, customized to team workflows, up to 20 participants, AI policy overview, post-workshop action plan, 30-day follow-up Workflow Design Custom Process audit, AI opportunity mapping, custom workflow design, team training, documentation, quarterly optimization AI Enablement Program Custom Executive alignment, department-specific tracks, internal champion program, AI policy development, 90-day dedicated support

Methodology: Assess → Train → Apply → Measure

Assess — Understand the learner's current skills, concerns, and where AI can make the biggest impact in their specific work

Train — Hands-on, step-by-step learning designed for how they learn best. No jargon, real tools, real tasks

Apply — Practice with their own work. Build AI into daily workflows with guided support

Measure — Track time saved, quality gained, and confidence built. Quantify the ROI

Business Goals (Priority Order)

Generate qualified leads — both individual professionals and company decision-makers

Educate visitors — with clear, non-intimidating content designed for older learners

Sell training packages online — via Stripe checkout (self-service purchasing)

Build credibility — through case studies, testimonials, methodology, and instructor bio

Key Differentiators

Audience-specific: Not generic AI training — specifically designed for experienced professionals who don't consider themselves "tech people"

Real work, not homework: Training uses the learner's actual tasks and projects, not contrived exercises

Small groups, personal attention: Cohorts capped at 8 people; no one gets left behind

Privacy-first: Teaches what's safe to share with AI and what isn't — a major concern for this audience

No condescension: Respects the intelligence and experience of learners; treats AI as an addition to their toolkit, not a replacement

Satisfaction guarantee: Full refund after session one if not satisfied

Content & Resources

Free Resources (gated by email capture)

AI Starter Checklist — 10 safe first use-cases, 5 privacy do's and don'ts, 3-step prompt formula

3-Step Prompt Formula Guide — Context + Task + Format = great results

AI Privacy Quick Guide — What's safe to share and what isn't

AI Tools Comparison Chart — ChatGPT vs Copilot vs Gemini and others

Blog Topics (already drafted)

"Getting Started with AI: A No-Nonsense Guide for Experienced Professionals"

"AI Won't Replace You — But Someone Using AI Might"

"The 3-Step Prompt Formula That Makes AI Actually Useful"

FAQ Themes (12 items covering)

"I'm not technical" → You don't need to be

"Will AI take my job?" → The real risk is not learning it

"Is my data safe?" → We teach privacy best practices

"How is this different from YouTube?" → Personalized, live, paced for you

"I tried ChatGPT and it was useless" → The difference is knowing how to prompt

Refund policy, remote availability, company payment, software requirements, timeline to results

Testimonials (Sample)

Margaret T., Senior Project Manager, 58: Was terrified of AI, now uses it daily

David R., Director of Operations: Team went from "AI will take our jobs" to "how did we work without this?"

Susan L., HR Director, 52: The step-by-step approach made all the difference; now teaches colleagues

Technical Implementation

Stack: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Supabase (Postgres + Auth), Prisma ORM, Stripe (Checkout + Webhooks), Resend (email), GA4 analytics, Vercel hosting

Content: MDX files for blog and case studies (version-controlled, no CMS dependency)

Payments: Stripe Checkout Sessions with webhook verification, idempotent processing, guest checkout with order claiming via magic link

Lead capture: Contact form (with honeypot anti-spam + rate limiting), email capture for gated resources, admin dashboard for lead management with CSV export

Auth: Supabase Auth with role-based access (USER / ADMIN)

Accessibility: WCAG 2.2 AA, keyboard-first, visible focus states, 18px base font, high contrast, large click targets

SEO: Schema.org markup (Organization, FAQPage, BlogPosting, Product), Open Graph, sitemap.xml, robots.txt

Current Build Status

The project is actively being built at ~/Projects/the-silver-gap. Completed so far:

Project scaffolding, design system (slate + orange), shadcn/ui components

Layout (header, footer, marketing layout with responsive mobile nav)

Marketing pages with real draft copy: Home, Services, Training, About, FAQ, Pricing, Contact, Resources

Contact form with validation, honeypot, and error/success states

Email capture component for gated resources

MDX content system with 3 seed blog posts

Prisma database schema (Users, Leads, Orders, Products, Prices, Refunds, Stripe Customers, Webhook Events)

Security headers, .env.example, accessible focus states, skip link

Still remaining: case studies, auth flows, API routes, Stripe integration, email templates, admin dashboard, analytics/cookie consent, legal pages, and deployment configuration.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://silver-gap-ai-bridge.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ce60ed21-b3f4-4b54-8100-e92346bd34c7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
