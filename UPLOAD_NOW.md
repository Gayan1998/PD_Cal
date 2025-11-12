# ⚡ UPLOAD THESE FILES NOW

Your deployment package is ready in: `deployment_package/`

---

## 📤 What to Upload

Upload **EVERYTHING** from `deployment_package/` to `public_html/` on your server.

### Critical Files (Must be uploaded correctly):

1. **`.htaccess`** 
   - From: `deployment_package/.htaccess`
   - To: `public_html/.htaccess`
   - ⚠️ This file fixes the MIME type error!

2. **`index.html`**
   - From: `deployment_package/index.html`
   - To: `public_html/index.html`

3. **`static/` folder**
   - From: `deployment_package/static/`
   - To: `public_html/static/`
   - Contains: CSS and JS files

4. **`backend/` folder**
   - From: `deployment_package/backend/`
   - To: `public_html/backend/`
   - Contains: All PHP files

5. **`test-deployment.html`**
   - From: `deployment_package/test-deployment.html`
   - To: `public_html/test-deployment.html`
   - Use this to test after upload

---

## ⚙️ After Upload - Configure

### 1. Update Database Config
Edit on server: `public_html/backend/config/database.php`

```php
private $host = 'localhost';              // Usually localhost
private $db_name = 'YOUR_DATABASE_NAME';  // From cPanel
private $username = 'YOUR_DB_USERNAME';   // From cPanel
private $password = 'YOUR_DB_PASSWORD';   // From cPanel
```

### 2. Update JWT Secret
Edit on server: `public_html/backend/config/jwt.php`

Change line 9 to a random 64-character string:
```php
$jwtSecret = getenv('JWT_SECRET_KEY') ?: 'generate_random_64_char_string_here';
```

### 3. Disable Debug Mode
Edit on server: `public_html/backend/.htaccess`

Change lines 2-3:
```apache
php_flag display_errors off
php_value error_reporting 0
```

---

## ✅ Test Your Deployment

1. **Visit test page:**
   https://cal.prpl.com.au/test-deployment.html
   
   Click all test buttons - all should pass ✅

2. **Visit main app:**
   https://cal.prpl.com.au
   
   Should load without errors

3. **Check browser console (F12):**
   Should see NO MIME type errors

---

## 🎯 Expected Results

### ✅ CORRECT - Static files work:
```
https://cal.prpl.com.au/static/js/main.244d1c8f.js
→ Shows JavaScript code
```

### ❌ WRONG - Still showing error:
```
The script was loaded with MIME type "text/html"
→ .htaccess not uploaded correctly
```

If still getting error:
1. Re-upload `.htaccess` to `public_html/`
2. Make sure hidden files are visible in FTP
3. Clear browser cache (Ctrl+Shift+R)

---

## 📞 Need Help?

- **Quick Fix:** See `URGENT_FIX.md`
- **All Errors:** See `COMMON_ERRORS.md`
- **Full Guide:** See `DEPLOYMENT_GUIDE.md`

---

**Ready? Start uploading! 🚀**

Location: `deployment_package/` → Upload to → `public_html/`
