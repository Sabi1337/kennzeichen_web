# Pushen zu GitHub – Ausgabe in push-result.txt
Set-Location $PSScriptRoot
$log = "push-result.txt"

"" | Out-File $log -Encoding utf8
"=== Git Status ===" | Out-File $log -Append -Encoding utf8
git status | Out-File $log -Append -Encoding utf8

"`n=== Letzter Commit ===" | Out-File $log -Append -Encoding utf8
git log -1 --oneline | Out-File $log -Append -Encoding utf8

"`n=== Remote ===" | Out-File $log -Append -Encoding utf8
git remote -v | Out-File $log -Append -Encoding utf8

"`n=== Push origin main ===" | Out-File $log -Append -Encoding utf8
$pushOut = git push -u origin main 2>&1
$pushOut | Out-File $log -Append -Encoding utf8
if ($LASTEXITCODE -ne 0) {
    "`n=== Push origin master ===" | Out-File $log -Append -Encoding utf8
    git push -u origin master | Out-File $log -Append -Encoding utf8
}

Get-Content $log
Write-Host "`nLog: $log"
