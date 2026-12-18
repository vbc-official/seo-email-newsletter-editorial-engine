import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "315",
  "slug": "seo-email-newsletter-editorial-engine",
  "title": "Running a Consistent, High-Open-Rate Editorial Newsletter",
  "description": "Establishes a repeatable editorial newsletter system with modular issue templates, reader-first curation, deliverability hygiene, and engagement-driven segmentation.",
  "category": "SEO, Content & Copywriting",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Newsletter Premise & Cadence",
      "detail": "Target subscriber persona, core promise, publishing frequency (weekly, bi-weekly), and send day/time."
    },
    {
      "field": "Content Pillars & Sources",
      "detail": "Recurring themes, internal SME insights, industry news sources, and product/community updates."
    },
    {
      "field": "ESP & Authentication Setup",
      "detail": "Email platform (ConvertKit, Beehiiv, Customer.io, HubSpot) and DNS status (SPF, DKIM, DMARC)."
    },
    {
      "field": "Primary Business Goal",
      "detail": "Traffic, pipeline replies, product adoption, or paid sponsorships."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Design a Modular Issue Template",
      "actions": [
        "Define 3-4 fixed sections (for example: 1 Deep-Dive Insight, 3 Curated Links with 1-sentence takeaways, 1 Practical Template/Tip, 1 Soft CTA).",
        "Set word-count budgets per section so every issue is readable in 3-5 minutes."
      ]
    },
    {
      "stepTitle": "Build an Ongoing Idea & Curation Pipeline",
      "actions": [
        "Create a weekly capture habit pulling from customer calls, support tickets, internal experiments, and curated industry reads.",
        "Batch-outline 2-4 issues ahead of schedule to eliminate blank-page syndrome."
      ]
    },
    {
      "stepTitle": "Write High-Signal Subject, Preview, and Lead",
      "actions": [
        "Draft 5 subject-line options paired with complementary 40-70 character preview text.",
        "Open with a sharp observation or story that earns the scroll without generic greetings."
      ]
    },
    {
      "stepTitle": "Enforce Deliverability and List Hygiene",
      "actions": [
        "Verify SPF, DKIM, and custom-tracking-domain DMARC alignment, plus one-click `List-Unsubscribe` compliance.",
        "Run a quarterly sunset policy that re-engages or suppresses subscribers with 90-180 days of zero clicks/opens."
      ]
    },
    {
      "stepTitle": "Review Issue Analytics and Reply Loops",
      "actions": [
        "Track unique CTR, reply rate, and unsubscribe rate per section to see what topics resonate.",
        "End select issues with a specific 1-line question to spark direct reader replies."
      ]
    }
  ],
  "rules": [
    "Value Ratio: >= 80% standalone educational/curated value, <= 20% product/promotional ask.",
    "Scannability Rule: Keep paragraphs <= 3 lines, bold key takeaways, and include descriptive link text (never 'Click here').",
    "List Hygiene Rule: Suppress subscribers who ignore a 2-step win-back after 120+ days of inactivity."
  ],
  "pitfalls": [
    "Sending only when there is a product launch or blog post to promote, causing erratic cadence and high unsubscribes.",
    "Using heavy multi-column HTML image templates that land in the Gmail Promotions tab or fail dark-mode rendering.",
    "Never pruning dead or bounced addresses, tanking domain sender reputation."
  ],
  "checklist": [
    "Reusable modular newsletter template with section word-count targets.",
    "4-week editorial calendar and topic backlog.",
    "Subject + preview text pairing guide and deliverability/DNS checklist.",
    "Monthly KPI scorecard (CTR, reply rate, list growth, sunset count)."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
