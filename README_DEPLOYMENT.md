# Purple Engineering - Pressure Drop Calculator
## Deployment Documentation Index

---

## 🚨 **HAVING ERRORS?** Start Here:

### Got MIME error when refreshing on /admin page?
👉 **[FINAL_FIX_SUMMARY.md](FINAL_FIX_SUMMARY.md)** - Complete fix for nested routes
👉 **[ADMIN_REFRESH_FIX.md](ADMIN_REFRESH_FIX.md)** - Detailed explanation

### Got "MIME type error" or "SyntaxError" on homepage?
👉 **[URGENT_FIX.md](URGENT_FIX.md)** - Quick 5-minute fix

### App deployed but having other issues?
👉 **[COMMON_ERRORS.md](COMMON_ERRORS.md)** - Complete troubleshooting guide

---

## 📚 Documentation Files

### Getting Started
1. **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Complete step-by-step deployment guide
   - Database setup
   - File upload instructions
   - Configuration
   - Security hardening
   - Testing

2. **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - One-page quick reference
   - Essential config changes
   - File structure
   - Quick commands
   - Test URLs

3. **[FTP_UPLOAD_GUIDE.md](FTP_UPLOAD_GUIDE.md)** - How to upload files
   - FileZilla guide
   - cPanel File Manager
   - WinSCP alternative

### Troubleshooting
4. **[URGENT_FIX.md](URGENT_FIX.md)** - MIME type error fix
   - For: "text/html is not valid JavaScript MIME type"
   - Quick fix steps
   - Verification methods

5. **[MIME_TYPE_FIX.md](MIME_TYPE_FIX.md)** - Detailed MIME type troubleshooting
   - Understanding the issue
   - Complete solutions
   - Debugging steps

6. **[COMMON_ERRORS.md](COMMON_ERRORS.md)** - All deployment errors
   - MIME type errors
   - CORS errors
   - Database errors
   - 404/500 errors
   - Authentication issues

7. **[SYNTAX_ERROR_FIX.md](SYNTAX_ERROR_FIX.md)** - Path configuration fix
   - Absolute vs relative paths
   - package.json configuration

---

## 🚀 Quick Deploy (Recommended)

### Method 1: Automated Script (Easiest)

```powershell
# Run from project root
.\prepare-deployment.ps1
```

This will:
- ✅ Verify configuration
- ✅ Build frontend with correct paths
- ✅ Run security checks
- ✅ Create deployment package

Then upload files from `deployment_package/` folder to your server.

### Method 2: Manual Build

```powershell
# 1. Build frontend
cd frontend
npm run build

# 2. Create deployment folder
# 3. Copy files manually (see DEPLOYMENT_GUIDE.md)
```

---

## 📋 Deployment Checklist

### Before Deploying
- [ ] Database created in cPanel
- [ ] Database credentials noted
- [ ] Strong JWT secret key generated
- [ ] Frontend built with `"homepage": "."`
- [ ] All files in deployment package

### During Upload
- [ ] All files uploaded to correct locations
- [ ] `.htaccess` files uploaded (including hidden files)
- [ ] File permissions set correctly
- [ ] Database imported (schema.sql + seed.sql)

### After Upload
- [ ] Update `backend/config/database.php` with credentials
- [ ] Update `backend/config/jwt.php` with secret key
- [ ] Test using `test-deployment.html`
- [ ] Verify main app loads
- [ ] Test admin login
- [ ] Change default admin password
- [ ] Enable HTTPS
- [ ] Delete test files

---

## 🧪 Testing Your Deployment

### Automated Test Page

Visit: `https://cal.prpl.com.au/test-deployment.html`

This page tests:
- ✅ Static files loading correctly
- ✅ Backend connectivity
- ✅ Database connection
- ✅ CORS headers

### Manual Tests

1. **Frontend:** https://cal.prpl.com.au
2. **API Test:** https://cal.prpl.com.au/backend/api/test-endpoint.php
3. **DB Test:** https://cal.prpl.com.au/backend/test-db-simple.php
4. **Admin:** https://cal.prpl.com.au/admin/login

---

## 🔧 Key Files to Configure

### 1. Database Configuration
📁 `backend/config/database.php`
```php
private $host = 'localhost';
private $db_name = 'YOUR_DATABASE_NAME';
private $username = 'YOUR_DATABASE_USER';
private $password = 'YOUR_DATABASE_PASSWORD';
```

### 2. JWT Secret
📁 `backend/config/jwt.php`
```php
$jwtSecret = getenv('JWT_SECRET_KEY') ?: 'YOUR_64_CHAR_SECRET';
```

### 3. Frontend Path Configuration
📁 `frontend/package.json`
```json
{
  "homepage": ".",  // Must be set for shared hosting
  ...
}
```

---

## 🏗️ File Structure

### On Your Server (public_html)
```
public_html/
├── .htaccess                 ← React Router + CORS config
├── index.html                ← React app entry
├── test-deployment.html      ← Test page (delete after success)
├── static/
│   ├── css/
│   │   └── main.xxx.css
│   └── js/
│       └── main.xxx.js
└── backend/
    ├── .htaccess             ← Backend config
    ├── api/
    │   ├── auth/
    │   ├── calculator/
    │   ├── screen-types/
    │   ├── settings/
    │   ├── strainer-sizes/
    │   ├── strainer-types/
    │   └── strainers/
    ├── config/
    │   ├── database.php      ← UPDATE THIS
    │   ├── jwt.php           ← UPDATE THIS
    │   └── cors.php
    ├── middleware/
    └── models/
```

---

## ⚠️ Common Issues & Solutions

| Issue | Solution File | Quick Fix |
|-------|---------------|-----------|
| MIME type error | URGENT_FIX.md | Run `.\prepare-deployment.ps1` and re-upload |
| SyntaxError | SYNTAX_ERROR_FIX.md | Add `"homepage": "."` to package.json |
| 404 on routes | COMMON_ERRORS.md | Check `.htaccess` uploaded |
| CORS error | COMMON_ERRORS.md | Update domain in `backend/.htaccess` |
| DB connection | COMMON_ERRORS.md | Check credentials in `database.php` |
| 500 error | COMMON_ERRORS.md | Check cPanel error logs |
| Blank page | COMMON_ERRORS.md | Clear cache, check console |

---

## 🔒 Security Notes

1. **Change default admin password** immediately after deployment
2. **Use strong JWT secret** (64+ characters)
3. **Enable HTTPS** via cPanel SSL/TLS
4. **Remove test files** after successful deployment:
   - `test-deployment.html`
   - `backend/test-*.php`
   - `backend/debug.php`
   - `backend/info.php`

---

## 📞 Support & Resources

### Documentation
- Full guides in this directory (see list above)
- Inline comments in code files

### Hosting Support
- Enable `mod_rewrite` if needed
- Enable `mod_headers` if needed
- PHP version should be 7.4+

### Backup Strategy
1. **Database:** cPanel → Backups → Download Database Backup
2. **Files:** Download entire `backend/` folder regularly
3. **Automated:** Setup cPanel automated backups

---

## 🎯 Success Criteria

Your deployment is successful when:

- ✅ Main app loads at https://cal.prpl.com.au
- ✅ Calculator functions work
- ✅ Admin login works
- ✅ No console errors
- ✅ All test-deployment.html tests pass
- ✅ Can create/edit data in admin panel
- ✅ HTTPS is enabled
- ✅ Admin password changed

---

## 📝 Version Info

- **React:** 18.2.0
- **PHP Required:** 7.4+
- **Database:** MySQL 5.7+
- **Server:** Apache with mod_rewrite

---

## 🔄 Updating After Deployment

### Frontend Changes
```powershell
cd frontend
npm run build
# Upload frontend/build/* to public_html/
```

### Backend Changes
- Upload modified PHP files to `backend/` folder
- Clear any server caches if available

### Database Changes
- Export current database first (backup!)
- Import new SQL changes via phpMyAdmin

---

## 📖 Where to Start?

**First time deploying?**
→ Start with [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

**Having an error?**
→ Check [COMMON_ERRORS.md](COMMON_ERRORS.md)

**Need quick reference?**
→ See [QUICK_REFERENCE.md](QUICK_REFERENCE.md)

**MIME type or SyntaxError?**
→ Go to [URGENT_FIX.md](URGENT_FIX.md)

---

**Good luck with your deployment! 🚀**
