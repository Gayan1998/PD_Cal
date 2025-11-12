$body = @'
{"username":"admin","password":"admin123"}
'@

$response = Invoke-WebRequest -Uri "http://localhost/PD Cal/backend/api/auth/login.php" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body `
    -UseBasicParsing

Write-Host "Status Code: $($response.StatusCode)"
Write-Host "Response Body: $($response.Content)"
