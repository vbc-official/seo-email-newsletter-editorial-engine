# Running a Consistent, High-Open-Rate Editorial Newsletter (Vận hành bản tin Email Newsletter định kỳ có tỷ lệ mở cao)

> **Category / Danh mục:** SEO, Content & Copywriting | **Repository:** `vbc-official/seo-email-newsletter-editorial-engine` | **License:** MIT

- **EN:** Establishes a repeatable editorial newsletter system with modular issue templates, reader-first curation, deliverability hygiene, and engagement-driven segmentation.
- **VI:** **Vận hành bản tin Email Newsletter định kỳ có tỷ lệ mở cao** - Thiết lập hệ thống bản tin biên tập lặp lại ổn định với mẫu số phát hành dạng mô-đun, chọn lọc nội dung vì độc giả, vệ sinh khả năng vào hộp thư đến và phân khúc theo tương tác.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Running a Consistent, High-Open-Rate Editorial Newsletter** (**Vận hành bản tin Email Newsletter định kỳ có tỷ lệ mở cao**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Launching a weekly or bi-weekly B2B or creator newsletter from scratch.
- Reviving an inconsistent company newsletter that reads like a press-release dump and suffers from low opens.
- Standardizing an editorial workflow so issues ship on schedule with minimal last-minute scrambling.
- Improving inbox placement, click-through rate, and reply-based audience feedback.

**Sample Prompts (EN / VI):**
- *"Use `seo-email-newsletter-editorial-engine` to execute Running a Consistent, High-Open-Rate Editorial Newsletter for my current project."*
- *"Áp dụng skill `seo-email-newsletter-editorial-engine` (Vận hành bản tin Email Newsletter định kỳ có tỷ lệ mở cao) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Running a Consistent, High-Open-Rate Editorial Newsletter."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- A newsletter is an editorial product, not a promotional bulletin board; follow an 80/20 value-to-promo ratio.
- Consistent recurring sections train subscribers what to expect and drastically reduce writing friction.
- Optimize for clicks, replies, and forward-shares rather than vanity open rates skewed by Apple MPP.
- Protect sender reputation ruthlessly through double/confirmed engagement, SPF/DKIM/DMARC alignment, and sunsetting unengaged subscribers.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Newsletter Premise & Cadence** | Target subscriber persona, core promise, publishing frequency (weekly, bi-weekly), and send day/time. |
| **Content Pillars & Sources** | Recurring themes, internal SME insights, industry news sources, and product/community updates. |
| **ESP & Authentication Setup** | Email platform (ConvertKit, Beehiiv, Customer.io, HubSpot) and DNS status (SPF, DKIM, DMARC). |
| **Primary Business Goal** | Traffic, pipeline replies, product adoption, or paid sponsorships. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Newsletter Premise & Cadence": "<Target subscriber persona, core promise, publish>",
  "Content Pillars & Sources": "<Recurring themes, internal SME insights, industr>",
  "ESP & Authentication Setup": "<Email platform (ConvertKit, Beehiiv, Customer.io>",
  "Primary Business Goal": "<Traffic, pipeline replies, product adoption, or >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Design a Modular Issue Template
  - Define 3-4 fixed sections (for example: 1 Deep-Dive Insight, 3 Curated Links with 1-sentence takeaways, 1 Practical Template/Tip, 1 Soft CTA).
  - Set word-count budgets per section so every issue is readable in 3-5 minutes.

### Step 2: Build an Ongoing Idea & Curation Pipeline
  - Create a weekly capture habit pulling from customer calls, support tickets, internal experiments, and curated industry reads.
  - Batch-outline 2-4 issues ahead of schedule to eliminate blank-page syndrome.

### Step 3: Write High-Signal Subject, Preview, and Lead
  - Draft 5 subject-line options paired with complementary 40-70 character preview text.
  - Open with a sharp observation or story that earns the scroll without generic greetings.

### Step 4: Enforce Deliverability and List Hygiene
  - Verify SPF, DKIM, and custom-tracking-domain DMARC alignment, plus one-click `List-Unsubscribe` compliance.
  - Run a quarterly sunset policy that re-engages or suppresses subscribers with 90-180 days of zero clicks/opens.

### Step 5: Review Issue Analytics and Reply Loops
  - Track unique CTR, reply rate, and unsubscribe rate per section to see what topics resonate.
  - End select issues with a specific 1-line question to spark direct reader replies.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Value Ratio: >= 80% standalone educational/curated value, <= 20% product/promotional ask.
- Scannability Rule: Keep paragraphs <= 3 lines, bold key takeaways, and include descriptive link text (never 'Click here').
- List Hygiene Rule: Suppress subscribers who ignore a 2-step win-back after 120+ days of inactivity.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Sending only when there is a product launch or blog post to promote, causing erratic cadence and high unsubscribes.
- [!] Using heavy multi-column HTML image templates that land in the Gmail Promotions tab or fail dark-mode rendering.
- [!] Never pruning dead or bounced addresses, tanking domain sender reputation.

### Verification Checklist
- [ ] Reusable modular newsletter template with section word-count targets.
- [ ] 4-week editorial calendar and topic backlog.
- [ ] Subject + preview text pairing guide and deliverability/DNS checklist.
- [ ] Monthly KPI scorecard (CTR, reply rate, list growth, sunset count).

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/seo-email-newsletter-editorial-engine.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\seo-email-newsletter-editorial-engine` (Windows) or `~/.gemini/config/plugins/seo-email-newsletter-editorial-engine` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/seo-email-newsletter-editorial-engine/` into `.agents/skills/seo-email-newsletter-editorial-engine` or `.claude/skills/seo-email-newsletter-editorial-engine`.

### Repository Layout / Cấu trúc tệp
```text
seo-email-newsletter-editorial-engine/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/seo-email-newsletter-editorial-engine/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
