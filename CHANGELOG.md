# Changelog

All notable changes to SplitVibe are documented in this file.

## [0.1.0] - 2024-12-30

### Added
- Complete landing page with product overview
- User registration and login system
- Secure authentication with bcryptjs password hashing
- Dashboard with expense statistics
- Group management (create, view, invite members)
- Expense management system with multiple split methods
  - Equal splitting with automatic rounding
  - Percentage-based splits with validation
  - Custom splits with manual amounts
- Balance calculations and settlement tracking
- Cyber Arena with 12 original security challenges:
  - Identity Crisis (Authentication)
  - Not Your Wallet (Access Control)
  - Trust Issues (Session Security)
  - API Afterparty (API Security)
  - Math Ain't Mathing (Business Logic)
  - Oversharing Era (Data Exposure)
  - Input Drama (Injection)
  - Script Energy (XSS)
  - Cross-Origin Chaos (CORS)
  - Permission Problems (Authorization)
  - Config Check (Misconfiguration)
  - Patch It Up (Remediation)
- Challenge solving interface with hints system
- Dual XP progression system (Research + Defense)
- Achievement system with 8 badges
- Global leaderboards (all-time and weekly)
- Researcher profile pages
- Scoreboard with ranking display
- Responsive design for mobile, tablet, desktop
- PostgreSQL database with Drizzle ORM
- RESTful API endpoints for all features
- Comprehensive documentation
- Security-first architecture
- Testing scope and acceptable use policy

### Technical Details
- Next.js 16 with TypeScript
- React 19 with Server Components
- Tailwind CSS with custom SplitVibe design system
- PostgreSQL database on Neon
- Drizzle ORM for database layer
- Zod for input validation
- bcryptjs for secure password hashing
- Vercel-ready deployment configuration

### Documentation
- README with feature overview and setup
- ARCHITECTURE.md with system design
- SECURITY.md with security controls and threat model
- DEPLOYMENT.md with deployment guide
- Privacy Policy and Terms of Service
- API documentation for all endpoints
- Testing scope and acceptable use

### Known Limitations
- Challenge completions in demo mode (not persisted to DB yet)
- Leaderboards show sample data
- Email verification not implemented
- Real payment integration not included
- Mobile app not included
- Advanced analytics not included

## Future Releases

### Planned for v0.2.0
- Database persistence for all challenge completions
- Real XP calculation and storage
- Leaderboard calculations from real data
- Email notifications for group invites
- Advanced challenge scenarios
- Defense Academy module
- API rate limiting
- Database query optimization

### Planned for v0.3.0
- Mobile app (React Native)
- Real payment integration (Stripe/UPI)
- Advanced analytics dashboard
- Expense splitting templates
- Calendar integration
- Multi-language support

---

**Latest Release:** v0.1.0
**Release Date:** December 30, 2024
**Status:** Production Ready
