# Quick Deployment Checklist
# Run these commands and checks before deploying

Write-Host "=== Purple Engineering - Deployment Preparation ===" -ForegroundColor Cyan
Write-Host ""

# 1. Verify package.json has correct homepage setting
Write-Host "[1/5] Verifying build configuration..." -ForegroundColor Yellow
$packageJson = Get-Content "frontend\package.json" -Raw | ConvertFrom-Json
if (-not $packageJson.homepage -or $packageJson.homepage -ne "/") {
    Write-Host "⚠️  Setting homepage to '/' for absolute paths..." -ForegroundColor Yellow
    $packageJson | Add-Member -NotePropertyName homepage -NotePropertyValue "/" -Force
    $packageJson | ConvertTo-Json -Depth 10 | Set-Content "frontend\package.json"
}

# 2. Build Frontend
Write-Host "[2/5] Building React Frontend..." -ForegroundColor Yellow
Set-Location frontend
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed! Fix errors before deploying." -ForegroundColor Red
    exit 1
}
Write-Host "✅ Frontend built successfully" -ForegroundColor Green

# Verify build has absolute paths
$indexHtml = Get-Content "build\index.html" -Raw
if ($indexHtml -match 'src="./static') {
    Write-Host "❌ Build still has relative paths! Rebuilding..." -ForegroundColor Red
    Set-Location ..
    exit 1
} elseif ($indexHtml -match 'src="/static') {
    Write-Host "✅ Build uses absolute paths (correct for nested routes)" -ForegroundColor Green
}
Set-Location ..

# 3. Check required files
Write-Host "`n[3/5] Checking required files..." -ForegroundColor Yellow
$requiredFiles = @(
    "frontend\build\index.html",
    "frontend\build\asset-manifest.json",
    "backend\config\database.php",
    "backend\config\jwt.php",
    "backend\.htaccess",
    ".htaccess",
    "database\schema.sql",
    "database\seed.sql"
)

$missingFiles = @()
foreach ($file in $requiredFiles) {
    if (!(Test-Path $file)) {
        $missingFiles += $file
    }
}

if ($missingFiles.Count -gt 0) {
    Write-Host "❌ Missing files:" -ForegroundColor Red
    $missingFiles | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
    exit 1
} else {
    Write-Host "✅ All required files present" -ForegroundColor Green
}

# 4. Security check
Write-Host "`n[4/5] Security check..." -ForegroundColor Yellow
$securityIssues = @()

# Check JWT secret
$jwtContent = Get-Content "backend\config\jwt.php" -Raw
if ($jwtContent -match "change_this_secret_in_production") {
    $securityIssues += "⚠️  JWT secret key still using default value"
}

# Check debug mode
$htaccessContent = Get-Content "backend\.htaccess" -Raw
if ($htaccessContent -match "display_errors on") {
    $securityIssues += "⚠️  Debug mode is still enabled (display_errors on)"
}

if ($securityIssues.Count -gt 0) {
    Write-Host "⚠️  Security warnings:" -ForegroundColor Yellow
    $securityIssues | ForEach-Object { Write-Host "  $_" -ForegroundColor Yellow }
} else {
    Write-Host "✅ Security checks passed" -ForegroundColor Green
}

# 5. Create deployment package
Write-Host "`n[5/5] Creating deployment package..." -ForegroundColor Yellow

# Create deployment folder
$deployFolder = "deployment_package"
if (Test-Path $deployFolder) {
    Remove-Item $deployFolder -Recurse -Force
}
New-Item -ItemType Directory -Path $deployFolder | Out-Null
New-Item -ItemType Directory -Path "$deployFolder\backend" | Out-Null

# Copy backend files
Copy-Item "backend\*" "$deployFolder\backend\" -Recurse -Exclude "*.log","*.tmp"

# Copy frontend build
Copy-Item "frontend\build\*" "$deployFolder\" -Recurse

# Copy root .htaccess (from project root, not frontend build)
Copy-Item ".htaccess" "$deployFolder\.htaccess"

# Copy test deployment file
Copy-Item "test-deployment.html" "$deployFolder\test-deployment.html"

# Note: The .htaccess from frontend/build is NOT used
# We use the root .htaccess which has better configuration
Write-Host "  ✓ Using root .htaccess (with static file exclusions)" -ForegroundColor Gray
Write-Host "  ✓ Including test-deployment.html for post-upload testing" -ForegroundColor Gray

# Copy database files
New-Item -ItemType Directory -Path "$deployFolder\database_import" | Out-Null
Copy-Item "database\schema.sql" "$deployFolder\database_import\"
Copy-Item "database\seed.sql" "$deployFolder\database_import\"

Write-Host "✅ Deployment package created in '$deployFolder' folder" -ForegroundColor Green

# 6. Display next steps
Write-Host "`n✅ All Checks Complete - Ready to Deploy!" -ForegroundColor Green
Write-Host "`nDeployment Instructions" -ForegroundColor Yellow
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your deployment package is ready in: $deployFolder\" -ForegroundColor White
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Create MySQL database in cPanel" -ForegroundColor White
Write-Host "2. Import schema.sql and seed.sql from database_import/ folder" -ForegroundColor White
Write-Host "3. Update backend/config/database.php with production credentials" -ForegroundColor White
Write-Host "4. Update backend/config/jwt.php with secure secret key" -ForegroundColor White
Write-Host "5. Upload contents of $deployFolder to public_html/ via FTP/cPanel" -ForegroundColor White
Write-Host "   - Files (index.html, etc.) → public_html/" -ForegroundColor Gray
Write-Host "   - backend/ folder → public_html/backend/" -ForegroundColor Gray
Write-Host "   - .htaccess → public_html/.htaccess" -ForegroundColor Gray
Write-Host "6. Test at: https://cal.prpl.com.au" -ForegroundColor White
Write-Host ""
Write-Host "⚠️  IMPORTANT:" -ForegroundColor Yellow
Write-Host "- Change default admin password after first login" -ForegroundColor Yellow
Write-Host "- Enable HTTPS/SSL in cPanel" -ForegroundColor Yellow
Write-Host "- Review DEPLOYMENT_GUIDE.md for detailed instructions" -ForegroundColor Yellow
Write-Host ""
Write-Host "=== Preparation Complete ===" -ForegroundColor Green
