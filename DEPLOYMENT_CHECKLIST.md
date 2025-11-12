# ✅ Deployment Checklist - Print This!

## Phase 1: Preparation ✅ DONE
- [x] Build frontend with correct configuration
- [x] Create deployment package
- [x] Verify all files present
- [x] Security checks completed

**Status:** Package ready in `deployment_package/` folder

---

## Phase 2: Database Setup
- [ ] Login to cPanel
- [ ] Create MySQL database
  - Database name: ________________
  - Username: ________________
  - Password: ________________
- [ ] Go to phpMyAdmin
- [ ] Import `database_import/schema.sql`
- [ ] Import `database_import/seed.sql`
- [ ] Verify tables created (should see: users, screen_types, etc.)

---

## Phase 3: File Upload
- [ ] Connect to server via FTP or cPanel File Manager
- [ ] Navigate to `public_html/` directory
- [ ] Upload `.htaccess` to `public_html/.htaccess`
  - ⚠️ **CRITICAL:** This file fixes MIME errors!
  - Make sure hidden files are visible
  - Replace if file exists
- [ ] Upload `index.html` to `public_html/index.html`
- [ ] Upload `test-deployment.html` to `public_html/test-deployment.html`
- [ ] Upload entire `static/` folder to `public_html/static/`
  - Should contain `css/` and `js/` folders
- [ ] Upload entire `backend/` folder to `public_html/backend/`
  - Should contain `api/`, `config/`, etc.

---

## Phase 4: Configuration
- [ ] Edit `public_html/backend/config/database.php`
  - Update host (usually 'localhost')
  - Update database name
  - Update username
  - Update password
- [ ] Edit `public_html/backend/config/jwt.php`
  - Change JWT secret to random 64-char string
- [ ] Edit `public_html/backend/.htaccess`
  - Set `display_errors off`
  - Set `error_reporting 0`
- [ ] Verify `public_html/backend/.htaccess` has CORS headers
  - Check domain matches: cal.prpl.com.au

---

## Phase 5: Testing
- [ ] Visit: https://cal.prpl.com.au/test-deployment.html
  - [ ] Test 1: Static Files - Should PASS ✅
  - [ ] Test 2: Backend - Click test, Should PASS ✅
  - [ ] Test 3: Database - Click test, Should PASS ✅
  - [ ] Test 4: CORS - Click test, Should PASS ✅
- [ ] Check browser console (F12)
  - [ ] No MIME type errors
  - [ ] No 404 errors
  - [ ] No CORS errors
- [ ] Visit: https://cal.prpl.com.au
  - [ ] Page loads correctly
  - [ ] No errors in console
  - [ ] Calculator displays
- [ ] Test calculator functionality
  - [ ] Can select strainer type
  - [ ] Can enter values
  - [ ] Calculate button works
- [ ] Visit: https://cal.prpl.com.au/admin/login
  - [ ] Login page displays
  - [ ] Can login with: admin / Admin@123
  - [ ] Dashboard loads

---

## Phase 6: Security
- [ ] Login to admin panel
- [ ] Change admin password
  - Old: Admin@123
  - New: ________________
- [ ] Go to cPanel → SSL/TLS Status
- [ ] Enable SSL/AutoSSL for cal.prpl.com.au
- [ ] Edit `public_html/.htaccess`
  - Uncomment HTTPS redirect lines
- [ ] Test HTTPS: https://cal.prpl.com.au
- [ ] Delete test files:
  - [ ] Delete `public_html/test-deployment.html`
  - [ ] Delete `public_html/backend/test-db-simple.php`
  - [ ] Delete `public_html/backend/test-*.php`
  - [ ] Delete `public_html/backend/debug.php`
  - [ ] Delete `public_html/backend/info.php`

---

## Phase 7: Backup & Monitoring
- [ ] Setup cPanel automated backups
  - [ ] Database backup enabled
  - [ ] File backup enabled
- [ ] Download manual backup
  - [ ] Database exported via phpMyAdmin
  - [ ] Backend folder downloaded
- [ ] Check error logs
  - [ ] cPanel → Error Logs
  - [ ] No critical errors
- [ ] Test from different devices
  - [ ] Desktop browser
  - [ ] Mobile browser
  - [ ] Different browsers (Chrome, Firefox, Safari)

---

## Phase 8: Final Verification
- [ ] Main site: https://cal.prpl.com.au ✅
- [ ] Admin panel: https://cal.prpl.com.au/admin ✅
- [ ] Calculator works ✅
- [ ] Admin features work ✅
- [ ] HTTPS enabled ✅
- [ ] No console errors ✅
- [ ] Admin password changed ✅
- [ ] Test files deleted ✅
- [ ] Backups configured ✅

---

## 🎉 Deployment Complete!

**Live URL:** https://cal.prpl.com.au

**Admin Login:** https://cal.prpl.com.au/admin/login
- Username: admin
- Password: [your new password]

---

## 📝 Important Notes

**Date Deployed:** _______________

**Database Details:**
- Host: _______________
- Database: _______________
- Username: _______________
- Password: [stored securely]

**JWT Secret:** [stored securely]

**Admin Password:** [stored securely]

**Hosting Provider:** _______________
**Support Contact:** _______________

---

## 🚨 If Something Goes Wrong

1. **MIME Type Error:** See `URGENT_FIX.md`
2. **Other Errors:** See `COMMON_ERRORS.md`
3. **General Help:** See `DEPLOYMENT_GUIDE.md`

**Hosting Support:** Contact if mod_rewrite issues

---

**Print this checklist and check off each item as you complete it!**
