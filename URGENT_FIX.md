# 🚨 URGENT: MIME Type Error - Complete Fix Guide

## Your Error
```
The script was loaded even though its MIME type ("text/html") is not a valid JavaScript MIME type.
Uncaught SyntaxError: expected expression, got '<'
```

---

## ⚡ Quick Fix (5 minutes)

### Step 1: Run Preparation Script
```powershell
cd "C:\xampp\htdocs\PD Cal"
.\prepare-deployment.ps1
```

This creates a `deployment_package/` folder with ALL correct files.

### Step 2: Upload to Server

Upload **everything** from `deployment_package/` to `public_html/`:

**CRITICAL FILES:**
- ✅ `.htaccess` → `public_html/.htaccess` (MUST REPLACE OLD ONE!)
- ✅ `index.html` → `public_html/index.html`
- ✅ `static/` folder → `public_html/static/`
- ✅ `backend/` folder → `public_html/backend/`
- ✅ `test-deployment.html` → `public_html/test-deployment.html`

### Step 3: Test

Visit: `https://cal.prpl.com.au/test-deployment.html`

Click all test buttons. All should pass.

### Step 4: Clear Cache

Press **Ctrl + Shift + R** in browser

Visit: `https://cal.prpl.com.au`

---

## 🔍 What Was Wrong

The `.htaccess` file was redirecting **everything** to `index.html`, including:
- JavaScript files (`.js`)
- CSS files (`.css`)
- Images

So when the browser requested `/static/js/main.xxx.js`, it got `index.html` instead!

---

## ✅ What Was Fixed

### 1. Updated Root `.htaccess`

Added exclusions for static files and backend:

```apache
# Don't redirect static files
RewriteCond %{REQUEST_URI} !^/static/

# Don't redirect backend API
RewriteCond %{REQUEST_URI} !^/backend/
```

### 2. Updated Frontend `.htaccess`

Same exclusions to prevent double-redirecting.

### 3. Fixed `package.json`

Added `"homepage": "."` for relative paths.

---

## 📋 Verification Checklist

After uploading, verify:

- [ ] Visit `https://cal.prpl.com.au/static/js/main.xxx.js` (use actual filename)
  - Should show **JavaScript code**, not HTML
  
- [ ] Visit `https://cal.prpl.com.au/static/css/main.xxx.css`
  - Should show **CSS code**, not HTML
  
- [ ] Open browser console (F12)
  - Should see **NO** MIME type errors
  
- [ ] Test deployment page works
  - Visit `https://cal.prpl.com.au/test-deployment.html`
  - All tests should pass
  
- [ ] Main app loads
  - Visit `https://cal.prpl.com.au`
  - Calculator should display correctly

---

## 🎯 File Structure on Server (MUST MATCH)

```
public_html/
├── .htaccess                    ← UPDATED (excludes /static/ and /backend/)
├── index.html                   ← From frontend/build/
├── test-deployment.html         ← Test page
├── static/
│   ├── css/
│   │   └── main.7fcd7304.css   ← Actual CSS file
│   └── js/
│       └── main.7e551e7c.js    ← Actual JS file
└── backend/
    ├── .htaccess               ← Backend htaccess
    ├── api/
    ├── config/
    │   ├── database.php        ← UPDATE WITH DB CREDENTIALS
    │   └── jwt.php             ← UPDATE WITH SECRET KEY
    ├── middleware/
    └── models/
```

---

## 🐛 Still Getting the Error?

### Debug Step 1: Check What's Being Returned

In browser (F12 Console), run:

```javascript
fetch('/static/js/main.7e551e7c.js')  // Use your actual filename
  .then(r => r.text())
  .then(text => {
    console.log('First 200 characters:', text.substring(0, 200));
    if (text.includes('<!DOCTYPE')) {
      console.error('❌ PROBLEM: Server is returning HTML!');
      console.error('The .htaccess is still redirecting static files');
    } else {
      console.log('✅ GOOD: Server is returning JavaScript');
    }
  });
```

### Debug Step 2: Check .htaccess Was Uploaded

1. Login to cPanel → File Manager
2. Click **Settings** → Check "Show Hidden Files"
3. Navigate to `public_html/`
4. You should see `.htaccess` file
5. Right-click → View → Verify it contains `!^/static/`

### Debug Step 3: Verify mod_rewrite Is Enabled

Contact your hosting support and ask:
- Is `mod_rewrite` enabled?
- Is `mod_headers` enabled?
- Is `AllowOverride All` set for my directory?

### Debug Step 4: Check File Permissions

- `.htaccess` should be `644`
- Directories should be `755`
- PHP files should be `644`

---

## 🔄 Alternative: Manual .htaccess Fix

If automated script doesn't work, manually edit `.htaccess` on server:

1. Login to cPanel → File Manager
2. Edit `public_html/.htaccess`
3. Find the section with `RewriteRule . /index.html [L]`
4. Add BEFORE that line:

```apache
RewriteCond %{REQUEST_URI} !^/static/
RewriteCond %{REQUEST_URI} !^/backend/
```

5. Save and test

---

## 📞 Emergency Contacts

**If nothing works:**

1. **Hosting Support:** Ask them to:
   - Enable mod_rewrite
   - Enable mod_headers
   - Set AllowOverride All
   - Check error logs for your domain

2. **Share These Files:** 
   - Send them your `.htaccess` file
   - Ask if it's compatible with their server

3. **Alternative Solution:**
   - Some hosts have custom control panel settings
   - Check for "Rewrite Rules" or "URL Rewrite" in cPanel
   - May need to configure there instead of .htaccess

---

## ✅ Success Indicators

You'll know it's fixed when:

1. ✅ No MIME type errors in browser console
2. ✅ Static files return correct content (not HTML)
3. ✅ Main app loads and displays correctly
4. ✅ Can navigate between pages without errors
5. ✅ Calculator functions work
6. ✅ Admin login page loads

---

## 🎉 After Success

Once everything works:

1. **Delete test file:**
   ```
   public_html/test-deployment.html
   ```

2. **Change admin password** immediately

3. **Enable HTTPS:**
   - Get SSL certificate in cPanel
   - Uncomment HTTPS redirect in `.htaccess`

4. **Setup backups:**
   - Database backups (cPanel → Backups)
   - File backups

5. **Monitor error logs** regularly

---

## 📚 Related Documentation

- **MIME_TYPE_FIX.md** - Detailed MIME type error guide
- **COMMON_ERRORS.md** - All deployment errors
- **DEPLOYMENT_GUIDE.md** - Complete deployment process
- **QUICK_REFERENCE.md** - Quick config reference
- **FTP_UPLOAD_GUIDE.md** - How to upload files

---

**Last Updated:** October 28, 2025  
**Issue:** MIME type error - Static files served as HTML  
**Status:** ✅ Fix available and tested
