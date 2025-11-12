# 🔥 FIX: MIME Type Error - Files Loading as HTML

## The Error You're Seeing

```
The script from "https://cal.prpl.com.au/static/js/main.xxx.js" 
was loaded even though its MIME type ("text/html") is not a valid JavaScript MIME type.

The stylesheet https://cal.prpl.com.au/static/css/main.xxx.css 
was not loaded because its MIME type, "text/html", is not "text/css".

Uncaught SyntaxError: expected expression, got '<'
```

## What This Means

Your **static files (JS/CSS) are being returned as HTML** instead of their actual content. 

This happens when `.htaccess` is redirecting **ALL requests** (including static files) to `index.html`.

---

## ✅ The Fix

### Files to Upload to Server

You need to upload **2 critical files**:

#### 1. Root `.htaccess` 
📁 Upload to: `public_html/.htaccess`

```apache
# Purple Engineering - Pressure Drop Calculator
# Root .htaccess Configuration

# Enable Rewrite Engine
RewriteEngine On

# Allow CORS for API requests
<IfModule mod_headers.c>
    SetEnvIf Origin "^https?://(www\.)?(cal)\.prpl\.com\.au$" CORS_ALLOWED_ORIGIN=$0
    SetEnvIf Origin "^https?://(localhost|127\.0\.0\.1)(:[0-9]+)?$" CORS_ALLOWED_ORIGIN=$0
    
    Header always set Access-Control-Allow-Origin "%{CORS_ALLOWED_ORIGIN}e" env=CORS_ALLOWED_ORIGIN
    Header always set Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS"
    Header always set Access-Control-Allow-Headers "Content-Type, Authorization, X-Requested-With"
    Header always set Access-Control-Allow-Credentials "true"
    Header always set Vary "Origin"
</IfModule>

# Handle preflight OPTIONS requests
RewriteCond %{REQUEST_METHOD} OPTIONS
RewriteRule ^(.*)$ $1 [R=200,L,E=HTTP_ORIGIN:%{HTTP:Origin}]

# Set default charset
AddDefaultCharset UTF-8

# Prevent directory listing
Options -Indexes

# Protect sensitive files
<FilesMatch "\.(env|ini|log|sh|sql|md)$">
    Order allow,deny
    Deny from all
</FilesMatch>

# React Router - Frontend routing (IMPORTANT: Must be AFTER all other rules)
<IfModule mod_rewrite.c>
    # Don't rewrite files or directories that exist
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    
    # Don't rewrite static files
    RewriteCond %{REQUEST_URI} !^/static/
    
    # Don't rewrite backend API requests
    RewriteCond %{REQUEST_URI} !^/backend/
    
    # Rewrite everything else to index.html for React Router
    RewriteRule . /index.html [L]
</IfModule>
```

**Key Lines (Lines 40-48):**
These prevent static files and backend requests from being redirected to `index.html`.

---

### Quick Deploy Method

Run this command in your project:

```powershell
.\prepare-deployment.ps1
```

This automatically:
- ✅ Fixes the `.htaccess` files
- ✅ Rebuilds with correct configuration
- ✅ Creates deployment package

Then upload from `deployment_package/` folder.

---

## Manual Upload Steps

### Step 1: Upload Root .htaccess
1. Open your FTP client or cPanel File Manager
2. Navigate to `public_html/`
3. Upload the ROOT `.htaccess` from your project to `public_html/.htaccess`
4. **IMPORTANT:** If prompted, **REPLACE** the old file

### Step 2: Verify File Structure

Your server should look like this:

```
public_html/
├── .htaccess          ← MUST BE HERE (root htaccess)
├── index.html
├── static/
│   ├── css/
│   │   └── main.xxx.css
│   └── js/
│       └── main.xxx.js
└── backend/
    ├── .htaccess      ← Backend htaccess
    └── api/
```

### Step 3: Clear Cache
- **Hard refresh:** Ctrl + Shift + R
- Or open in **incognito/private window**

### Step 4: Test

Visit: `https://cal.prpl.com.au`

---

## 🧪 Verify the Fix

### Test 1: Check Static File Access

Open browser and visit directly:
```
https://cal.prpl.com.au/static/js/main.xxx.js
```

**✅ CORRECT:** Should show JavaScript code  
**❌ WRONG:** Shows HTML (your index.html content)

### Test 2: Check Browser Console

Press F12 → Console tab

**✅ CORRECT:** No MIME type errors  
**❌ WRONG:** Still showing MIME type errors

### Test 3: Check Network Tab

Press F12 → Network tab → Refresh page

Look at the `main.xxx.js` file:
- **✅ CORRECT:** Content-Type: `application/javascript`
- **❌ WRONG:** Content-Type: `text/html`

---

## ⚠️ Common Mistakes

### Mistake 1: Uploading to Wrong Location
The `.htaccess` MUST be in `public_html/` root, not in subdirectories.

### Mistake 2: Server Not Seeing .htaccess
In cPanel File Manager:
- Click **Settings** (top right)
- Check "Show Hidden Files (dotfiles)"
- Click **Save**

### Mistake 3: Old Files Cached
- Clear browser cache completely
- Try different browser or incognito
- Check file timestamp on server to ensure new file uploaded

### Mistake 4: mod_rewrite Not Enabled
Contact your hosting support to enable:
- `mod_rewrite`
- `mod_headers`

---

## 🔍 Debugging

### Check What's Being Served

In browser console (F12), run:

```javascript
fetch('/static/js/main.xxx.js')
  .then(r => r.text())
  .then(console.log)
```

**If you see HTML starting with `<!DOCTYPE html>`** → `.htaccess` is still redirecting static files

**If you see JavaScript code** → ✅ Fixed!

---

## Alternative: Test with .htaccess Disabled

To confirm `.htaccess` is the issue:

1. Temporarily rename `.htaccess` to `.htaccess.bak`
2. Test accessing static files directly
3. If files load correctly, the issue IS the `.htaccess` config
4. Upload the corrected `.htaccess`

---

## 📁 File Locations Summary

| File | Local Path | Server Path |
|------|------------|-------------|
| Root .htaccess | `.htaccess` | `public_html/.htaccess` |
| Frontend build | `frontend/build/.htaccess` | Merged into root .htaccess |
| Backend .htaccess | `backend/.htaccess` | `public_html/backend/.htaccess` |

---

## ✅ Quick Checklist

- [ ] Root `.htaccess` uploaded to `public_html/.htaccess`
- [ ] `.htaccess` contains `RewriteCond %{REQUEST_URI} !^/static/`
- [ ] `.htaccess` contains `RewriteCond %{REQUEST_URI} !^/backend/`
- [ ] Static files exist at `public_html/static/js/` and `public_html/static/css/`
- [ ] Browser cache cleared
- [ ] Tested in incognito/private window
- [ ] Static files accessible directly via URL

---

## 📞 Still Not Working?

**Check these:**

1. **Server Configuration:**
   - Is `mod_rewrite` enabled? (Contact hosting support)
   - Is `mod_headers` enabled?
   - Is `.htaccess` allowed to override? (AllowOverride setting)

2. **File Permissions:**
   - `.htaccess` should be `644`
   - Make sure server can read it

3. **Server Type:**
   - These fixes are for Apache servers
   - If using Nginx, you need different configuration

4. **Contact Hosting Support:**
   - Ask them to verify `mod_rewrite` is enabled
   - Ask them to check `.htaccess` is being processed

---

## 🎉 Expected Result

After fixing:
- ✅ Static files (JS/CSS) load correctly
- ✅ No MIME type errors in console
- ✅ React app loads and functions
- ✅ React Router works (can refresh on any route)
- ✅ Backend API accessible at `/backend/api/`

---

**See also:**
- `COMMON_ERRORS.md` - Full error troubleshooting guide
- `DEPLOYMENT_GUIDE.md` - Complete deployment instructions
- `QUICK_REFERENCE.md` - Configuration reference
