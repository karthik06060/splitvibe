# SplitVibe Architecture

## System Overview

SplitVibe is a full-stack Next.js application with two interconnected experiences: an expense-sharing application and a gamified cybersecurity learning platform.

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Browser / Client                      │
│         (Next.js Frontend + React Components)           │
└──────────────────────┬──────────────────────────────────┘
                       │
                       │ HTTPS
                       │
┌──────────────────────▼──────────────────────────────────┐
│              Next.js App Router                          │
│         (Server Components & API Routes)                │
├──────────────────────────────────────────────────────────┤
│  ┌────────────────────┐  ┌──────────────────────────┐  │
│  │  API Routes        │  │  Auth Routes             │  │
│  │  - /api/groups     │  │  - /api/auth/register   │  │
│  │  - /api/expenses   │  │  - /api/auth/login      │  │
│  │  - /api/challenges │  │                          │  │
│  └────────────────────┘  └──────────────────────────┘  │
└──────────────────────┬──────────────────────────────────┘
                       │
                       │ Database Queries
                       │
┌──────────────────────▼──────────────────────────────────┐
│          Drizzle ORM + PostgreSQL                        │
│                                                          │
│  ┌─────────────────┐  ┌────────────────────────────┐  │
│  │ Product Schema  │  │  Arena Schema              │  │
│  │ - Users         │  │  - Challenges              │  │
│  │ - Groups        │  │  - ChallengeCompletions    │  │
│  │ - Expenses      │  │  - XPEvents                │  │
│  │ - Settlements   │  │  - Achievements            │  │
│  └─────────────────┘  └────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

## Component Architecture

### Frontend Components

**Layout Components**
- `Navbar` - Navigation across app
- `SidebarNav` - Secondary navigation

**UI Components**
- `Button` - CTA and action buttons
- `Card` - Content containers
- `Input` - Form inputs
- `Badge` - Status indicators

**Page Components**
- `/app/page.tsx` - Landing page
- `/app/dashboard/page.tsx` - User dashboard
- `/app/groups/page.tsx` - Groups list
- `/app/arena/page.tsx` - Arena dashboard
- `/app/arena/challenges/[id]/page.tsx` - Challenge detail

### API Routes

**Authentication (`/api/auth`)**
- `POST /auth/register` - Create user account
- `POST /auth/login` - Authenticate user

**Groups (`/api/groups`)**
- `POST /groups` - Create new group
- `GET /groups` - List user's groups
- `GET /groups/[id]` - Get group details

**Expenses (`/api/expenses`)**
- `POST /expenses` - Record expense
- `GET /expenses` - List expenses
- `PUT /expenses/[id]` - Update expense

**Challenges (`/api/challenges`)**
- `GET /challenges` - List all challenges
- `GET /challenges/[id]` - Get challenge
- `POST /challenges/[id]/submit` - Submit answer

## Database Schema

### Product Entities (Expense Management)

**Users**
- `id` (UUID, PK)
- `email` (unique)
- `pseudonym` (unique)
- `passwordHash`
- `avatar`, `bio`, `links`

**Groups**
- `id` (UUID, PK)
- `ownerId` (FK → Users)
- `name`, `category`, `description`
- `createdAt`, `updatedAt`

**Expenses**
- `id` (UUID, PK)
- `groupId` (FK)
- `payerId` (FK)
- `amountPaise` (integer, no floats)
- `category`, `splitMethod`
- `date`

**ExpenseShares**
- `id` (UUID, PK)
- `expenseId` (FK)
- `userId` (FK)
- `amountPaise`
- `percentage`

**Settlements**
- `id` (UUID, PK)
- `groupId` (FK)
- `fromUserId`, `toUserId` (FK)
- `amountPaise`, `currency`
- `settledAt`

### Arena Entities (Learning Platform)

**Challenges**
- `id` (UUID, PK)
- `categoryId` (FK)
- `title`, `slug`, `difficulty`
- `scenario`, `learningObjective`
- `researchXpReward`, `defenseXpReward`

**ChallengeAttempts**
- `id` (UUID, PK)
- `userId` (FK), `challengeId` (FK)
- `answer`, `isCorrect`
- `submittedAt`

**ChallengeCompletions**
- `id` (UUID, PK)
- `userId`, `challengeId` (FK)
- `completionType` (research/defense/full)
- `earnedResearchXp`, `earnedDefenseXp`

**XPEvents**
- `id` (UUID, PK)
- `userId` (FK)
- `eventType`
- `researchXpChange`, `defenseXpChange`

**Achievements**
- `id` (UUID, PK)
- `slug`, `title`, `description`

**UserAchievements**
- `id` (UUID, PK)
- `userId`, `achievementId` (FK)
- `unlockedAt`

## Key Algorithms

### Expense Splitting

**Equal Split**
```
per_person = floor(total_paise / num_people)
remainder = total_paise % num_people
// First person gets remainder
```

**Percentage Split**
```
// Validate: sum(percentages) == 100%
amount = (percentage / 100) * total_paise
```

**Custom Split**
```
// Validate: sum(amounts) == total_paise
// Store exactly as provided
```

### Balance Calculation

```
for each expense in group:
  payer owes -amount
  payer receives +amount from each participant
  
each participant:
  receives -their_share from payer
  
balance = sum of all transactions
```

### Level Calculation

```
XP Thresholds:
Level 1: 0 XP
Level 2: 500 XP
Level 3: 1,500 XP
Level 4: 3,500 XP
Level 5: 7,000 XP
Level 6: 15,000 XP
```

## Security Architecture

### Authentication Flow
1. User registers with email + password
2. Password hashed with bcryptjs (10 salt rounds)
3. Login compares input hash against stored hash
4. Session stored in localStorage (browser)
5. userId used for authorization checks

### Authorization Model
- **Resource Ownership**: Users own their own data
- **Group Membership**: Only members can see group data
- **Role-Based**: Owner vs Member roles in groups
- **Server-Side Validation**: Every API checks authorization

### Data Protection
- Parameterized queries via Drizzle ORM
- Input validation with Zod schemas
- No sensitive data in API responses
- Secure password hashing
- No secrets in client-side code

## Scaling Considerations

### Database
- Indexes on `userId`, `groupId`, `createdAt`
- Partitioning by date for large expense tables
- Connection pooling via Neon

### Application
- API route caching where appropriate
- Asset optimization via Next.js
- Image optimization
- Code splitting by route

### Deployment
- Edge function deployment via Vercel
- CDN for static assets
- Database in same region as compute
- Environment-based configuration

## Development Workflow

1. **Local Development**
   - Next.js dev server on port 3000
   - PostgreSQL running locally or via Neon
   - Browser-based testing

2. **Testing**
   - Unit tests with Vitest
   - Component tests with @testing-library/react
   - API tests with fetch mocks

3. **Staging**
   - Vercel preview deployments
   - Database backup for testing
   - Security header validation

4. **Production**
   - GitHub push triggers Vercel deploy
   - Automatic database migrations
   - Monitoring and error tracking

## Future Enhancements

- Real payment integration (Stripe/UPI)
- Mobile app (React Native)
- Advanced analytics dashboard
- Expense splitting templates
- Integration with calendar events
- AI-powered spending insights
- Multi-language support
- Advanced challenge scenarios
