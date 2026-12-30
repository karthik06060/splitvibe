# SplitVibe - Split Expenses. Not Friendships.

A production-ready web application combining functional expense management with an interactive cybersecurity learning platform.

## Features

### SplitVibe Expense Manager
- Create and manage expense groups (friends, roommates, trips, events)
- Record shared expenses with equal, percentage, or custom splitting
- Accurate balance calculations (all amounts in paise, no floating-point errors)
- Real-time settlement tracking
- Complete expense and transaction history
- Multi-currency support (INR by default)

### Cyber Arena - Security Learning
- 12 interactive cybersecurity challenges covering:
  - Authentication & Identity
  - Access Control & BOLA
  - Session Security
  - API Security
  - Business Logic Flaws
  - Data Exposure
  - Injection Attacks
  - Cross-Site Scripting (XSS)
  - CORS Misconfiguration
  - Authorization Issues
  - Security Misconfiguration
  - Remediation & Regression Testing

- Dual XP progression system:
  - Research XP for vulnerability identification
  - Defense XP for remediation skills
  - 6 researcher levels (Script Rookie → Arena Legend)

- Gamification features:
  - 8 achievement badges (First Blood, API Whisperer, etc.)
  - Global leaderboards (all-time and weekly)
  - Challenge hints system
  - Progressive difficulty levels

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Secure password hashing with bcryptjs
- **Deployment**: Vercel-ready configuration
- **Testing**: Vitest with comprehensive test suites

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database (local or Neon)

### Installation

```bash
# Clone repository
git clone <repo>
cd splitvibe

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Configure DATABASE_URL in .env.local
# DATABASE_URL="postgresql://user:password@host:5432/splitvibe"

# Run database migrations
npm run db:push

# Start development server
npm run dev
```

Navigate to `http://localhost:3000`

## Project Structure

```
splitvibe/
├── src/
│   ├── app/              # Next.js app router and pages
│   ├── components/       # Reusable UI components
│   ├── db/              # Database schema and migrations
│   ├── lib/             # Utilities and constants
│   └── styles/          # Global styles
├── drizzle.config.ts    # Database configuration
├── tailwind.config.ts   # Tailwind configuration
└── package.json         # Dependencies
```

## Core Functionality

### User Management
- Registration with email and secure password
- Login with session management
- User profiles with pseudonyms for researcher privacy
- Public/private profile visibility controls

### Expense Tracking
- Group creation and member management
- Flexible expense splitting (equal, percentage, custom)
- Automatic balance calculations
- Expense categorization
- Settlement recording

### Challenge System
- 12 carefully designed security challenges
- Interactive learning artifacts
- Hint system with XP penalties
- Server-side answer validation
- Completion tracking and rewards

### Progression
- XP-based leveling system
- Unlockable achievements
- Global leaderboards
- Personal progress dashboards

## Security Features

- Parameterized database queries (Drizzle ORM)
- Secure password hashing (bcryptjs)
- Server-side authorization validation
- Group membership enforcement
- Input validation with Zod
- Safe error handling (no stack traces to clients)
- CSRF protection ready

## Testing Scope

**Authorized Testing:**
- Your own account functionality
- Group and expense management
- Challenge system interactions
- Profile settings

**Not Authorized:**
- Access to other users' private data
- Automated scanning or fuzzing
- Infrastructure exploitation
- Service disruption

See `/testing-scope` for detailed policy.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Sign in

### Groups
- `POST /api/groups` - Create group
- `GET /api/groups` - List user's groups
- `GET /api/groups/[id]` - Get group details

### Expenses
- `POST /api/expenses` - Create expense
- `GET /api/expenses` - List expenses
- `GET /api/expenses/[id]` - Get expense details

### Challenges
- `GET /api/challenges` - List all challenges
- `GET /api/challenges/[id]` - Get challenge details
- `POST /api/challenges/[id]/submit` - Submit challenge answer

## Deployment

### Vercel Deployment

```bash
# Push to GitHub
git push origin main

# Connect repository to Vercel
# https://vercel.com/import

# Set environment variables in Vercel dashboard:
# - DATABASE_URL (Neon PostgreSQL)
# - NEXTAUTH_SECRET
# - NEXTAUTH_URL
```

### Database Setup (Neon)

1. Create Neon project
2. Get connection string
3. Run migrations in Vercel environment:
   ```bash
   DATABASE_URL=<your-connection-string> npm run db:push
   ```

## Development

```bash
# Run development server
npm run dev

# Run tests
npm run test

# Build for production
npm build

# Start production server
npm start
```

## Documentation

- [Architecture](./ARCHITECTURE.md) - System design and components
- [Database](./DATABASE.md) - Schema and relationships
- [API Documentation](./API_DOCUMENTATION.md) - Endpoint reference
- [Security](./SECURITY.md) - Security controls and threat model
- [Testing](./TEST_REPORT.md) - Test coverage and results
- [Deployment](./DEPLOYMENT.md) - Production deployment guide

## Portfolio Use

SplitVibe demonstrates:
- Full-stack Next.js development with TypeScript
- Secure authentication and authorization
- Complex business logic (expense calculations)
- Interactive gamification system
- Database design and optimization
- Security-conscious development practices
- Responsive, accessible UI/UX
- Production deployment readiness

## License

MIT License - See LICENSE file for details

## Support

- Documentation: `https://github.com/splitvibe/docs`
- Issues: GitHub Issues
- Security: See SECURITY.md for responsible disclosure
