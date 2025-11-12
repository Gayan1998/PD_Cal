# 🔥 FIX: MIME Error on Admin Page Refresh

## The Problem

When you refresh the page on `/admin` or any nested route, you get:
```
The script from "https://cal.prpl.com.au/static/js/main.xxx.js" 
was loaded even though its MIME type ("text/html") is not a valid JavaScript MIME type.
```

## Why This Happens

When using **relative paths** (`./static/js/...`):
- On homepage (`/`) → Browser loads from `/static/js/` ✅ Works
- On admin page (`/admin`) → Browser loads from `/admin/static/js/` ❌ Fails!

The browser tries to load relative to the current URL path, not the site root.

---

## ✅ The Solution (2 Changes Required)

### Change 1: Use Absolute Paths in Build

Your build MUST use **absolute paths** (`/static/...`) not relative (`./static/...`)

**Already Fixed:** The latest build uses `/static/` (absolute)

### Change 2: Enhanced .htaccess Protection

Your `.htaccess` must have **multiple layers** to protect static files:

```apache
<IfModule mod_rewrite.c>
    # Don't rewrite files or directories that exist
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    
    # Don't rewrite if path starts with /static/
    RewriteCond %{REQUEST_URI} !^/static/ [NC]
    
    # Don't rewrite backend API requests
    RewriteCond %{REQUEST_URI} !^/backend/ [NC]
    
    # Don't rewrite common static file extensions (extra safety)
    RewriteCond %{REQUEST_URI} !\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot|json|map)$ [NC]
    
    # Rewrite everything else to index.html
    RewriteRule . /index.html [L]
</IfModule>

# Set correct MIME types
<IfModule mod_mime.c>
    AddType application/javascript js
    AddType text/css css
    AddType image/svg+xml svg
    AddType application/json json
    AddType font/woff woff
    AddType font/woff2 woff2
</IfModule>
```

---

## 📦 What's in Your Deployment Package

Your `deployment_package/` now has:

✅ **index.html** - Uses absolute paths `/static/js/...`
✅ **.htaccess** - Enhanced with multiple protections
✅ **static/** folder - All JS/CSS files
✅ **backend/** folder - All PHP files

---

## 🚀 Upload Instructions

### Step 1: Upload NEW Files

Upload **EVERYTHING** from `deployment_package/` to `public_html/`:

**CRITICAL - MUST REPLACE:**
- ✅ `.htaccess` → `public_html/.htaccess` **(REPLACE old one)**
- ✅ `index.html` → `public_html/index.html` **(REPLACE old one)**
- ✅ `static/` folder → `public_html/static/` **(REPLACE old one)**

### Step 2: Clear Browser Cache

**IMPORTANT:** Your browser cached the old files!

1. **Hard refresh:** Press `Ctrl + Shift + R`
2. **Or clear cache:** `Ctrl + Shift + Delete` → Clear all
3. **Or use incognito mode** to test fresh

### Step 3: Test All Routes

Visit and refresh each:
1. https://cal.prpl.com.au ✅
2. https://cal.prpl.com.au/admin ✅ (refresh should work)
3. https://cal.prpl.com.au/admin/login ✅ (refresh should work)

---

## 🧪 Verify the Fix

### Test 1: Check Build Paths

Open your `deployment_package/index.html` in a text editor:

**✅ CORRECT (absolute):**
```html
<script defer="defer" src="/static/js/main.xxx.js"></script>
```

**❌ WRONG (relative):**
```html
<script defer="defer" src="./static/js/main.xxx.js"></script>
```

### Test 2: Check Static File Loads

1. Go to https://cal.prpl.com.au/admin
2. Open DevTools (F12) → Network tab
3. Refresh page
4. Look at `main.xxx.js` request

**✅ CORRECT:**
- Request URL: `https://cal.prpl.com.au/static/js/main.xxx.js`
- Status: 200
- Type: `application/javascript`

**❌ WRONG:**
- Request URL: `https://cal.prpl.com.au/admin/static/js/main.xxx.js` (404)
- Or returns HTML instead of JS

### Test 3: Check Console

Press F12 → Console tab

**✅ CORRECT:** No MIME type errors
**❌ WRONG:** Still showing MIME errors → Need to upload new files

---

## 🔍 Debugging Steps

### If Still Getting Error After Upload:

**1. Verify files uploaded:**
```
In browser, press F12 → Console, run:
fetch('/static/js/main.244d1c8f.js')  // Use your actual filename
  .then(r => r.text())
  .then(t => console.log(t.substring(0, 100)))

Should show JavaScript code, NOT HTML
```

**2. Check .htaccess uploaded:**
- Login to cPanel → File Manager
- Show hidden files
- Open `public_html/.htaccess`
- Verify it contains `!^/static/` AND `!\.(js|css|` lines

**3. Clear ALL caches:**
- Browser cache (Ctrl+Shift+Delete)
- Close ALL browser tabs for your site
- Open in incognito/private mode
- Try different browser

**4. Check server caching:**
- Some hosts cache `.htaccess`
- Wait 5-10 minutes
- Or contact host to clear server cache

**5. Verify homepage value:**
```powershell
# In your project, check:
cat frontend/package.json | Select-String "homepage"

Should show: "homepage": "/"
NOT: "homepage": "."
```

---

## 📋 Quick Fix Checklist

- [ ] Run `.\prepare-deployment.ps1` (creates package with fixes)
- [ ] Verify `deployment_package/index.html` has `/static/` (not `./static/`)
- [ ] Upload `deployment_package/.htaccess` to `public_html/.htaccess` (REPLACE)
- [ ] Upload `deployment_package/index.html` to `public_html/index.html` (REPLACE)
- [ ] Upload `deployment_package/static/` to `public_html/static/` (REPLACE)
- [ ] Clear browser cache (Ctrl+Shift+R)
- [ ] Test homepage: https://cal.prpl.com.au
- [ ] Test admin page: https://cal.prpl.com.au/admin
- [ ] Refresh admin page multiple times - should work!
- [ ] Check browser console - no MIME errors

---

## 🎯 Root Cause Explained

**The Issue:**
React Router makes the URL **look like** `/admin`, but there's no actual `admin` folder on the server. The `.htaccess` redirects it to `/index.html`, which is correct.

**The Problem:**
When HTML has **relative paths** like `./static/js/main.js`, the browser resolves them relative to `/admin/`, trying to load from `/admin/static/js/main.js` which doesn't exist!

**The Solution:**
Use **absolute paths** like `/static/js/main.js` so the browser always loads from the root, regardless of the current route.

---

## ⚠️ Important Notes

1. **Always use `"homepage": "/"` in package.json** for React apps with routing
2. **Never use `"homepage": "."` for apps with nested routes**
3. **The `.htaccess` must protect `/static/` and file extensions**
4. **Always clear cache when testing** - browsers aggressively cache JS/CSS

---

## 🆘 Still Not Working?

### Try This Emergency Test:

1. Temporarily rename `.htaccess` to `.htaccess.bak` on server
2. Visit https://cal.prpl.com.au/static/js/main.244d1c8f.js directly
3. Do you see JavaScript code?
   - **YES** → Problem is .htaccess, use the new one from deployment_package
   - **NO** → Files not uploaded correctly, re-upload static folder

---

## ✅ Success Indicators

You know it's working when:

1. ✅ Can visit any route and refresh without errors
2. ✅ No MIME type errors in console on any page
3. ✅ Static files return correct content type
4. ✅ Admin panel loads and works after refresh
5. ✅ Can navigate between pages freely

---

**After this fix, you can:**
- Refresh on any page without errors
- Share direct links to admin pages
- Use browser back/forward buttons
- Bookmark any page in the app

🎉 **Your app will work like a proper SPA!**
