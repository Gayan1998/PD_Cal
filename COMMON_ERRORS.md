# Common Deployment Errors & Solutions

## ❌ Error: "MIME type 'text/html' is not a valid JavaScript MIME type"

### Full Error Message
```
The script from "https://cal.prpl.com.au/static/js/main.xxx.js" 
was loaded even though its MIME type ("text/html") is not a valid JavaScript MIME type.

Uncaught SyntaxError: expected expression, got '<'
```

### Cause
Your `.htaccess` is redirecting **ALL requests** (including static files like JS/CSS) to `index.html`. This makes the server return HTML instead of JavaScript.

### ✅ Solution

**1. Ensure your root `.htaccess` excludes static files:**

The `.htaccess` in `public_html/` must have these lines:

```apache
<IfModule mod_rewrite.c>
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_URI} !^/static/      ← CRITICAL
    RewriteCond %{REQUEST_URI} !^/backend/     ← CRITICAL
    RewriteRule . /index.html [L]
</IfModule>
```

**2. Rebuild and redeploy:**

```powershell
.\prepare-deployment.ps1
```

Upload files from `deployment_package/` folder.

**3. Verify the fix:**

Visit directly: `https://cal.prpl.com.au/static/js/main.xxx.js`
- ✅ Should show JavaScript code
- ❌ Should NOT show HTML

**See detailed fix:** `MIME_TYPE_FIX.md`

---

## ❌ Error: "Uncaught SyntaxError: expected expression"

### Cause
This error occurs when JavaScript files cannot be loaded due to incorrect paths. Usually happens when:
- Build uses absolute paths (`/static/js/...`) instead of relative paths (`./static/js/...`)
- Files are deployed in wrong directory structure
- `.htaccess` is not properly configured

### ✅ Solution

**1. Ensure `homepage` is set correctly in `package.json`:**
```json
{
  "name": "pressure-drop-calculator-frontend",
  "homepage": ".",
  ...
}
```

**2. Rebuild the frontend:**
```powershell
cd frontend
npm run build
```

**3. Verify the build output:**
Check `frontend/build/index.html` - it should have:
```html
<script defer="defer" src="./static/js/main.xxx.js"></script>
```
NOT:
```html
<script defer="defer" src="/static/js/main.xxx.js"></script>
```

**4. Upload the NEW build to server**

---

## ❌ Error: "Cannot GET /admin" or 404 on Routes

### Cause
React Router routes don't work on page refresh because the server tries to find actual files.

### ✅ Solution

**Ensure `.htaccess` exists in public_html root:**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  # Don't rewrite backend API requests
  RewriteCond %{REQUEST_URI} !^/backend/
  RewriteRule . /index.html [L]
</IfModule>
```

This file should already be in `frontend/public/.htaccess` and gets copied during build.

---

## ❌ Error: "Failed to load resource: the server responded with a status of 404"

### Cause
Static files (CSS, JS, images) are not found at the expected paths.

### ✅ Solution

**1. Verify file structure on server:**
```
public_html/
├── index.html
├── static/
│   ├── css/
│   │   └── main.xxx.css
│   └── js/
│       └── main.xxx.js
└── backend/
```

**2. Check uploaded files:**
- All files from `frontend/build/` should be in `public_html/` root
- The `static/` folder should be directly in `public_html/`

**3. Clear browser cache and hard refresh (Ctrl+Shift+R)**

---

## ❌ Error: "CORS policy: No 'Access-Control-Allow-Origin' header"

### Cause
Backend API is not sending proper CORS headers.

### ✅ Solution

**1. Check `backend/.htaccess` has CORS headers:**
```apache
<IfModule mod_headers.c>
    SetEnvIf Origin "^https?://(www\.)?(cal)\.prpl\.com\.au$" CORS_ALLOWED_ORIGIN=$0
    Header always set Access-Control-Allow-Origin "%{CORS_ALLOWED_ORIGIN}e" env=CORS_ALLOWED_ORIGIN
    Header always set Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS"
    Header always set Access-Control-Allow-Headers "Content-Type, Authorization, X-Requested-With"
    Header always set Access-Control-Allow-Credentials "true"
</IfModule>
```

**2. Update the domain to match your actual domain**

**3. Verify `mod_headers` is enabled:**
- Contact hosting support if CORS still doesn't work

---

## ❌ Error: "Database connection error"

### Cause
Incorrect database credentials or database doesn't exist.

### ✅ Solution

**1. Verify credentials in `backend/config/database.php`:**
```php
private $host = 'localhost';
private $db_name = 'exact_database_name';
private $username = 'exact_username';
private $password = 'exact_password';
```

**2. Test database connection:**
- Visit: `https://cal.prpl.com.au/backend/test-db-simple.php`
- Should show connection success or specific error

**3. Check database exists:**
- Log into phpMyAdmin
- Verify database name matches exactly

**4. Check user permissions:**
- User must have ALL PRIVILEGES on the database
- Check in cPanel → MySQL Databases

---

## ❌ Error: "500 Internal Server Error"

### Cause
PHP errors, usually syntax errors or missing extensions.

### ✅ Solution

**1. Check error logs:**
- cPanel → Error Logs
- Look for specific PHP error messages

**2. Common causes:**
- PHP version too old (need 7.4+)
- Missing PHP extensions (PDO, PDO_MySQL)
- Syntax errors in PHP files
- Incorrect file permissions

**3. Enable error display temporarily:**
In `backend/.htaccess`:
```apache
php_flag display_errors on
php_value error_reporting E_ALL
```
**Remember to disable after debugging!**

---

## ❌ Error: "Blank white page / Nothing loads"

### Cause
JavaScript error preventing React from rendering.

### ✅ Solution

**1. Open browser console (F12):**
- Check for red error messages
- Look for failed network requests

**2. Common issues:**
- JavaScript files not loaded (see "SyntaxError" above)
- API URL is incorrect
- Missing environment variables

**3. Check API URL in browser console:**
Open console and type:
```javascript
localStorage.getItem('token')
```
If you see a token, API was working at some point.

**4. Clear browser cache and localStorage:**
```javascript
localStorage.clear()
location.reload()
```

---

## ❌ Error: "JWT token invalid" or Authentication fails

### Cause
JWT configuration issues or expired tokens.

### ✅ Solution

**1. Verify JWT secret in `backend/config/jwt.php`:**
```php
define('JWT_SECRET_KEY', 'your_secure_secret_key');
```

**2. Check server time:**
JWT uses timestamps. If server time is wrong, tokens will be invalid.

**3. Clear old tokens:**
```javascript
localStorage.clear()
```
Then login again.

**4. Check token expiry time:**
Default is 24 hours. If it's too short, users will be logged out frequently.

---

## ❌ Error: "Admin login not working" or "Invalid credentials"

### Cause
- Wrong username/password
- Database not seeded
- Password hashing issue

### ✅ Solution

**1. Verify seed data was imported:**
- Check in phpMyAdmin → `users` table
- Should have at least one admin user

**2. Default credentials (from seed.sql):**
- Username: `admin`
- Password: `Admin@123`

**3. Reset admin password manually:**
```sql
UPDATE users 
SET password = '$2y$10$YourHashedPasswordHere' 
WHERE username = 'admin';
```

**4. Test login endpoint directly:**
Visit: `https://cal.prpl.com.au/backend/api/auth/login-test.php`

---

## ❌ Error: "Files uploaded but changes don't show"

### Cause
Browser or server caching.

### ✅ Solution

**1. Clear browser cache:**
- Ctrl+Shift+Delete → Clear browsing data
- Or hard refresh: Ctrl+Shift+R

**2. Check uploaded files:**
- Verify file timestamps in cPanel File Manager
- Ensure new files actually uploaded

**3. Clear server cache:**
Some hosts have server-side caching. Check cPanel for cache clearing options.

**4. Add cache busting:**
The build process already adds hashes to filenames (`main.244d1c8f.js`), so this should not be an issue.

---

## 🔍 Debugging Checklist

When something doesn't work:

1. ✅ Check browser console (F12) for errors
2. ✅ Check Network tab for failed requests
3. ✅ Verify file structure on server
4. ✅ Check cPanel error logs
5. ✅ Test backend endpoints directly
6. ✅ Clear browser cache
7. ✅ Verify database connection
8. ✅ Check file permissions
9. ✅ Ensure PHP version is 7.4+
10. ✅ Verify all config files updated

---

## 📞 Still Having Issues?

**Information to gather before seeking help:**

1. Exact error message (screenshot)
2. Browser console errors (F12)
3. URL where error occurs
4. What you were trying to do
5. cPanel error log entries
6. PHP version (from cPanel)
7. Hosting provider name

**Check these files:**
- `frontend/build/index.html` - verify paths
- `backend/config/database.php` - verify credentials
- `backend/.htaccess` - verify CORS settings
- cPanel Error Logs - look for PHP errors

---

## 🛠️ Quick Fixes Summary

| Error | Quick Fix |
|-------|-----------|
| SyntaxError | Rebuild with `"homepage": "."` in package.json |
| 404 on routes | Check `.htaccess` in public_html root |
| CORS error | Update domain in `backend/.htaccess` |
| DB error | Verify credentials in `database.php` |
| 500 error | Check cPanel error logs, verify PHP 7.4+ |
| Blank page | Check browser console, verify file uploads |
| Login fails | Verify seed data imported, check credentials |
| No changes | Clear cache, verify files uploaded |

---

**Remember:** After fixing any issue, always:
1. Clear browser cache
2. Test in incognito/private window
3. Check multiple browsers if possible
