# Quick Fix: Connect GitHub to Vercel

## Can't Find "Git" in Settings? Use This Method:

### The Easiest Way (Recommended)

1. **Go to Vercel Dashboard**
   - Visit [vercel.com](https://vercel.com)
   - Make sure you're logged in

2. **Start Importing a Project**
   - Click **"Add New..."** button (top right)
   - Click **"Project"**

3. **Connect GitHub**
   - You'll see a screen asking to connect a Git provider
   - Click **"Connect GitHub"** or **"Continue with GitHub"**
   - This will set up the integration automatically

4. **Authorize on GitHub**
   - You'll be redirected to GitHub
   - Make sure you're logged into the correct account: `gmajors1326`
   - Click **"Authorize Vercel"** or **"Install"**

5. **Grant Repository Access**
   - Choose **"All repositories"** (easiest)
   - OR **"Only select repositories"** → Add `Industrial-Bolting-Application-Calculator`
   - Click **"Install"** or **"Save"**

6. **Return to Vercel**
   - You'll be redirected back to Vercel
   - Your repositories should now appear
   - Find: `gmajors1326/Industrial-Bolting-Application-Calculator`
   - Click **"Import"**

7. **Deploy**
   - Vercel will auto-detect Next.js settings
   - Click **"Deploy"**
   - Wait for build to complete

---

## Alternative: Direct Integration URL

If the above doesn't work, try going directly to:

**https://vercel.com/account/integrations**

This should show all your connected Git providers.

---

## Still Can't Find It?

### Check These Locations:

1. **Profile Menu** (top right) → **Settings** → Look for:
   - "Git"
   - "Integrations" 
   - "Connected Accounts"
   - "Git Providers"

2. **Team Settings** (if you're in a team):
   - Click team name (top left) → **Settings** → **Git**

3. **Direct URLs to Try:**
   - https://vercel.com/account/integrations
   - https://vercel.com/account/git
   - https://vercel.com/settings/integrations

---

## What You Should See

After connecting GitHub, when you go to **"Add New Project"**, you should see:
- ✅ List of your GitHub repositories
- ✅ Search box to find repositories
- ✅ `Industrial-Bolting-Application-Calculator` in the list

---

## If Nothing Works

Use **Vercel CLI** instead (no Git integration needed):

```bash
vercel login
vercel --prod
```

This deploys directly without needing to fix the GitHub integration.
