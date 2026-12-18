#!/usr/bin/env python3
"""Python runner and input validator for seo-email-newsletter-editorial-engine."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
