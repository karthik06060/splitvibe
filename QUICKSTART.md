# SplitVibe Quick Start Guide

Get SplitVibe running locally in 5 minutes.

## Prerequisites

- Node.js 18+
- PostgreSQL (local) OR Neon account (cloud)

## Option 1: Local PostgreSQL

### 1. Install PostgreSQL
```bash
# macOS
brew install postgresql

# Windows (via WSL2)
sudo apt install postgresql postgresql-contrib

# Ubuntu
sudo apt install postgresql postgresql-contrib
```

### 2. Start PostgreSQL
```bash
# macOS
brew services start postgresql

# Linux/WSL
sudo service postgresql start
```

### 3. Create Database
```bash
createdb splitvibe
```

## Option 2: Neon (Cloud - Recommended)

1. Go to https://neon.tech
2. Sign up (free tier)
3. Create a project
4. Copy connection string

## Setup Application

### 1. Clone & Install
```bash
git clone https://github.com/YOUR_REPO/splitvibe.git
cd splitvibe
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.local

# Edit .env.local
# If local PostgreSQL:
# DATABASE_URL="postgresql://localhost/splitvibe"

# If Neon:
# DATABASE_URL="postgresql://user:password@host/splitvibe"
```

### 3. Run Migrations
```bash
npm run db:push
```

### 4. Start Development Server
```bash
npm run dev
```

## First Steps

1. **Visit http://localhost:3000**
2. **Register:** Click "Get Started" button
   - Email: test@example.com
   - Pseudonym: TestUser123
   - Password: Password123!
3. **Create a Group:** Dashboard → "New Group"
   - Name: "Test Group"
   - Category: "Friends"
4. **Add an Expense:** Click "+ Add Expense"
   - Description: "Coffee"
   - Amount: 150
   - Category: "Food"
5. **Explore Cyber Arena:** Click "Cyber Arena" in navbar
   - View Challenges
   - Try Challenge #1: Identity Crisis

## Testing Credentials

You can use test account:
```
Email: test@splitvibe.local
Pseudonym: TestUser
Password: TestPassword123!
```

(Create this via registration flow)

## Common Commands

```bash
# Development
npm run dev              # Start dev server on :3000

# Database
npm run db:push         # Apply migrations
npm run db:studio       # Open Drizzle Studio (GUI)

# Testing
npm run test            # Run test suite
npm run test:ui         # Run tests with UI

# Production Build
npm run build           # Build for production
npm start               # Start production server
```

## Project Structure Quick Reference

```
splitvibe/
├── src/app/            # Pages and routes
│   ├── page.tsx        # Landing page
│   ├── login/          # Login page
│   ├── register/       # Registration
│   ├── dashboard/      # User dashboard
│   ├── groups/         # Groups management
│   ├── expenses/       # Expense management
│   ├── arena/          # Cyber Arena
│   ├── api/            # API endpoints
│   └── ...
├── src/components/     # Reusable components
│   ├── ui/             # Basic UI components
│   └── layout/         # Layout components
├── src/db/             # Database
│   ├── schema.ts       # Database schema
│   └── index.ts        # Database connection
├── src/lib/            # Utilities
│   ├── auth.ts         # Authentication
│   ├── utils.ts        # Helper functions
│   └── constants.ts    # App constants
└── README.md           # Full documentation
```

## Features to Explore

### Expense Management
✓ Create groups (Friends, Roommates, Trips)  
✓ Record expenses with categories  
✓ Split methods: Equal, Percentage, Custom  
✓ View group balances  
✓ Track who owes whom  

### Cyber Arena
✓ 12 security challenges  
✓ Interactive learning artifacts  
✓ Hint system  
✓ XP rewards (Research + Defense)  
✓ Achievement badges  
✓ Global leaderboards  

### Account
✓ Secure registration/login  
✓ Profile customization  
✓ Privacy settings  
✓ Account management  

## Troubleshooting

### Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
→ Make sure PostgreSQL is running: `psql --version`

### PORT 3000 Already in Use
```
Error: EADDRINUSE: address already in use :::3000
```
→ Change port: `npm run dev -- -p 3001`

### Schema/Migration Issues
```
ERROR: relation "users" already exists
```
→ Drop and recreate: `dropdb splitvibe && createdb splitvibe && npm run db:push`

## Next Steps

1. **Local Development**
   - Explore the codebase
   - Try modifying the design
   - Add more challenges
   - Write tests

2. **Deploy to Vercel**
   - See [DEPLOYMENT.md](./DEPLOYMENT.md)
   - Takes 10 minutes

3. **Contribute**
   - Report issues
   - Submit pull requests
   - Suggest new challenges

## Resources

- [Full Documentation](./README.md)
- [Architecture Details](./ARCHITECTURE.md)
- [Security Documentation](./SECURITY.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [API Reference](./API_DOCUMENTATION.md)

## Support

Questions or issues?
- Check [GitHub Issues](https://github.com/YOUR_REPO/splitvibe/issues)
- Review [FAQ](#faq) below

## FAQ

**Q: Can I use this for real payments?**  
A: No, settlements are simulated only. No real money is transferred.

**Q: Are the challenges safe?**  
A: Yes! Challenges use isolated, synthetic data. No production systems are affected.

**Q: Can I modify the challenges?**  
A: Absolutely! Check `src/app/api/challenges/data.ts` to customize.

**Q: How do I add a new expense category?**  
A: Edit `src/lib/constants.ts` and add to `EXPENSE_CATEGORIES` array.

**Q: Is this production-ready?**  
A: Yes! It's a complete, secure, full-stack application ready for deployment.

---

**Happy coding!** 🚀

For more details, see the full [README.md](./README.md)
