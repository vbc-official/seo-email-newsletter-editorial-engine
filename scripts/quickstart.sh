#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="315"
SKILL_SLUG="seo-email-newsletter-editorial-engine"
REPO_URL="https://github.com/vbc-official/seo-email-newsletter-editorial-engine.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Newsletter Premise & Cadence" "Target subscriber persona, core promise, publishing frequency (weekly, bi-weekly), and send day/time."
  printf '  - %s: %s\n' "Content Pillars & Sources" "Recurring themes, internal SME insights, industry news sources, and product/community updates."
  printf '  - %s: %s\n' "ESP & Authentication Setup" "Email platform (ConvertKit, Beehiiv, Customer.io, HubSpot) and DNS status (SPF, DKIM, DMARC)."
  printf '  - %s: %s\n' "Primary Business Goal" "Traffic, pipeline replies, product adoption, or paid sponsorships."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Reusable modular newsletter template with section word-count targets."
  printf '%s\n' "2. [ ] 4-week editorial calendar and topic backlog."
  printf '%s\n' "3. [ ] Subject + preview text pairing guide and deliverability/DNS checklist."
  printf '%s\n' "4. [ ] Monthly KPI scorecard (CTR, reply rate, list growth, sunset count)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
