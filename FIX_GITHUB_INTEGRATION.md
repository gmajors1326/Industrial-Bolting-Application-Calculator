# Fix GitHub Integration with Vercel

## Step-by-Step Guide

### Step 1: Check Current GitHub Connection

**Option A: Via Profile Settings**
1. Go to [vercel.com](https://vercel.com)
2. Click your **Profile Icon** (top right) → **Settings**
3. Look for **Git** or **Git Integrations** in the left sidebar
   - If you don't see it, try **"Integrations"** or **"Connected Accounts"**

**Option B: Via Team Settings (if in a team)**
1. Go to [vercel.com](https://vercel.com)
2. Click your **Team Name** (top left) → **Settings**
3. Look for **Git** or **Git Integrations**

**Option C: Direct URL**
1. Go directly to: [vercel.com/account/integrations](https://vercel.com/account/integrations)
2. Or: [vercel.com/account/git](https://vercel.com/account/git)

**Option D: When Importing Project**
1. Go to Dashboard
2. Click **"Add New..."** → **"Project"**
3. If GitHub isn't connected, you'll see **"Connect GitHub"** button
4. Click it to set up the integration

### Step 2: Disconnect GitHub (if already connected but not working)

**If you found Git settings:**
1. Find **GitHub** in the Git integrations list
2. Click **"..."** (three dots) → **"Disconnect"**
3. Confirm disconnection

**If you can't find Git settings:**
- Skip this step and go directly to Step 3
- The connection will be set up when you import the project

### Step 3: Connect GitHub

**Method 1: When Importing Project (Easiest)**
1. Go to Vercel Dashboard
2. Click **"Add New..."** → **"Project"**
3. You'll see a list of Git providers
4. Click **"Connect GitHub"** or **"Continue with GitHub"**
5. You'll be redirected to GitHub to authorize
6. **Important**: Select the correct GitHub account (gmajors1326)
7. Review permissions and click **"Authorize"**

**Method 2: Via Settings (if you found it)**
1. In Settings → Git (or Integrations)
2. Click **"Connect"** or **"Add Git Provider"** → **"GitHub"**
3. Follow the authorization flow

**Permissions to Grant:**
- ✅ **Read access to repositories**
- ✅ **Access to repository metadata**
- ✅ **Write access** (optional, for automatic deployments)

### Step 4: Grant Repository Access

After authorizing, you'll see **"Configure GitHub App"**:

1. Under **"Repository Access"**, choose one:
   
   **Option A: All Repositories** (Easiest)
   - Select **"All repositories"**
   - Click **"Save"** or **"Install"**
   
   **Option B: Specific Repository** (More Secure)
   - Select **"Only select repositories"**
   - Click **"Select repositories"**
   - Search for: `Industrial-Bolting-Application-Calculator`
   - Select it
   - Click **"Save"** or **"Install"**

### Step 5: Verify Connection

1. Go back to Vercel Dashboard
2. Settings → **Git** → **GitHub**
3. You should see:
   - ✅ Connected
   - ✅ Repository access granted
   - Your GitHub username: `gmajors1326`

### Step 6: Import Project

1. Go to Vercel **Dashboard**
2. Click **"Add New..."** → **"Project"**
3. You should now see your repositories:
   - Look for: `gmajors1326/Industrial-Bolting-Application-Calculator`
   - OR search for: `Industrial-Bolting-Application-Calculator`
4. Click **"Import"** next to your repository

### Step 7: Configure Project

Vercel will auto-detect:
- ✅ Framework: Next.js
- ✅ Build Command: `npm run build`
- ✅ Output Directory: `.next`
- ✅ Install Command: `npm install`

**No changes needed** - just click **"Deploy"**

---

## Common Issues & Solutions

### Issue 1: "Could not access the repository"

**Solution**: 
- Make sure you selected the correct repository in Step 4
- Try disconnecting and reconnecting GitHub
- Ensure the repository is not archived or private with restricted access

### Issue 2: Repository doesn't appear in list

**Solution**:
- Check that you granted access to the specific repository (Step 4, Option B)
- Or grant access to all repositories (Step 4, Option A)
- Refresh the Vercel dashboard

### Issue 3: Wrong GitHub account connected

**Solution**:
1. Disconnect GitHub in Vercel Settings
2. Log out of GitHub in your browser
3. Log in with the correct account (gmajors1326)
4. Reconnect GitHub in Vercel

### Issue 4: Permission denied errors

**Solution**:
- Ensure you're the repository owner or have admin access
- Check GitHub repository settings → Collaborators
- Verify your GitHub account has access

---

## Quick Checklist

- [ ] Logged into correct Vercel account
- [ ] Logged into correct GitHub account (gmajors1326)
- [ ] GitHub is connected in Vercel Settings → Git
- [ ] Repository access is granted (all repos OR specific repo)
- [ ] Repository `Industrial-Bolting-Application-Calculator` exists and is accessible
- [ ] Repository is not archived
- [ ] You have admin/owner access to the repository

---

## Alternative: Manual Repository URL

If the repository still doesn't appear:

1. In Vercel, click **"Add New..."** → **"Project"**
2. Look for **"Import Git Repository"** or **"Import from URL"**
3. Enter repository URL:
   ```
   https://github.com/gmajors1326/Industrial-Bolting-Application-Calculator
   ```
4. Click **"Continue"** or **"Import"**

---

## Still Not Working?

1. **Clear browser cache** and try again
2. **Use incognito/private window** to rule out cookie issues
3. **Check Vercel Status**: [vercel-status.com](https://vercel-status.com)
4. **Contact Vercel Support**: [vercel.com/support](https://vercel.com/support)

---

## Success Indicators

✅ GitHub shows as "Connected" in Vercel Settings  
✅ Repository appears in Vercel import list  
✅ Deployment starts successfully  
✅ Build completes without errors  
✅ App is live at `https://your-project.vercel.app`
