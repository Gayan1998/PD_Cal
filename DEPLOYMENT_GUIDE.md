# Deployment Guide - Shared Hosting
## Purple Engineering Pressure Drop Calculator

This guide will help you deploy the application to your shared hosting environment (e.g., cPanel).

---

## 📋 Pre-Deployment Checklist

### Requirements
- ✅ Shared hosting with PHP 7.4+ support
- ✅ MySQL database access
- ✅ SSH access (optional but recommended)
- ✅ FTP/SFTP access or File Manager
- ✅ Domain configured: `cal.prpl.com.au`

---

## 🔧 Step 1: Prepare Your Production Files

### 1.1 Build the React Frontend

```bash
cd frontend
npm install
npm run build
```

This creates an optimized production build in `frontend/build/` directory.

---

## 🗄️ Step 2: Database Setup

### 2.1 Create MySQL Database (via cPanel)

1. Log into your cPanel
2. Go to **MySQL Databases**
3. Create a new database (e.g., `prplcomau_pdcalc`)
4. Create a new MySQL user (e.g., `prplcomau_pdcalc_user`)
5. Set a strong password
6. Add the user to the database with **ALL PRIVILEGES**
7. **Note down these credentials:**
   - Database name
   - Database username
   - Database password
   - Database host (usually `localhost`)

### 2.2 Import Database Schema

1. Go to **phpMyAdmin** in cPanel
2. Select your new database
3. Click **Import** tab
4. Upload `database/schema.sql`
5. Click **Go**
6. Upload `database/seed.sql` (for initial data)
7. Click **Go**

---

## 📤 Step 3: Upload Files to Server

### 3.1 File Structure on Server

Your shared hosting typically has a `public_html` folder (or `www`, `htdocs`). Here's how to organize:

```
public_html/
├── index.html                 (from frontend/build/)
├── static/                    (from frontend/build/static/)
├── asset-manifest.json        (from frontend/build/)
├── .htaccess                  (root .htaccess)
└── backend/
    ├── .htaccess              (backend .htaccess)
    ├── api/
    ├── config/
    ├── middleware/
    └── models/
```

### 3.2 Upload Via FTP/SFTP

Using FileZilla or similar:

1. **Upload Backend:**
   - Upload entire `backend/` folder to `public_html/backend/`

2. **Upload Frontend Build:**
   - Upload contents of `frontend/build/` to `public_html/`
   - This includes: `index.html`, `static/`, `asset-manifest.json`

3. **Upload Root .htaccess:**
   - Upload `.htaccess` to `public_html/.htaccess`

### 3.3 Alternative: Using cPanel File Manager

1. Log into cPanel
2. Open **File Manager**
3. Navigate to `public_html/`
4. Upload files using the upload button
5. Extract if you uploaded as ZIP

---

## ⚙️ Step 4: Configure Backend for Production

### 4.1 Update Database Configuration

Edit `backend/config/database.php`:

```php
<?php
class Database {
    private $host = 'localhost';              // Usually 'localhost'
    private $db_name = 'prplcomau_pdcalc';   // Your database name
    private $username = 'prplcomau_pdcalc_user'; // Your database user
    private $password = 'YOUR_STRONG_PASSWORD';  // Your database password
    public $conn;
    
    // ... rest of the file stays the same
}
```

### 4.2 Update JWT Secret Key

Edit `backend/config/jwt.php` - Change line 9:

```php
$jwtSecret = getenv('JWT_SECRET_KEY') ?: 'YOUR_RANDOM_SECURE_SECRET_KEY_HERE';
```

Generate a secure secret key (64+ characters):
```
Example: 8f7a9d3e2c1b5f6a4d8e9c7b3a2f1e5d9c8b7a6f4e3d2c1b9a8f7e6d5c4b3a2f1e
```

### 4.3 Disable Debug Mode

Edit `backend/.htaccess` - Change lines 2-3:

```apache
# Disable error display in production
php_flag display_errors off
php_value error_reporting 0
```

### 4.4 Update CORS Settings

Edit `backend/.htaccess` - Verify line 10 has your domain:

```apache
SetEnvIf Origin "^https?://(www\.)?(cal)\.prpl\.com\.au$" CORS_ALLOWED_ORIGIN=$0
```

---

## 🔒 Step 5: Security Configuration

### 5.1 Set File Permissions (via SSH or File Manager)

```bash
# For directories (755)
find backend/ -type d -exec chmod 755 {} \;

# For files (644)
find backend/ -type f -exec chmod 644 {} \;

# Protect config directory
chmod 750 backend/config/
chmod 640 backend/config/*.php
```

### 5.2 Protect Sensitive Files

Ensure your `.htaccess` files are uploaded correctly to block:
- `.sql` files
- `.env` files
- `.log` files
- `.md` files

### 5.3 Enable HTTPS (Recommended)

1. In cPanel, go to **SSL/TLS Status**
2. Enable AutoSSL or install Let's Encrypt certificate
3. Once SSL is active, uncomment in root `.htaccess` (lines 44-45):

```apache
# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

---

## 🧪 Step 6: Test Your Deployment

### 6.1 Test Frontend

Visit: `https://cal.prpl.com.au`

You should see the calculator homepage.

### 6.2 Test Backend API

Visit: `https://cal.prpl.com.au/backend/api/test-endpoint.php`

Should return JSON response.

### 6.3 Test Database Connection

Visit: `https://cal.prpl.com.au/backend/test-db-simple.php`

Should show successful database connection.

### 6.4 Test Calculator Functionality

1. Try using the calculator without logging in
2. Test calculations work correctly

### 6.5 Test Admin Login

1. Go to: `https://cal.prpl.com.au/admin/login`
2. Login credentials from seed.sql:
   - Username: `admin`
   - Password: `Admin@123` (or check `database/seed.sql`)

---

## 🐛 Troubleshooting

### Issue: White Screen / Blank Page

**Solution:**
- Check browser console (F12) for JavaScript errors
- Verify all files from `frontend/build/` were uploaded
- Check `index.html` is in the root of `public_html/`

### Issue: API 404 Errors

**Solution:**
- Verify `backend/` folder exists in `public_html/`
- Check `.htaccess` files are uploaded
- Ensure mod_rewrite is enabled (contact hosting support)

### Issue: Database Connection Failed

**Solution:**
- Verify database credentials in `backend/config/database.php`
- Ensure database user has proper privileges
- Check database host (might not be `localhost`)
- Test connection via phpMyAdmin

### Issue: CORS Errors

**Solution:**
- Check `backend/.htaccess` CORS headers
- Verify domain matches: `cal.prpl.com.au`
- Clear browser cache
- Check if mod_headers is enabled

### Issue: 500 Internal Server Error

**Solution:**
- Check PHP error logs in cPanel
- Verify PHP version is 7.4+
- Check file permissions
- Look for syntax errors in PHP files

### Issue: JWT Token Issues

**Solution:**
- Verify JWT secret key is set in `backend/config/jwt.php`
- Clear browser localStorage
- Check server time is correct (JWT uses timestamps)

---

## 📝 Post-Deployment Tasks

### Change Default Admin Password

1. Login as admin
2. Navigate to Settings or User Management
3. Change the default password immediately

### Setup Backups

1. **Database Backup:**
   - Use cPanel > Backup Wizard
   - Schedule regular backups

2. **File Backup:**
   - Backup `backend/` folder regularly
   - Keep local copy of production files

### Monitor Error Logs

- Check cPanel > Error Logs regularly
- Setup email alerts for critical errors

---

## 🔄 Updating After Deployment

### Frontend Updates

```bash
cd frontend
npm run build
```

Then upload new files from `frontend/build/` to `public_html/`

### Backend Updates

- Upload modified PHP files to `backend/` folder
- Clear any server-side caches

### Database Updates

- Export current database first (backup!)
- Run new SQL migrations via phpMyAdmin
- Test thoroughly

---

## 📞 Support Contacts

- **Hosting Support:** Contact your hosting provider's support
- **PHP Version:** Ensure PHP 7.4+ is selected in cPanel > PHP Selector
- **Module Issues:** Request enabling: mod_rewrite, mod_headers

---

## ✅ Deployment Verification Checklist

- [ ] Database created and imported successfully
- [ ] Database credentials updated in `backend/config/database.php`
- [ ] JWT secret key changed in `backend/config/jwt.php`
- [ ] All frontend build files uploaded to `public_html/`
- [ ] Backend folder uploaded to `public_html/backend/`
- [ ] .htaccess files uploaded correctly
- [ ] CORS domain configured correctly
- [ ] Debug mode disabled in production
- [ ] SSL certificate installed and HTTPS enabled
- [ ] Frontend loads correctly
- [ ] API endpoints respond correctly
- [ ] Calculator functionality works
- [ ] Admin login works
- [ ] Default admin password changed
- [ ] Backups configured
- [ ] Error logs checked

---

## 🎉 Your Application is Live!

Main URL: `https://cal.prpl.com.au`
Admin Panel: `https://cal.prpl.com.au/admin/login`

**Remember:** Always test changes in a staging environment before deploying to production!
