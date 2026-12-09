# Automated Welcome Email Sequence — 3-Part Nurture

**Owner:** Sam (Marketing) · **Task #23** · **For:** ConvertKit or Mailchimp automation
**Goal:** Convert new newsletter subscribers into booked discovery calls.
**Trigger:** New subscriber added to list (tag: `newsletter-signup`).
**Cadence:** Email 1 immediately, Email 2 Day 2, Email 3 Day 5.

---

## Automation setup (ConvertKit / Mailchimp)

- **Trigger:** Subscriber joins form "Newsletter Signup" (or tag `newsletter-signup`).
- **Sequence:** 3 emails, one per step above.
- **Exit condition:** Subscriber books a discovery call (tag `booked-call`) → remove from sequence.
- **From name:** Rey Pulgo · **Reply-to:** rey@reypulgo.com
- **UTM:** all CTAs use `?utm_source=newsletter&utm_medium=email&utm_campaign=welcome_seq&utm_content=emailN`

---

## Email 1 — Welcome + core services (send immediately)

**Subject:** Welcome — here's how I help operators scale with AI
**Preview text:** The 3 things I do for clients, and what to expect from this list.

**Body:**

Hi {{first_name | there}},

Thanks for subscribing. You'll get practical, no-fluff notes on business operations, AI automation, and CRM — straight from real client work.

Quick intro: I'm Rey Pulgo. I help founders and operators scale without adding headcount, by standardizing operations and automating the repetitive work.

The three things I do most:

1. **Operations Frameworks** — SOPs, dispatch boards, and reporting cadences that lift project completion from ~60% to 98%+ (see the retail ops case study).
2. **AI Automation Pipelines** — multi-agent content, intake, and follow-up systems that cut manual hours by 80–90%.
3. **CRM & Revenue Engines** — consolidating fragmented tools (Sheets, Gmail, Calendly, Trello) into one GoHighLevel system that responds in under 2 minutes.

**What to expect from this list:** one short email every 1–2 weeks. Real numbers, real systems, no hype. Unsubscribe anytime.

**CTA:** Want to see if this fits your business? [Book a free 20-min discovery call →](https://reypulgo.com/contact?utm_source=newsletter&utm_medium=email&utm_campaign=welcome_seq&utm_content=email1)

Best,
Rey

---

## Email 2 — Top AI workflow case study (send Day 2)

**Subject:** How a 5-person agency cut content time 90% with an AI pipeline
**Preview text:** 20 hours → 2 hours per piece. Here's the architecture.

**Body:**

Hi {{first_name | there}},

Yesterday I promised real numbers. Here's one of my favorite builds.

A growing content agency had 5 people spending 80% of their time on repetitive work — topic research, drafting, editing, formatting, and multi-platform publishing. Burnout was high, output was inconsistent, and they couldn't scale without hiring.

**What we built:** an end-to-end automated content system using GoHighLevel, Airtable, Notion, and Zapier. A modular AI agent pipeline:

Research Agent → Outline Agent → Draft Agent → Edit Agent → Format Agent → Publish Agent

Each agent uses eval-driven prompts with human-in-the-loop checkpoints. Reusable templates for 6 content types (blog, LinkedIn, Twitter/X, newsletter, video script, case study).

**The results:**
- 90% reduction in content production time (20 hrs → 2 hrs per piece)
- 3x content output with the same 5-person team
- Consistent brand voice across all 6 platforms
- Zero burnout reports in 6 months post-launch
- New revenue stream: white-label content service for clients

**Key takeaway:** AI doesn't replace your team — it removes the drudgery so they can focus on strategy and creativity. The right architecture makes it reliable, not experimental.

**CTA:** Curious what this would look like for your content or ops? [Read the full case study →](https://reypulgo.com/blog/ai-content-pipeline-how-we-cut-production-time-90?utm_source=newsletter&utm_medium=email&utm_campaign=welcome_seq&utm_content=email2)

Or skip straight to a call: [Book a discovery call →](https://reypulgo.com/contact?utm_source=newsletter&utm_medium=email&utm_campaign=welcome_seq&utm_content=email2_call)

Best,
Rey

---

## Email 3 — Direct booking link (send Day 5)

**Subject:** Ready to talk? Here's how to book 20 minutes with me
**Preview text:** No pitch, no pressure — just a working session on your ops/AI.

**Body:**

Hi {{first_name | there}},

You've seen how I work and what the numbers look like. If any of this maps to a bottleneck you're hitting — slow lead response, messy ops, content that doesn't scale, a CRM held together with spreadsheets — I'd like to hear about it.

**The offer:** a free 20-minute discovery call. No pitch deck, no pressure. We'll map your current process, identify the highest-ROI automation or standardization, and you'll leave with a concrete next step whether or not we work together.

**How to book:** [Pick a time that works for you →](https://reypulgo.com/contact?utm_source=newsletter&utm_medium=email&utm_campaign=welcome_seq&utm_content=email3)

If now isn't the right time, no worries — stay on the list and keep reading. I'll be here.

Best,
Rey

P.S. Reply to this email with "OPS", "AI", or "CRM" and I'll send you the most relevant resource I have for that topic.

---

## Metrics to track

- Open rate per email (target: E1 45%+, E2 35%+, E3 30%+)
- Click-through on booking CTA (target: 5%+ on E3)
- Discovery calls booked from sequence (target: 3–5% of new subscribers)
- Unsubscribe rate (keep under 1% per email)

## Open items

- Confirm ConvertKit vs Mailchimp selection and create form + sequence.
- Replace placeholder `{{first_name}}` merge tag per provider syntax.
- Add `booked-call` tag automation to exit subscribers from sequence.
- Optional: add a lead magnet (e.g., "Ops Audit Checklist") as Email 1 incentive — proposed as separate idea.
