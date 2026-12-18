#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
