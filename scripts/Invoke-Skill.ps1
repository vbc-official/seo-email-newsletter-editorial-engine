<#
.SYNOPSIS
PowerShell runner for standalone skill repository seo-email-newsletter-editorial-engine.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/seo-email-newsletter-editorial-engine'
)

$ErrorActionPreference = 'Stop'
$SkillId = '315'
$SkillSlug = 'seo-email-newsletter-editorial-engine'
$RepoUrl = 'https://github.com/vbc-official/seo-email-newsletter-editorial-engine.git'

$RequiredInputs = @(
    @{ Field = 'Newsletter Premise & Cadence'; Detail = 'Target subscriber persona, core promise, publishing frequency (weekly, bi-weekly), and send day/time.' },
    @{ Field = 'Content Pillars & Sources'; Detail = 'Recurring themes, internal SME insights, industry news sources, and product/community updates.' },
    @{ Field = 'ESP & Authentication Setup'; Detail = 'Email platform (ConvertKit, Beehiiv, Customer.io, HubSpot) and DNS status (SPF, DKIM, DMARC).' },
    @{ Field = 'Primary Business Goal'; Detail = 'Traffic, pipeline replies, product adoption, or paid sponsorships.' }
)
$Checklist = @(
    'Reusable modular newsletter template with section word-count targets.',
    '4-week editorial calendar and topic backlog.',
    'Subject + preview text pairing guide and deliverability/DNS checklist.',
    'Monthly KPI scorecard (CTR, reply rate, list growth, sunset count).'
)

$WorkflowSteps = @(
    @{ Step = 'Design a Modular Issue Template'; Actions = @('Define 3-4 fixed sections (for example: 1 Deep-Dive Insight, 3 Curated Links with 1-sentence takeaways, 1 Practical Template/Tip, 1 Soft CTA).', 'Set word-count budgets per section so every issue is readable in 3-5 minutes.') },
    @{ Step = 'Build an Ongoing Idea & Curation Pipeline'; Actions = @('Create a weekly capture habit pulling from customer calls, support tickets, internal experiments, and curated industry reads.', 'Batch-outline 2-4 issues ahead of schedule to eliminate blank-page syndrome.') },
    @{ Step = 'Write High-Signal Subject, Preview, and Lead'; Actions = @('Draft 5 subject-line options paired with complementary 40-70 character preview text.', 'Open with a sharp observation or story that earns the scroll without generic greetings.') },
    @{ Step = 'Enforce Deliverability and List Hygiene'; Actions = @('Verify SPF, DKIM, and custom-tracking-domain DMARC alignment, plus one-click `List-Unsubscribe` compliance.', 'Run a quarterly sunset policy that re-engages or suppresses subscribers with 90-180 days of zero clicks/opens.') },
    @{ Step = 'Review Issue Analytics and Reply Loops'; Actions = @('Track unique CTR, reply rate, and unsubscribe rate per section to see what topics resonate.', 'End select issues with a specific 1-line question to spark direct reader replies.') }
)
$Rules = @(
    'Value Ratio: >= 80% standalone educational/curated value, <= 20% product/promotional ask.',
    'Scannability Rule: Keep paragraphs <= 3 lines, bold key takeaways, and include descriptive link text (never ''Click here'').',
    'List Hygiene Rule: Suppress subscribers who ignore a 2-step win-back after 120+ days of inactivity.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Running a Consistent, High-Open-Rate Editorial Newsletter'
            Category = 'SEO, Content & Copywriting'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
