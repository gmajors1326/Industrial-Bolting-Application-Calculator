# Vercel Repository Access Troubleshooting

## Error: "Could not access the repository. Please ensure you have access to it."

This error occurs when Vercel cannot access your GitHub repository. Here are the solutions:

> **📖 For detailed step-by-step instructions, see [FIX_GITHUB_INTEGRATION.md](./FIX_GITHUB_INTEGRATION.md)**

---

## Solution 1: Grant Vercel Access to Your Repository

### Step 1: Check GitHub Integration
1. Go to [vercel.com](https://vercel.com)
2. Click your **Profile** → **Settings**
3. Go to **Git** section
4. Check if GitHub is connected:
   - If not connected, click **"Connect GitHub"**
   - Authorize Vercel to access your repositories

### Step 2: Grant Repository Access
1. In Vercel Settings → **Git** → **GitHub**
2. Click **"Configure"** or **"Edit"**
3. Under **Repository Access**, choose:
   - **All repositories** (easiest)
   - OR **Only select repositories** → Add `Industrial-Bolting-Application-Calculator`

### Step 3: Try Importing Again
1. Go back to **Dashboard**
2. Click **"Add New..."** → **"Project"**
3. Your repository should now appear

---

## Solution 2: Use Vercel CLI (No Git Required)

If you can't fix the GitHub integration, deploy directly:

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login
```bash
vercel login
```
This will open your browser to authenticate.

### Step 3: Deploy
```bash
# From your project directory
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name? the-torq-king (or press Enter)
# - Directory? ./ (press Enter)
# - Override settings? No
```

### Step 4: Production Deploy
```bash
vercel --prod
```

This will give you a production URL without needing Git integration.

---

## Solution 3: Fix GitHub Repository Permissions

### If Repository is Private:
1. Go to your GitHub repository: `https://github.com/gmajors1326/Industrial-Bolting-Application-Calculator`
2. Click **Settings** → **Collaborators**
3. Ensure your GitHub account has access
4. Go to **Settings** → **Integrations** → **Third-party access**
5. Check if Vercel has access

### If Repository is Public:
1. The issue is likely with Vercel's GitHub integration
2. Try **Solution 1** to reconnect GitHub
3. Or use **Solution 2** (CLI) to bypass the issue

---

## Solution 4: Reconnect GitHub Integration

### Step 1: Disconnect and Reconnect
1. Vercel Dashboard → **Settings** → **Git**
2. Click **"Disconnect"** next to GitHub
3. Click **"Connect GitHub"** again
4. Re-authorize with the correct permissions

### Step 2: Check OAuth Permissions
When authorizing, ensure you grant:
- ✅ Read access to repositories
- ✅ Access to repository metadata
- ✅ (Optional) Write access if you want Vercel to create commits

---

## Solution 5: Manual Repository Import

If automatic import fails:

1. In Vercel, click **"Add New..."** → **"Project"**
2. Instead of selecting from list, use **"Import Git Repository"**
3. Enter repository URL manually:
   ```
   https://github.com/gmajors1326/Industrial-Bolting-Application-Calculator
   ```
4. Click **"Continue"**

---

## Quick Fix Checklist

- [ ] GitHub is connected in Vercel Settings → Git
- [ ] Repository access is granted (all repos or specific repo)
- [ ] Repository exists and is accessible on GitHub
- [ ] You're logged into the correct GitHub account
- [ ] Repository is not archived or restricted
- [ ] Try disconnecting and reconnecting GitHub integration

---

## Alternative: Deploy Without Git Integration

If all else fails, use Vercel CLI (Solution 2) - it doesn't require Git integration and works immediately.

---

## Still Having Issues?

1. **Check Vercel Status**: [vercel-status.com](https://vercel-status.com)
2. **Vercel Support**: [vercel.com/support](https://vercel.com/support)
3. **GitHub Integration Docs**: [vercel.com/docs/concepts/git](https://vercel.com/docs/concepts/git)
