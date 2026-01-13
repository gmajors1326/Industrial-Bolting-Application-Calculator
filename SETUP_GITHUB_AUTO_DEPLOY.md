# Set Up GitHub Integration for Automatic Deployments

Your app is already deployed! Now let's connect it to GitHub so every push automatically deploys.

## Current Status
- ✅ App deployed: https://bolting-torque-calculator-app.vercel.app
- ✅ Vercel project created: `bolting-torque-calculator-app`
- ⏳ GitHub integration: Not connected yet

---

## Method 1: Via Vercel Dashboard (Recommended)

### Step 1: Go to Your Project
1. Visit [vercel.com](https://vercel.com)
2. Go to your **Dashboard**
3. Click on **`bolting-torque-calculator-app`** project

### Step 2: Connect GitHub Repository
1. In your project, go to **Settings** tab
2. Scroll down to **Git** section
3. Under **"Connected Git Repository"**, click **"Connect Git Repository"**
4. Select **GitHub**
5. You'll be redirected to GitHub to authorize

### Step 3: Authorize on GitHub
1. Make sure you're logged into GitHub as `gmajors1326`
2. Click **"Authorize Vercel"** or **"Install"**
3. Grant access to:
   - **All repositories** (easiest), OR
   - **Only select repositories** → Select `Industrial-Bolting-Application-Calculator`

### Step 4: Link Repository
1. You'll return to Vercel
2. Search for: `Industrial-Bolting-Application-Calculator`
3. Select it
4. Click **"Connect"**

### Step 5: Verify Connection
- You should see your repository URL:
  ```
  https://github.com/gmajors1326/Industrial-Bolting-Application-Calculator
  ```
- ✅ Automatic deployments are now enabled!

---

## Method 2: Via Vercel CLI

### Step 1: Link to Git Repository
```bash
vercel link
```

This will:
- Ask which project: Select `bolting-torque-calculator-app`
- Ask for Git provider: Select `GitHub`
- Ask for repository: Select `Industrial-Bolting-Application-Calculator`

### Step 2: Verify
```bash
vercel inspect
```

This shows your project details including Git connection.

---

## Method 3: Manual Connection via Project Settings

### Step 1: Get Repository URL
Your repository is:
```
https://github.com/gmajors1326/Industrial-Bolting-Application-Calculator
```

### Step 2: Connect in Vercel
1. Go to project: **Settings** → **Git**
2. Click **"Connect Git Repository"**
3. Paste the repository URL
4. Follow authorization prompts

---

## After Connecting

### Automatic Deployments Will:
- ✅ Deploy on every push to `main` branch
- ✅ Create preview deployments for pull requests
- ✅ Show deployment status in GitHub

### Test It:
1. Make a small change to your code
2. Commit and push:
   ```bash
   git add .
   git commit -m "Test auto-deploy"
   git push origin main
   ```
3. Go to Vercel Dashboard
4. You should see a new deployment starting automatically!

---

## Troubleshooting

### "Could not access repository"
- Make sure GitHub is authorized in Vercel Settings → Git
- Grant access to the specific repository
- Try disconnecting and reconnecting GitHub

### "Repository not found"
- Verify the repository exists: https://github.com/gmajors1326/Industrial-Bolting-Application-Calculator
- Check you're logged into the correct GitHub account
- Ensure repository is not archived

### "Already linked to different project"
- The repository might be linked to another Vercel project
- Go to that project's Settings → Git → Disconnect
- Then reconnect to this project

---

## Verify It's Working

After connecting, you should see:
- ✅ Repository URL in project Settings → Git
- ✅ "Production Branch" set to `main`
- ✅ "Auto-deploy" enabled
- ✅ Next push to GitHub triggers a deployment

---

## Next Steps

1. **Connect GitHub** (use Method 1 above)
2. **Make a test change** and push to GitHub
3. **Watch it deploy automatically** in Vercel Dashboard

Your app will now update automatically whenever you push to GitHub! 🚀
