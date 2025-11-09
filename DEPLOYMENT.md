# Story Sculptor - Deployment Guide

Complete guide to deploying Story Sculptor to production.

## Quick Deploy Options

### Option 1: Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/prime3679/story-sculptor)

**Steps:**
1. Click the button above or go to [vercel.com/new](https://vercel.com/new)
2. Import your forked repository
3. Configure environment variables (see below)
4. Click "Deploy"
5. Done! Your app will be live in ~2 minutes

### Option 2: Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/prime3679/story-sculptor)

### Option 3: Deploy to Lovable.dev

1. Go to [lovable.dev](https://lovable.dev)
2. Connect your GitHub account
3. Select the `story-sculptor` repository
4. Configure environment variables
5. Deploy!

---

## Prerequisites

Before deploying, you need:

### 1. Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Run the SQL schema:
   - Go to SQL Editor
   - Copy contents from `supabase-schema.sql`
   - Click "Run"
4. Get your credentials:
   - Go to Project Settings > API
   - Copy `Project URL` and `anon public` key

### 2. Anthropic API Key
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create an API key
3. Copy the key (starts with `sk-ant-`)

---

## Environment Variables

Set these in your deployment platform:

```bash
# Required: Anthropic API Key
ANTHROPIC_API_KEY=sk-ant-your-key-here

# Required: Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Important Notes:**
- ✅ Variables prefixed with `NEXT_PUBLIC_` are safe for browser
- ✅ `ANTHROPIC_API_KEY` is server-side only (secure)
- ⚠️ If you don't set these, users will configure via the setup wizard

---

## Deployment Platform Guides

### Vercel (Most Popular)

1. **Push to GitHub:**
   ```bash
   git push origin main
   ```

2. **Import to Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Select your repository
   - Framework Preset: `Next.js` (auto-detected)
   - Root Directory: `./` (default)

3. **Add Environment Variables:**
   - Go to Settings > Environment Variables
   - Add all three variables from above
   - Make sure to select all environments (Production, Preview, Development)

4. **Deploy:**
   - Click "Deploy"
   - Wait ~2 minutes
   - Your site will be live at `https://story-sculptor.vercel.app`

5. **Custom Domain (Optional):**
   - Go to Settings > Domains
   - Add your custom domain
   - Update DNS records as instructed

### Netlify

1. **Connect Repository:**
   ```bash
   # Push to GitHub first
   git push origin main
   ```

2. **Create New Site:**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" > "Import an existing project"
   - Connect to GitHub and select `story-sculptor`

3. **Configure Build:**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Click "Show advanced" > "New variable"

4. **Add Environment Variables:**
   Add all three variables from the section above

5. **Deploy:**
   - Click "Deploy site"
   - Wait ~3 minutes
   - Site live at `https://random-name.netlify.app`

### Lovable.dev

1. **Connect Repository:**
   - Go to [lovable.dev](https://lovable.dev)
   - Sign in with GitHub
   - Click "New Project"
   - Select `story-sculptor` repository

2. **Configure:**
   - Framework: Next.js (auto-detected)
   - Add environment variables in Settings

3. **Deploy:**
   - Click "Deploy"
   - Live in ~2 minutes!

### Railway

1. **New Project:**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli

   # Login
   railway login

   # Initialize
   railway init
   ```

2. **Deploy:**
   ```bash
   railway up
   ```

3. **Add Variables:**
   ```bash
   railway variables set ANTHROPIC_API_KEY=sk-ant-...
   railway variables set NEXT_PUBLIC_SUPABASE_URL=https://...
   railway variables set NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

---

## Post-Deployment Checklist

- [ ] Test the landing page loads
- [ ] Test setup wizard saves configuration
- [ ] Create a test project
- [ ] Write a test scene
- [ ] Get AI feedback (Teaching mode)
- [ ] Test Dreaming mode
- [ ] Verify Story DNA updates
- [ ] Test all keyboard shortcuts
- [ ] Test on mobile (responsive design)

---

## Troubleshooting

### Build Fails

**Error: Missing environment variables**
- Solution: Add all three env vars in deployment settings

**Error: Module not found**
- Solution: Ensure `package.json` dependencies are correct
- Run `npm install` locally to verify

### Runtime Errors

**"Supabase configuration not found"**
- Solution: Add env vars OR users can configure via setup wizard
- Check env vars are prefixed with `NEXT_PUBLIC_` for client-side

**"Anthropic API key not found"**
- Solution: Add `ANTHROPIC_API_KEY` environment variable
- Verify key starts with `sk-ant-`

**Database errors**
- Solution: Verify Supabase schema was run correctly
- Check all 5 tables exist: projects, scenes, scene_branches, editorial_notes, story_dna

### Performance Issues

**Slow page loads**
- Solution: Enable edge functions in Vercel
- Use Vercel Analytics to identify bottlenecks

**AI responses slow**
- Solution: This is expected for complex scenes
- Consider using streaming responses (already implemented)

---

## Monitoring & Analytics

### Vercel Analytics
```bash
npm install @vercel/analytics
```

Add to `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Supabase Logs
- Go to Supabase Dashboard > Logs
- Monitor database queries
- Check for errors

### Sentry (Error Tracking)
```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

---

## Scaling Considerations

### Database
- Supabase free tier: 500MB database, 2GB bandwidth
- Upgrade to Pro ($25/mo) for unlimited API requests

### API Costs
- Anthropic Claude Sonnet: ~$3 per million input tokens
- Estimate: ~$0.01 per AI feedback request
- Budget accordingly based on expected usage

### Caching
Consider adding Redis for:
- Session management
- Story DNA caching
- Rate limiting

---

## Security Best Practices

1. **Never commit `.env.local`** (already in .gitignore)
2. **Use Row Level Security** in Supabase (optional but recommended)
3. **Rate limit API routes** to prevent abuse
4. **Validate all user inputs** server-side
5. **Monitor API usage** to detect anomalies

---

## Continuous Deployment

### Auto-deploy on Push
Both Vercel and Netlify auto-deploy when you push to `main`:

```bash
git add .
git commit -m "Update feature"
git push origin main
# Automatically deploys!
```

### Preview Deployments
- Every PR gets a preview URL
- Test changes before merging
- Perfect for collaboration

---

## Custom Domain Setup

### Vercel
1. Go to Project Settings > Domains
2. Add your domain (e.g., `storysculptor.app`)
3. Add DNS records as shown:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Follow DNS configuration steps

---

## Support & Updates

- 📖 Documentation: [README.md](./README.md)
- 🐛 Issues: [GitHub Issues](https://github.com/prime3679/story-sculptor/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/prime3679/story-sculptor/discussions)

---

## License

MIT License - Free to use and modify!

Built with ❤️ for writers everywhere.
