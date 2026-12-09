export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  published: string; // ISO date
  readMinutes: number;
  category: string;
  body: BlogSection[];
}

export const blogContent: { intro: string; posts: BlogPost[] } = {
  intro: "Insights on AI automation, operations, and CRM from real client projects.",
  posts: [
    {
      slug: "ai-content-pipeline-how-we-cut-production-time-90",
      title: "How We Cut Content Production Time by 90% with an AI Agent Pipeline",
      metaDescription: "A behind-the-scenes look at the 6-agent AI content pipeline that took a 5-person agency from 20 hours to 2 hours per piece.",
      published: "2026-11-01",
      readMinutes: 6,
      category: "AI Automation",
      body: [
        { heading: "The problem", paragraphs: ["A growing content agency was drowning in manual work. Their team of 5 spent 80% of their time on repetitive tasks — topic research, drafting, editing, formatting, and multi-platform publishing. Burnout was high, output was inconsistent, and they couldn't scale without hiring."] },
        { heading: "The approach", paragraphs: ["We built an end-to-end automated content system using GoHighLevel, Airtable, Notion, and Zapier. A modular AI agent pipeline: Research Agent → Outline Agent → Draft Agent → Edit Agent → Format Agent → Publish Agent. Each agent has eval-driven prompts with human-in-the-loop checkpoints. Reusable templates for 6 content types (blog, LinkedIn, Twitter/X, newsletter, video script, case study)."] },
        { heading: "The results", paragraphs: ["90% reduction in content production time (20 hrs → 2 hrs per piece). 3x content output with the same 5-person team. Consistent brand voice across all 6 platforms. Zero burnout reports in 6 months post-launch. A new revenue stream: white-label content service for clients."] },
        { heading: "Key takeaway", paragraphs: ["AI doesn't replace your team — it removes the drudgery so they can focus on strategy and creativity. The right architecture makes it reliable, not experimental."] },
      ],
    },
    {
      slug: "gohighlevel-crm-funnel-setup-guide",
      title: "GoHighLevel CRM & Funnel Setup: From Fragmented Tools to One Revenue Engine",
      metaDescription: "How consolidating 7 tools into GoHighLevel cut lead response time from 4 hours to under 2 minutes and raised qualified-call booking from 12% to 40%.",
      published: "2026-11-08",
      readMinutes: 5,
      category: "CRM",
      body: [
        { heading: "The problem", paragraphs: ["A lead gen agency had outgrown their patchwork of tools — leads in Google Sheets, emails in Gmail, appointments in Calendly, pipelines in Trello. No single source of truth. Lead response time averaged 4 hours. Conversion from lead to qualified call was 12%."] },
        { heading: "The approach", paragraphs: ["Consolidated everything into GoHighLevel. Designed custom pipelines for 3 lead types (inbound, outbound, referral). Built 12 automated nurture sequences with branching logic. Integrated Calendly for instant booking, Twilio for SMS reminders, and Stripe for deposits. Custom dashboards for real-time pipeline visibility."] },
        { heading: "The results", paragraphs: ["Lead response time: 4 hours → under 2 minutes. Qualified call booking rate: 12% → 40%. Manual follow-up reduced by 50%. 100% of deals tracked in real-time. $180K revenue attributed to automation in the first 6 months."] },
        { heading: "Key takeaway", paragraphs: ["Fragmented tools kill conversion. One unified CRM with proper automation turns chaos into a predictable revenue engine."] },
      ],
    },
    {
      slug: "operations-framework-standardize-to-scale",
      title: "Operations Framework: Standardize to Scale (60% → 98% Completion)",
      metaDescription: "The SOPs, dispatch board, and automation that lifted project completion from 60% to 98% in 90 days across 50+ retail locations.",
      published: "2026-11-15",
      readMinutes: 5,
      category: "Operations",
      body: [
        { heading: "The problem", paragraphs: ["Managing maintenance projects for 50+ US retail locations with zero standardization. Job tickets in emails, quotes in spreadsheets, phone-based dispatch, monthly invoicing scramble. Project completion rate hovered at 60%."] },
        { heading: "The approach", paragraphs: ["Designed a comprehensive Operations OS in Asana + ClickUp + Notion. Standardized job ticket templates with required fields, automated quote generation from line-item databases, a dispatch board with technician skill-matching, and invoicing workflows with approval gates. Wrote 200+ pages of SOPs. Trained 12 coordinators and 40+ technicians."] },
        { heading: "The results", paragraphs: ["Project completion rate: 60% → 98% in 90 days. Quote turnaround: 3 days → 4 hours. Dispatch errors eliminated via skill-matching board. Invoicing cycle: monthly → weekly with 99% accuracy. Client satisfaction: 3.2/5 → 4.8/5."] },
        { heading: "Key takeaway", paragraphs: ["Operations isn't about tools — it's about consistency. The right SOPs + the right tools + trained people = predictable scale."] },
      ],
    },
    {
      slug: "clinical-ops-digital-transformation",
      title: "Clinical Ops + Digital Marketing: A Wellness Clinic's Transformation",
      metaDescription: "How a wellness clinic cut onboarding from 25 to 8 minutes, reduced no-shows 35%, and gained 15 new patients/month from social.",
      published: "2026-11-22",
      readMinutes: 4,
      category: "Operations",
      body: [
        { heading: "The problem", paragraphs: ["A multi-provider wellness clinic struggled with patient intake bottlenecks, insurance claim denials, and no digital presence. Front desk spent 3 hours/day on manual data entry. No-show rate 28%. Insurance collections 60 days behind. Zero social media presence."] },
        { heading: "The approach", paragraphs: ["Redesigned patient onboarding with digital forms (Typeform → EHR integration). Built insurance verification automation using Zapier + clearinghouse API. Created clinical SOPs for intake, billing, and follow-up. Launched social media strategy (Meta + Instagram) with content calendar and patient education campaigns."] },
        { heading: "The results", paragraphs: ["Patient onboarding: 25 min → 8 min. No-show rate: 28% → 18% (-35% relative). Insurance collections: 60 days → 14 days. New patients from social: 15/month (from 0). Front desk time saved: 2.5 hrs/day = 600 hrs/year."] },
        { heading: "Key takeaway", paragraphs: ["Clinical ops + digital marketing = sustainable practice growth. Automate the admin, amplify the care."] },
      ],
    },
  ],
};