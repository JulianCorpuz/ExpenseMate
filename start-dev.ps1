# ExpenseMate Development Startup Script
# This script starts both frontend and backend servers

Write-Host "`n╔════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║   Starting ExpenseMate Dev Servers    ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════╝`n" -ForegroundColor Cyan

# Function to check if a port is in use
function Test-Port {
    param($Port)
    $connection = Test-NetConnection -ComputerName localhost -Port $Port -InformationLevel Quiet -WarningAction SilentlyContinue
    return $connection
}

# Check if ports are already in use
$backendInUse = Test-Port -Port 5000
$frontendInUse = Test-Port -Port 3000

if ($backendInUse) {
    Write-Host "⚠️  Port 5000 is already in use (Backend)" -ForegroundColor Yellow
    Write-Host "   Backend server might already be running`n" -ForegroundColor Gray
} else {
    Write-Host "🚀 Starting Backend Server (Port 5000)..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\server'; node index.js"
    Start-Sleep -Seconds 2
}

if ($frontendInUse) {
    Write-Host "⚠️  Port 3000 is already in use (Frontend)" -ForegroundColor Yellow
    Write-Host "   Frontend might already be running`n" -ForegroundColor Gray
} else {
    Write-Host "🎨 Starting Frontend Server (Port 3000)..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\client'; & 'C:\Program Files\nodejs\node.exe' 'C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js' run dev"
    Start-Sleep -Seconds 3
}

Write-Host "`n╔════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║         🎉 Servers Started! 🎉         ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════╝`n" -ForegroundColor Green

Write-Host "📍 Frontend: " -NoNewline -ForegroundColor White
Write-Host "http://localhost:3000" -ForegroundColor Cyan
Write-Host "📍 Backend:  " -NoNewline -ForegroundColor White
Write-Host "http://localhost:5000`n" -ForegroundColor Cyan

Write-Host "💡 Tip: Two new PowerShell windows opened with your servers" -ForegroundColor Yellow
Write-Host "   Press Ctrl+C in each window to stop the servers`n" -ForegroundColor Gray

Write-Host "Press any key to exit this window..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
