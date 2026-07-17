param (
    [string]$CommitMessage
)

# 1. If commit message is empty, prompt or use default
if (-not $CommitMessage) {
    $CommitMessage = Read-Host "💾 Enter commit message (or press enter for default)"
    if (-not $CommitMessage) {
        $CommitMessage = "style: Improve mobile navigation and refresh styles"
    }
}

Write-Host "`n🚀 Starting deployment process..." -ForegroundColor Cyan

# 2. Generate unique version based on current datetime (e.g., 20260716164522)
$Version = Get-Date -Format "yyyyMMddHHmmss"
Write-Host "🏷️ Applying new cache busting version: ?v=$Version" -ForegroundColor Yellow

# 3. Read index.html and update version query string
$HtmlPath = Join-Path $PSScriptRoot "index.html"
if (Test-Path $HtmlPath) {
    $Content = [System.IO.File]::ReadAllText($HtmlPath, [System.Text.Encoding]::UTF8)
    # Search and replace style.css?v=... with new version using regex
    $UpdatedContent = $Content -replace 'style\.css(\?v=\d+)?', "style.css?v=$Version"
    [System.IO.File]::WriteAllText($HtmlPath, $UpdatedContent, [System.Text.Encoding]::UTF8)
    Write-Host "✅ Applied new version (?v=$Version) to index.html." -ForegroundColor Green
} else {
    Write-Error "❌ Could not find index.html."
    exit 1
}

# 4. Git commands
Write-Host "📦 Staging changes..." -ForegroundColor Cyan
git add .

Write-Host "💾 Creating Git commit..." -ForegroundColor Cyan
git commit -m $CommitMessage

Write-Host "📤 Pushing to GitHub repository..." -ForegroundColor Cyan
git push origin main

Write-Host "`n🎉 All tasks completed successfully! Check GitHub Pages in about a minute.`n" -ForegroundColor Green
