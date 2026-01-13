# Mobile Connection Troubleshooting

## Issue: Mobile Can't Connect to Secure Site

If you're getting connection errors on mobile, try these solutions:

---

## Quick Fixes

### 1. Check the URL
Make sure you're using the correct URL:
```
https://bolting-torque-calculator-app.vercel.app
```

**Important**: Must start with `https://` (not `http://`)

### 2. Clear Mobile Browser Cache
- **Chrome/Android**: Settings → Privacy → Clear browsing data
- **Safari/iOS**: Settings → Safari → Clear History and Website Data
- Try accessing the site again

### 3. Try Different Network
- Switch from WiFi to mobile data (or vice versa)
- Some networks block certain domains
- Try a different WiFi network

### 4. Check Date/Time Settings
- Incorrect device date/time can cause SSL certificate errors
- Go to device Settings → Date & Time
- Enable "Set automatically"

---

## SSL Certificate Issues

### Error: "Your connection is not private"
- Vercel provides SSL certificates automatically
- This error usually means:
  - Device date/time is wrong
  - Network is blocking the site
  - Browser cache issue

### Solution:
1. Check device date/time is correct
2. Clear browser cache
3. Try incognito/private mode
4. Try a different browser

---

## Network Issues

### Error: "This site can't be reached"
- Check internet connection
- Try different network (WiFi vs mobile data)
- Check if other sites work
- Restart mobile device

### Firewall/Corporate Network
- Some networks block `.vercel.app` domains
- Try using mobile data instead of WiFi
- Or use a VPN

---

## Browser-Specific Issues

### Chrome/Android
1. Settings → Privacy → Clear browsing data
2. Settings → Site settings → Reset
3. Try incognito mode

### Safari/iOS
1. Settings → Safari → Clear History and Website Data
2. Settings → Safari → Advanced → Website Data → Remove All
3. Try private browsing

---

## Test the Site

### Step 1: Test on Desktop First
Visit: https://bolting-torque-calculator-app.vercel.app
- If it works on desktop but not mobile → Mobile-specific issue
- If it doesn't work on desktop → Site deployment issue

### Step 2: Test Different Mobile Browsers
- Chrome
- Safari
- Firefox
- Edge

### Step 3: Check Error Message
What exact error do you see?
- "Connection not secure"
- "Site can't be reached"
- "SSL certificate error"
- "This site is not available"

---

## Vercel-Specific Issues

### Check Deployment Status
1. Go to [vercel.com](https://vercel.com)
2. Open your project dashboard
3. Check if deployment shows as "Ready" (green)
4. If it shows "Error" → There's a deployment issue

### Domain Issues
- Vercel domains should work immediately
- If `.vercel.app` domain doesn't work, try the direct deployment URL:
  ```
  https://bolting-torque-calculator-dmr7d8r2i-gmajors1326s-projects.vercel.app
  ```

---

## Quick Diagnostic Steps

1. ✅ **Test on desktop browser first**
2. ✅ **Check exact error message**
3. ✅ **Try different mobile network (WiFi vs data)**
4. ✅ **Clear mobile browser cache**
5. ✅ **Check device date/time**
6. ✅ **Try different mobile browser**
7. ✅ **Try incognito/private mode**

---

## Still Not Working?

### Get More Info:
1. What exact error message do you see?
2. Which mobile browser? (Chrome, Safari, etc.)
3. Does it work on desktop?
4. What network are you using? (WiFi, mobile data)

### Check Vercel Status:
- Visit: [vercel-status.com](https://vercel-status.com)
- Check if there are any outages

### Alternative Access:
If the `.vercel.app` domain is blocked, you can:
1. Add a custom domain in Vercel
2. Or use the direct deployment URL

---

## Common Solutions Summary

| Issue | Solution |
|-------|----------|
| SSL Error | Fix device date/time, clear cache |
| Can't Reach Site | Try different network, check internet |
| Connection Not Secure | Clear cache, try incognito mode |
| Site Not Loading | Check Vercel dashboard for deployment status |
| Works on Desktop, Not Mobile | Mobile browser cache issue |

---

## Need More Help?

Share:
- Exact error message
- Mobile browser type
- Whether desktop works
- Network type (WiFi/mobile data)

This will help diagnose the specific issue!
