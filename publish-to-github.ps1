# Run after GitHub login: gh auth login
$ErrorActionPreference = "Stop"
$env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")

Set-Location $PSScriptRoot

$repoName = "floating-hero-section"
$owner = "Ritik4sept"

gh auth status 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "GitHub login required. Run: gh auth login" -ForegroundColor Yellow
    gh auth login -h github.com -p https -w -s repo
}

if (git remote get-url origin 2>$null) {
    Write-Host "Remote 'origin' already exists."
} else {
    gh repo create $repoName --public `
        --description "Legal Work Platform - Floating Hero Section (Next.js)" `
        --source=. `
        --remote=origin `
        --push
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Done: https://github.com/$owner/$repoName" -ForegroundColor Green
        exit 0
    }
}

git push -u origin main
Write-Host "Done: https://github.com/$owner/$repoName" -ForegroundColor Green
