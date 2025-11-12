# 🚀 Quick Deployment Reference Card

## Pre-Flight Checklist
```powershell
# Run this command to prepare deployment
.\prepare-deployment.ps1
```

## Essential Configuration Changes

### 1. Database Config
📁 `backend/config/database.php`
```php
private $host = 'localhost';
private $db_name = 'YOUR_DB_NAME';        // From cPanel
private $username = 'YOUR_DB_USER';       // From cPanel
private $password = 'YOUR_DB_PASSWORD';   // From cPanel
```

### 2. JWT Secret
📁 `backend/config/jwt.php` (Line 9)
```php
$jwtSecret = getenv('JWT_SECRET_KEY') ?: 'GENERATE_64_CHAR_RANDOM_STRING';
```

### 3. Disable Debug Mode
📁 `backend/.htaccess` (Lines 2-3)
```apache
php_flag display_errors off
php_value error_reporting 0
```

### 4. Update CORS Domain
📁 `backend/.htaccess` (Line 10)
```apache
SetEnvIf Origin "^https?://(www\.)?(cal)\.prpl\.com\.au$" CORS_ALLOWED_ORIGIN=$0
```

---

## File Upload Structure

```
public_html/
├── index.html              ← frontend/build/index.html
├── asset-manifest.json     ← frontend/build/asset-manifest.json
├── static/                 ← frontend/build/static/
├── .htaccess               ← root .htaccess
└── backend/                ← entire backend folder
    ├── .htaccess
    ├── api/
    ├── config/
    ├── middleware/
    └── models/
```

---

## Database Setup (cPanel → phpMyAdmin)

1. Import: `database/schema.sql`
2. Import: `database/seed.sql`
3. Note credentials for `database.php`

---

## Test URLs

| Test | URL | Expected |
|------|-----|----------|
| Frontend | https://cal.prpl.com.au | Calculator page loads |
| API Test | https://cal.prpl.com.au/backend/api/test-endpoint.php | JSON response |
| DB Test | https://cal.prpl.com.au/backend/test-db-simple.php | Connection success |
| Admin | https://cal.prpl.com.au/admin/login | Login page |

---

## Default Admin Credentials
**⚠️ CHANGE IMMEDIATELY AFTER FIRST LOGIN!**
- Username: `admin`
- Password: `Admin@123` (check `database/seed.sql`)

---

## Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| Blank page | Check browser console (F12), verify all files uploaded |
| API 404 | Check `.htaccess` uploaded, verify backend folder exists |
| DB Error | Verify credentials in `database.php`, check phpMyAdmin |
| CORS Error | Update domain in `backend/.htaccess` |
| 500 Error | Check error logs in cPanel, verify PHP 7.4+ |

---

## Security Checklist

- [ ] Database credentials updated
- [ ] JWT secret changed from default
- [ ] Debug mode disabled (`display_errors off`)
- [ ] Admin password changed
- [ ] HTTPS/SSL enabled
- [ ] CORS limited to production domain only
- [ ] Remove or restrict access to test files

---

## Files to Delete After Deployment

These test files should be removed from production:
- `backend/test-*.php`
- `backend/debug.php`
- `backend/check-users.php`
- `backend/info.php`
- `test-login.ps1`

---

## Performance Optimization (Optional)

### Enable Gzip Compression
Add to root `.htaccess`:
```apache
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>
```

### Enable Browser Caching
Add to root `.htaccess`:
```apache
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

---

## Support Resources

- **Full Guide:** `DEPLOYMENT_GUIDE.md`
- **FTP Upload:** `FTP_UPLOAD_GUIDE.md`
- **Hosting Support:** Contact your hosting provider
- **PHP Version:** Set to 7.4+ in cPanel

---

## Deployment Steps Summary

1. ✅ Run `prepare-deployment.ps1`
2. ✅ Create database in cPanel
3. ✅ Import SQL files
4. ✅ Update `database.php` and `jwt.php`
5. ✅ Upload files via FTP/cPanel
6. ✅ Test all URLs
7. ✅ Enable HTTPS
8. ✅ Change admin password
9. ✅ Remove test files
10. ✅ Setup backups

**🎉 Go Live!**
