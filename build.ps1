# Build script for production deployment

Write-Host "Building ExpenseMate for production..." -ForegroundColor Green

# Build frontend
Write-Host "`nBuilding frontend..." -ForegroundColor Cyan
Set-Location client
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Frontend built successfully!" -ForegroundColor Green
} else {
    Write-Host "✗ Frontend build failed!" -ForegroundColor Red
    Set-Location ..
    exit 1
}

Set-Location ..

Write-Host "`n✓ Build complete!" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Yellow
Write-Host "1. Deploy frontend: firebase deploy --only hosting"
Write-Host "2. Deploy backend to Render or your preferred platform"
Write-Host "3. Update VITE_API_URL in client/.env with production backend URL"
Write-Host "4. Rebuild frontend if API URL changed"
