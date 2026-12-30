# SplitVibe Deployment Guide

## Prerequisites

- GitHub account with repository access
- Vercel account (free tier sufficient)
- Neon PostgreSQL account (free tier sufficient)
- Node.js 18+ installed locally

## Step 1: Set Up PostgreSQL (Neon)

1. Go to [https://neon.tech](https://neon.tech)
2. Create a free Neon account
3. Create a new project
4. Copy the connection string
5. Format: `postgresql://user:password@host/database`

## Step 2: Local Development Setup

```bash
# Clone or create repository
git clone <your-repo> splitvibe
cd splitvibe

# Install dependencies
npm install

# Create .env.local
cp .env.example .env.local

# Add your database URL
echo "DATABASE_URL=postgresql://your:password@host/db" >> .env.local

# Run migrations
npm run db:push

# Start dev server
npm run dev
```

Navigate to `http://localhost:3000`

## Step 3: GitHub Setup

```bash
# Initialize git (if needed)
git init
git add .
git commit -m "Initial commit: SplitVibe full-stack app"

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/splitvibe.git
git branch -M main
git push -u origin main
```

## Step 4: Vercel Deployment

### Option A: Automatic (Recommended)

1. Go to [https://vercel.com/import](https://vercel.com/import)
2. Select "GitHub" and authorize Vercel
3. Find and import your SplitVibe repository
4. Vercel detects Next.js automatically
5. Configure environment variables (see Step 5)
6. Click "Deploy"

### Option B: Manual CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

## Step 5: Environment Variables

In Vercel dashboard, set:

```
DATABASE_URL=postgresql://user:password@host/database
NEXTAUTH_SECRET=generate-random-secret-here
NEXTAUTH_URL=https://your-domain.vercel.app
NODE_ENV=production
```

Generate `NEXTAUTH_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Step 6: Database Migration

After deployment, run migrations in production:

```bash
# Option 1: Via Vercel Postgres Client (if using Vercel Postgres)
vercel env pull
npm run db:push

# Option 2: Manual migration
# Set DATABASE_URL to production
export DATABASE_URL=postgresql://prod:password@host/db
npm run db:push
```

## Step 7: Verification

1. Visit your deployment URL
2. Create a test account
3. Create a test group
4. Add a test expense
5. Try a Cyber Arena challenge
6. Verify leaderboard displays

## Monitoring & Logs

### Vercel Dashboard
- Real-time logs: https://vercel.com/dashboard/[project]
- Error tracking built-in
- Performance metrics available
- Deployment history saved

### Database Monitoring
- Neon Console: https://console.neon.tech
- Query performance insights
- Connection monitoring
- Backup status

## Scaling Considerations

### For Small Scale (< 1,000 users)
- Vercel free tier sufficient
- Neon free tier adequate
- Single region deployment OK

### For Medium Scale (1,000-10,000 users)
- Vercel Pro recommended
- Neon paid tier recommended
- Enable caching for API responses
- Database connection pooling tuned

### For Large Scale (> 10,000 users)
- Multiple Vercel regions
- Database replication
- CDN for static assets
- Dedicated database instance

## Maintenance & Updates

### Regular Tasks
- Weekly: Review error logs
- Monthly: Update dependencies
- Monthly: Review database performance
- Quarterly: Security audit

### Dependency Updates
```bash
# Check for updates
npm outdated

# Update safely
npm update

# Major version updates (test locally first)
npm install next@latest

# Commit and push
git add package.json package-lock.json
git commit -m "chore: update dependencies"
git push
```

### Database Backups
Neon automatically:
- Backs up daily
- Retains 7 days of backups
- Allows point-in-time recovery
- Backups encrypted at rest

## Troubleshooting

### Deployment Fails
1. Check Vercel logs: https://vercel.com/dashboard/[project]
2. Verify environment variables are set
3. Check database connection string format
4. Run locally first to verify

### Database Connection Fails
1. Verify DATABASE_URL environment variable
2. Test connection: `psql [DATABASE_URL]`
3. Check Neon console for connection limits
4. Verify firewall allows Vercel IPs

### Performance Issues
1. Check Vercel Analytics dashboard
2. Review database query performance
3. Enable caching for static routes
4. Consider upgrading database tier

## Security Checklist

- [ ] DATABASE_URL is production database
- [ ] NEXTAUTH_SECRET is long random string
- [ ] NEXTAUTH_URL matches deployment domain
- [ ] NODE_ENV=production
- [ ] HTTPS enforced
- [ ] Debug mode disabled
- [ ] Error messages don't expose internals
- [ ] Sensitive data not in logs

## Rollback Procedure

### Rollback Vercel Deployment
1. Go to Vercel Deployments
2. Find previous working version
3. Click "Redeploy"
4. Confirm rollback

### Rollback Database
1. Identify when issue occurred
2. Contact Neon support for point-in-time recovery
3. Restore from specific backup timestamp
4. Verify data integrity

## Zero-Downtime Deployments

Vercel handles zero-downtime automatically:
- Blue-green deployments
- Smooth traffic migration
- Instant rollback capability
- No manual intervention needed

## Production Hardening

### After Deployment
1. Enable HTTPS (automatic with Vercel)
2. Set security headers
3. Configure CORS properly
4. Enable rate limiting
5. Set up monitoring alerts
6. Configure backup retention

### Monitoring Setup
```
1. Vercel Analytics - Performance monitoring
2. Error tracking - Automatic error collection
3. Database monitoring - Neon console
4. Status page - For users
```

## Support & Additional Resources

- **Vercel Docs**: https://vercel.com/docs
- **Neon Docs**: https://neon.tech/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Drizzle Docs**: https://orm.drizzle.team

---

**Estimated Setup Time:** 15-30 minutes
**Cost:** $0 (all services have free tiers)
