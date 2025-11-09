# Deploy Story Sculptor to Lovable.dev

Quick guide to deploy Story Sculptor on Lovable in under 5 minutes.

## What is Lovable?

Lovable.dev is a modern deployment platform optimized for Next.js applications. It offers:
- ⚡ Lightning-fast deployments
- 🔄 Automatic preview deployments for PRs
- 🌍 Global CDN
- 📊 Built-in analytics
- 🔒 Free SSL certificates

## Prerequisites

Before you start, you need:

1. ✅ **GitHub Account** - Where your code lives
2. ✅ **Lovable Account** - Sign up at [lovable.dev](https://lovable.dev)
3. ✅ **Anthropic API Key** - Get from [console.anthropic.com](https://console.anthropic.com)
4. ✅ **Supabase Project** - Create at [supabase.com](https://supabase.com)

## Step 1: Fork or Clone Repository

### Option A: Fork (Recommended)
1. Go to https://github.com/prime3679/story-sculptor
2. Click "Fork" button (top right)
3. This creates a copy in your GitHub account

### Option B: Clone to Your Account
```bash
# Clone locally
git clone https://github.com/prime3679/story-sculptor.git
cd story-sculptor

# Create new repo on GitHub
gh repo create my-story-sculptor --public --source=. --remote=origin --push
```

## Step 2: Set Up Supabase Database

1. **Create Project:**
   - Go to [supabase.com](https://supabase.com)
   - Click "New Project"
   - Choose a name (e.g., "story-sculptor")
   - Set a strong database password
   - Select region closest to you
   - Click "Create new project"

2. **Run Database Schema:**
   - Go to "SQL Editor" in sidebar
   - Click "New query"
   - Copy contents from `supabase-schema.sql` in the repository
   - Click "Run"
   - Wait for "Success" message

3. **Get API Credentials:**
   - Go to "Settings" (gear icon)
   - Click "API" in left sidebar
   - Copy these values:
     - `Project URL` (e.g., https://abc123.supabase.co)
     - `anon public` key (long string starting with eyJ...)

## Step 3: Deploy to Lovable

### Via Lovable Dashboard

1. **Sign In:**
   - Go to [lovable.dev](https://lovable.dev)
   - Click "Sign in with GitHub"
   - Authorize Lovable

2. **Create New Project:**
   - Click "New Project" or "Add Project"
   - Select "Import Git Repository"
   - Find `story-sculptor` (or your fork)
   - Click "Import"

3. **Configure Build:**
   Lovable should auto-detect Next.js settings:
   - Framework: Next.js ✅
   - Build Command: `npm run build` ✅
   - Output Directory: `.next` ✅
   - Install Command: `npm install` ✅

4. **Add Environment Variables:**
   Click "Environment Variables" and add:

   | Name | Value | Notes |
   |------|-------|-------|
   | `ANTHROPIC_API_KEY` | sk-ant-... | From Anthropic Console |
   | `NEXT_PUBLIC_SUPABASE_URL` | https://....supabase.co | From Supabase Settings > API |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | eyJ... | From Supabase Settings > API |

   **Important:**
   - ✅ Make sure names are exact (including `NEXT_PUBLIC_` prefix)
   - ✅ No quotes around values
   - ✅ Apply to all environments (Production, Preview, Development)

5. **Deploy:**
   - Click "Deploy"
   - Watch the build logs (optional)
   - Wait 2-3 minutes ⏱️
   - Get your live URL! 🎉

## Step 4: Test Your Deployment

1. **Visit Your Site:**
   - Click the deployment URL (e.g., https://story-sculptor-abc123.lovable.app)
   - You should see the beautiful landing page

2. **Test Setup Flow:**
   - Click "Start Writing"
   - Setup wizard should appear
   - Either:
     - Configure via wizard (saves to localStorage)
     - Or skip if env vars are set

3. **Create Test Project:**
   - Click "Start Writing" or "New Project"
   - Enter: "Test Novel" / "Fantasy" / "A wizard's journey"
   - Click "Start Writing"

4. **Test Writing Interface:**
   - Write a few sentences
   - Click "Get Feedback" or press ⌘Enter
   - Verify AI responds with feedback
   - Test "I'm Stuck" for Dreaming mode
   - Check Story DNA panel at bottom

5. **Verify Database:**
   - Go to Supabase > Table Editor
   - Check `projects` table - should have 1 row
   - Check `scenes` table - should have 1+ rows
   - Check `story_dna` table - should have 1 row

## Step 5: Custom Domain (Optional)

1. **Add Domain in Lovable:**
   - Go to project settings
   - Click "Domains"
   - Add your domain (e.g., storysculptor.app)

2. **Update DNS:**
   Add these records at your domain registrar:
   ```
   Type: CNAME
   Name: @  (or your subdomain)
   Value: [provided by Lovable]
   ```

3. **Wait for DNS:**
   - Propagation takes 5-60 minutes
   - SSL certificate auto-provisioned

## Automatic Deployments

Once connected, Lovable auto-deploys when you push to GitHub:

```bash
# Make changes locally
git add .
git commit -m "Add new feature"
git push origin main

# Lovable auto-deploys! 🚀
```

**Preview Deployments:**
- Every Pull Request gets a unique preview URL
- Perfect for testing before merging
- Automatic cleanup when PR is closed

## Troubleshooting

### "Build Failed"

**Check build logs for specific error:**

1. **Missing Dependencies:**
   ```
   Error: Cannot find module 'framer-motion'
   ```
   Solution: Ensure `package.json` is committed

2. **TypeScript Errors:**
   ```
   Type error: Property 'x' does not exist
   ```
   Solution: Fix TypeScript errors locally first
   Run: `npm run build` to verify

3. **Environment Variables:**
   ```
   Error: ANTHROPIC_API_KEY is not defined
   ```
   Solution: Add missing env vars in Lovable settings

### "Site Loads But Errors"

**Open browser console (F12) to see errors:**

1. **Supabase Connection Failed:**
   ```
   Error: Invalid Supabase URL
   ```
   Solution:
   - Verify `NEXT_PUBLIC_SUPABASE_URL` is correct
   - Must include `https://`
   - Must end with `.supabase.co`

2. **Database Not Set Up:**
   ```
   Error: relation "projects" does not exist
   ```
   Solution: Run the SQL schema in Supabase

3. **API Key Issues:**
   ```
   Error: Invalid API Key
   ```
   Solution: Verify Anthropic key is correct and active

### "Everything Works Locally But Not on Lovable"

**Common causes:**

1. **Environment Variables Not Set:**
   - Double-check all 3 env vars in Lovable
   - Verify exact spelling
   - Redeploy after adding vars

2. **Database Permissions:**
   - Check Supabase RLS (Row Level Security)
   - Ensure policies allow anonymous access

3. **API Rate Limits:**
   - Anthropic free tier limits apply
   - Check usage at console.anthropic.com

## Cost Estimate

- **Lovable**: Free tier includes unlimited deployments
- **Supabase**: Free tier includes 500MB database, 2GB bandwidth
- **Anthropic**: ~$0.01 per AI feedback request

**Expected monthly cost for hobby project:** $0-$5

## Performance Tips

1. **Enable Edge Functions:**
   - Lovable auto-enables for Next.js
   - Reduces latency globally

2. **Optimize Images:**
   - Use Next.js Image component
   - Automatic optimization enabled

3. **Monitor Performance:**
   - Use Lovable's built-in analytics
   - Check Supabase logs for slow queries

## Support

- 📖 **Full Guide**: See [DEPLOYMENT.md](./DEPLOYMENT.md)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/prime3679/story-sculptor/discussions)
- 🐛 **Issues**: [GitHub Issues](https://github.com/prime3679/story-sculptor/issues)
- 📧 **Lovable Support**: support@lovable.dev

## Next Steps

Once deployed:

1. ✅ Test all features thoroughly
2. ✅ Share with beta users
3. ✅ Monitor Supabase usage
4. ✅ Track Anthropic API costs
5. ✅ Set up monitoring/alerts
6. ✅ Consider backup strategy

## Resources

- [Lovable Documentation](https://docs.lovable.dev)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Anthropic API Docs](https://docs.anthropic.com)

---

**Congratulations!** 🎉 Your Story Sculptor is live and ready to help writers craft amazing stories!

Need help? Open an issue or discussion on GitHub.
