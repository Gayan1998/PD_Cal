# Production Build Script
# Purple Engineering - Pressure Drop Calculator
# This script builds the frontend for production deployment

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Purple Engineering Production Build" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Navigate to frontend directory
Write-Host "[1/5] Navigating to frontend directory..." -ForegroundColor Yellow
Set-Location -Path "frontend"

# Step 2: Build with production environment
Write-Host "[2/5] Building React app for production..." -ForegroundColor Yellow
Write-Host "Using environment: .env.production" -ForegroundColor Gray
$env:NODE_ENV = "production"
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Build failed!" -ForegroundColor Red
    Set-Location -Path ".."
    exit 1
}

# Step 3: Clear old deployment files
Write-Host "[3/5] Cleaning deployment package..." -ForegroundColor Yellow
Set-Location -Path ".."
Remove-Item -Path "deployment_package\index.html" -ErrorAction SilentlyContinue
Remove-Item -Path "deployment_package\asset-manifest.json" -ErrorAction SilentlyContinue
Remove-Item -Path "deployment_package\static" -Recurse -ErrorAction SilentlyContinue

# Step 4: Copy new build files
Write-Host "[4/5] Copying build files to deployment package..." -ForegroundColor Yellow
Copy-Item -Path "frontend\build\index.html" -Destination "deployment_package\"
Copy-Item -Path "frontend\build\asset-manifest.json" -Destination "deployment_package\" -ErrorAction SilentlyContinue
Copy-Item -Path "frontend\build\static" -Destination "deployment_package\" -Recurse

# Step 5: Update backend config
Write-Host "[5/5] Ensuring latest backend config..." -ForegroundColor Yellow
Copy-Item -Path "backend\config\cors.php" -Destination "deployment_package\backend\config\" -Force

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "✓ Production Build Complete!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "1. Upload contents of 'deployment_package' folder to your server" -ForegroundColor White
Write-Host "2. Make sure to upload the updated backend config cors.php" -ForegroundColor White
Write-Host "3. Clear browser cache or hard refresh (Ctrl+Shift+R)" -ForegroundColor White
Write-Host ""
Write-Host "Files ready in: deployment_package" -ForegroundColor Yellow
