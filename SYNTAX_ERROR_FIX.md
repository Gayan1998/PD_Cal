# 🔥 URGENT FIX: "Uncaught SyntaxError" Error

## The Problem
You deployed the app and got: **"Uncaught SyntaxError: expected expression"**

This means JavaScript files can't be loaded due to **incorrect paths**.

---

## ✅ The Solution (5 Minutes)

### Step 1: Fix the Build Configuration

Open `frontend/package.json` and add this line after `"private": true,`:

```json
{
  "name": "pressure-drop-calculator-frontend",
  "version": "1.0.0",
  "description": "Purple Engineering Pressure Drop Calculator - React Frontend",
  "private": true,
  "homepage": ".",     ← ADD THIS LINE
  "dependencies": {
```

### Step 2: Rebuild

```powershell
cd frontend
npm run build
```

### Step 3: Verify the Fix

Open `frontend/build/index.html` and check the script tag.

**✅ CORRECT (with `./`):**
```html
<script defer="defer" src="./static/js/main.xxx.js"></script>
```

**❌ WRONG (with `/`):**
```html
<script defer="defer" src="/static/js/main.xxx.js"></script>
```

### Step 4: Re-upload

Upload the **NEW** files from `frontend/build/` to your server:
- Upload `index.html` to `public_html/`
- Replace the `static/` folder in `public_html/static/`

### Step 5: Clear Cache & Test

1. Hard refresh your browser: **Ctrl + Shift + R**
2. Or open in private/incognito window
3. Visit: `https://cal.prpl.com.au`

---

## 🎉 Done!

Your app should now load correctly.

---

## Alternative: Use the Automated Script

Instead of manual steps, just run:

```powershell
.\prepare-deployment.ps1
```

This script will:
- Automatically add `"homepage": "."` if missing
- Build with correct paths
- Verify the build is correct
- Create deployment package

Then upload the files from `deployment_package/` folder.

---

## ⚠️ If Still Not Working

1. **Check browser console (F12):**
   - Look for the actual error
   - Check Network tab for failed requests

2. **Verify file structure on server:**
   ```
   public_html/
   ├── index.html
   ├── static/
   │   ├── css/
   │   └── js/
   └── backend/
   ```

3. **Check uploaded files timestamp:**
   - Make sure new files actually uploaded
   - Old files might still be cached

4. **Try different browser or incognito mode**

5. **See COMMON_ERRORS.md for more troubleshooting**

---

## 📞 Need More Help?

Check these files in your project:
- `COMMON_ERRORS.md` - Full troubleshooting guide
- `DEPLOYMENT_GUIDE.md` - Complete deployment instructions
- `QUICK_REFERENCE.md` - Quick configuration reference
