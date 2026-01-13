

# Deploying The Torq King to Vercel

## Prerequisites
- GitHub, GitLab, or Bitbucket account
- Vercel account (free at [vercel.com](https://vercel.com))

## Method 1: GitHub/GitLab Integration (Recommended)

### Step 1: Push Code to Git Repository

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - The Torq King"

# Create a new repository on GitHub/GitLab, then:
git remote add origin https://github.com/YOUR_USERNAME/the-torq-king.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New..."** → **"Project"**
3. Import your Git repository:
   - Select your GitHub/GitLab account
   - Find and select `the-torq-king` repository
   - Click **"Import"**

### Step 3: Configure Project (Auto-detected)

Vercel will auto-detect Next.js settings:
- **Framework Preset**: Next.js ✅
- **Build Command**: `npm run build` ✅
- **Output Directory**: `.next` ✅
- **Install Command**: `npm install` ✅

**No changes needed** - just click **"Deploy"**

### Step 4: Wait for Deployment

Vercel will:
1. Install dependencies
2. Build your app
3. Deploy to production
4. Provide you with a URL like: `https://the-torq-king.vercel.app`

### Step 5: Automatic Updates

Every time you push to your `main` branch, Vercel will automatically:
- Detect the changes
- Rebuild the app
- Deploy the new version

---

## Method 2: Vercel CLI (Alternative)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy

```bash
# From your project directory
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name? the-torq-king (or press Enter for default)
# - Directory? ./ (press Enter)
# - Override settings? No
```

### Step 4: Production Deployment

```bash
# Deploy to production
vercel --prod
```

---

## Configuration

### Build Settings (Auto-detected)

Vercel automatically detects:
- **Node.js Version**: 20.x (from your package.json)
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### Environment Variables

Currently, this app doesn't require any environment variables. If you add them later:

1. Go to your project on Vercel
2. **Settings** → **Environment Variables**
3. Add your variables
4. Redeploy

### Custom Domain (Optional)

1. Go to your project on Vercel
2. **Settings** → **Domains**
3. Add your custom domain
4. Follow DNS configuration instructions

---

## Troubleshooting

### Repository Access Error

If you see **"Could not access the repository"**:

1. **Check GitHub Integration**:
   - Vercel Dashboard → Settings → Git
   - Ensure GitHub is connected
   - Grant access to your repository (or all repositories)

2. **Use Vercel CLI Instead** (No Git required):
   ```bash
   npm install -g vercel
   vercel login
   vercel --prod
   ```

3. **Reconnect GitHub**:
   - Disconnect GitHub in Vercel Settings
   - Reconnect and re-authorize with proper permissions

See [VERCEL_TROUBLESHOOTING.md](./VERCEL_TROUBLESHOOTING.md) for detailed solutions.

### Build Fails

1. Check build logs in Vercel dashboard
2. Ensure all dependencies are in `package.json`
3. Verify TypeScript compilation passes locally:
   ```bash
   npm run build
   ```

### Data Files Not Found

- JSON data files in `/data` are included in the build
- They're imported statically, so they'll be bundled
- No special configuration needed

### TypeScript Errors

- Vercel will show TypeScript errors in build logs
- Fix locally first: `npm run build`
- Ensure `tsconfig.json` is properly configured

---

## Post-Deployment Checklist

- ✅ App loads at provided Vercel URL
- ✅ Navigation works (`/calculator`, `/tt-card`)
- ✅ All calculations work correctly
- ✅ Print view works
- ✅ Mobile responsive design works

---

## Continuous Deployment

Once connected to Git:
- **Every push to `main`** = Automatic production deployment
- **Pull requests** = Preview deployments (optional)
- **Branch deployments** = Automatic for other branches (optional)

---

## Performance

Vercel automatically provides:
- Global CDN
- Edge caching
- Automatic HTTPS
- Serverless functions (if needed)
- Analytics (optional)

---

## Support

- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Next.js on Vercel: [vercel.com/docs/frameworks/nextjs](https://vercel.com/docs/frameworks/nextjs)
