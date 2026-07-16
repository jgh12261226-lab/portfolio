param (
    [string]$CommitMessage
)

# 1. 메시지 매개변수가 없을 경우 입력 대기 또는 기본 메시지 지정
if (-not $CommitMessage) {
    $CommitMessage = Read-Host "💾 커밋 메시지를 입력하세요 (기입하지 않으면 기본 메시지가 사용됩니다)"
    if (-not $CommitMessage) {
        $CommitMessage = "style: 모바일 네비게이션 개선 및 스타일 갱신"
    }
}

Write-Host "`n🚀 배포 프로세스를 시작합니다..." -ForegroundColor Cyan

# 2. 현재 날짜/시간 기반으로 유니크한 버전 생성 (예: 20260716164522)
$Version = Get-Date -Format "yyyyMMddHHmmss"
Write-Host "🏷️ 새 캐시 무효화 버전 적용: ?v=$Version" -ForegroundColor Yellow

# 3. index.html 파일 읽어서 버전 쿼리스트링 자동 변경
$HtmlPath = Join-Path $PSScriptRoot "index.html"
if (Test-Path $HtmlPath) {
    $Content = [System.IO.File]::ReadAllText($HtmlPath, [System.Text.Encoding]::UTF8)
    # 정규표현식으로 style.css?v=... 부분을 찾아서 새 버전으로 치환
    $UpdatedContent = $Content -replace 'style\.css(\?v=\d+)?', "style.css?v=$Version"
    [System.IO.File]::WriteAllText($HtmlPath, $UpdatedContent, [System.Text.Encoding]::UTF8)
    Write-Host "✅ index.html에 새 버전(?v=$Version) 정보가 반영되었습니다." -ForegroundColor Green
} else {
    Write-Error "❌ index.html 파일을 찾을 수 없습니다."
    exit 1
}

# 4. Git 프로세스 진행
Write-Host "📦 Git 변경사항 스테이징 중..." -ForegroundColor Cyan
git add .

Write-Host "💾 Git 커밋 작성 중..." -ForegroundColor Cyan
git commit -m $CommitMessage

Write-Host "📤 깃허브 원격 저장소로 Push 중..." -ForegroundColor Cyan
git push origin main

Write-Host "`n🎉 모든 작업이 성공적으로 끝났습니다! 약 1분 뒤 깃허브 페이지에서 확인하세요.`n" -ForegroundColor Green
