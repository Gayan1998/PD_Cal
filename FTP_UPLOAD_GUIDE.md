# FTP Upload Guide - Step by Step

## Option 1: Using FileZilla (Recommended)

### 1. Download FileZilla
- Download from: https://filezilla-project.org/
- Install FileZilla Client (not Server)

### 2. Connect to Your Server

1. Open FileZilla
2. Enter your credentials at the top:
   - **Host:** ftp.prpl.com.au (or IP address from cPanel)
   - **Username:** Your cPanel username
   - **Password:** Your cPanel password
   - **Port:** 21 (FTP) or 22 (SFTP - more secure)
3. Click "Quickconnect"

### 3. Navigate to public_html

- On the **right side** (Remote site), navigate to `/public_html/` or `/www/` or `/htdocs/`
- This is where your website files go

### 4. Upload Files

**Backend Folder:**
1. On **left side** (Local site), navigate to your project's `deployment_package/backend/`
2. On **right side** (Remote site), right-click → Create directory → Name it `backend`
3. Double-click to open the `backend` folder on remote
4. Drag the contents from left to right (all folders and files inside backend)

**Frontend Files:**
1. On **left side**, navigate to `deployment_package/`
2. Select these files/folders:
   - `index.html`
   - `asset-manifest.json`
   - `static/` folder
3. Drag them to the `public_html/` folder on the right

**Root .htaccess:**
1. Upload `.htaccess` file to `public_html/` root

**Final Structure on Server:**
```
public_html/
├── index.html
├── asset-manifest.json
├── static/
│   ├── css/
│   └── js/
├── .htaccess
└── backend/
    ├── .htaccess
    ├── api/
    ├── config/
    ├── middleware/
    └── models/
```

---

## Option 2: Using cPanel File Manager

### 1. Login to cPanel
- Go to: https://prpl.com.au:2083 (or your hosting control panel URL)
- Enter your cPanel username and password

### 2. Open File Manager
- Find and click **File Manager** icon
- Navigate to `public_html/` in the left sidebar

### 3. Upload Files

**Method A: Upload ZIP (Faster)**

1. On your computer, compress `deployment_package` to a ZIP file
2. In File Manager, click **Upload** button
3. Select your ZIP file
4. Wait for upload to complete
5. Back in File Manager, right-click the ZIP → **Extract**
6. Move files from extracted folder to proper locations
7. Delete the ZIP file after extraction

**Method B: Upload Individual Files**

1. Click **Upload** button
2. Select files/folders to upload
3. Wait for each upload to complete

### 4. Create backend Directory
1. In `public_html/`, click **+ Folder**
2. Name it `backend`
3. Upload backend files into this folder

### 5. Set Permissions (Important!)

Right-click each item and select **Permissions**:
- **Folders:** 755
- **PHP Files:** 644
- **Config files:** 640

---

## Option 3: Using WinSCP (Alternative to FileZilla)

### 1. Download WinSCP
- Download from: https://winscp.net/
- Free for Windows

### 2. Create New Connection
- **File Protocol:** SFTP (or FTP)
- **Host name:** ftp.prpl.com.au
- **Port:** 22 (SFTP) or 21 (FTP)
- **User name:** Your cPanel username
- **Password:** Your cPanel password
- Click **Login**

### 3. Upload Files
- Left panel = Your computer
- Right panel = Server
- Navigate to `public_html/` on right
- Drag and drop from left to right

---

## ⚠️ Common Issues

### Issue: Upload Very Slow
**Solution:**
- Try uploading as ZIP and extract on server
- Check your internet connection
- Try uploading during off-peak hours

### Issue: Permission Denied
**Solution:**
- Check you're uploading to the correct directory
- Verify your cPanel credentials
- Contact hosting support if needed

### Issue: Can't See .htaccess Files
**Solution:**
- In FileZilla: Server → Force showing hidden files
- In cPanel: Settings → Show hidden files (dotfiles)
- In WinSCP: Options → Preferences → Panels → Show hidden files

### Issue: Upload Failed/Interrupted
**Solution:**
- Resume upload in FileZilla (right-click → Resume)
- For large files, use ZIP method
- Check available disk space in cPanel

---

## ✅ Verify Upload Success

After uploading, check:
1. Visit: https://cal.prpl.com.au
   - Should show your calculator homepage
2. Visit: https://cal.prpl.com.au/backend/test-db-simple.php
   - Should show database connection status (after DB setup)
3. Check all folders exist in File Manager

---

## 📞 Need Help?

- **FileZilla Documentation:** https://wiki.filezilla-project.org/
- **cPanel Documentation:** Contact your hosting provider
- **FTP Connection Issues:** Contact hosting support for correct FTP settings

---

## Next Steps After Upload

1. ✅ Setup database (see DEPLOYMENT_GUIDE.md Step 2)
2. ✅ Update `backend/config/database.php` with credentials
3. ✅ Update `backend/config/jwt.php` with secure key
4. ✅ Test your application
5. ✅ Enable HTTPS/SSL
6. ✅ Change default admin password

**Refer to DEPLOYMENT_GUIDE.md for complete instructions!**
