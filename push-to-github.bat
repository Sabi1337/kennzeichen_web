@echo off
cd /d "d:\Github\Kennzeichen-Website"

echo. > push-result.txt
echo === Schritt 1: Git Init === >> push-result.txt
if not exist .git (
  git init >> push-result.txt 2>&1
  echo Repository erstellt. >> push-result.txt
) else (
  echo .git existiert bereits. >> push-result.txt
)

echo. >> push-result.txt
echo === Schritt 2: Remote === >> push-result.txt
git remote remove origin 2>nul
git remote add origin git@github.com:Sabi1337/kennzeichen_web.git >> push-result.txt 2>&1

echo. >> push-result.txt
echo === Schritt 3: Add + Commit === >> push-result.txt
git add . >> push-result.txt 2>&1
git commit -m "Premium design: Features, Operators, Tech Specs, GDPR, System-Architektur, i18n" >> push-result.txt 2>&1

echo. >> push-result.txt
echo === Schritt 4: Branch main === >> push-result.txt
git branch -M main >> push-result.txt 2>&1

echo. >> push-result.txt
echo === Schritt 5: Push === >> push-result.txt
git push -u origin main >> push-result.txt 2>&1
if errorlevel 1 (
  echo Push main fehlgeschlagen, versuche master... >> push-result.txt
  git push -u origin master >> push-result.txt 2>&1
)

echo. >> push-result.txt
echo === Git Log === >> push-result.txt
git log -3 --oneline >> push-result.txt 2>&1

type push-result.txt
echo.
echo Fertig. Siehe push-result.txt | Pruefe https://github.com/Sabi1337/kennzeichen_web
