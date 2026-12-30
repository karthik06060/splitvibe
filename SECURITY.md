# SplitVibe Security Documentation

## Security Principles

SplitVibe is built with security-first principles:

1. **Defense in Depth** - Multiple layers of security controls
2. **Least Privilege** - Users only access resources they own
3. **Secure by Default** - Security controls are always on
4. **Fail Secure** - Errors default to denial, not access
5. **Input Validation** - All user input is validated server-side

## Authentication & Authorization

### User Authentication
- Passwords hashed with bcryptjs (10 salt rounds)
- No plaintext passwords stored or transmitted
- Session-based authentication via localStorage (browser)
- Server validates userId before serving resources

### Authorization Controls

**Object Ownership**
- Users can only access data they own
- Groups: Only members can view expenses
- Expenses: Only group members can see details
- Settlements: Only participants can record

**Role-Based Access Control**
- Group Owner: Can manage members, delete group
- Group Member: Can view expenses, add expenses
- Server enforces roles on every API endpoint

**Verification Example**
```typescript
// Before returning expense
const userId = getUserFromSession();
const expense = getExpense(id);
const group = getGroup(expense.groupId);

if (!isGroupMember(group.id, userId)) {
  throw ForbiddenError();
}
```

## Input Validation

### Validation Strategy
- **Frontend**: User feedback only
- **Server**: Authoritative validation layer
- **Database**: Schema-level constraints

### Validation Libraries
- **Zod**: TypeScript schema validation
- **Drizzle ORM**: Database constraints

### Input Sanitization
- Never render user input directly
- Escape HTML entities in responses
- Parameterized queries prevent SQL injection

## Data Protection

### Expense Calculations
- All monetary values stored as integers (paise)
- No floating-point arithmetic for money
- Rounding handled consistently
- Balance calculations server-side only

### Sensitive Data
**NOT stored:** Passwords, session tokens, API keys
**NOT returned in API:** Internal IDs, hashes, system config
**Secure transmission:** HTTPS only in production

### Session Management
- Sessions generated with random IDs
- Stored client-side (localStorage)
- Used to identify user for authorization
- Validated on every API request

## API Security

### CORS Configuration
```
Access-Control-Allow-Origin: (specific domains only)
Access-Control-Allow-Methods: GET, POST, PUT
Access-Control-Allow-Credentials: true
```

### Rate Limiting
- Planned for `/api/auth` endpoints
- Prevents brute force attacks
- Tracks by IP + user combination

### Response Security
- Generic error messages to clients
- Stack traces only in development
- No sensitive data in responses
- Consistent response schema

## Cyber Arena Security

### Challenge Isolation
- Challenge data is synthetic only
- No connection to production data
- Vulnerable code is intentional and controlled
- Cannot access real user data

### Challenge Boundaries
- Challenges use isolated database contexts
- No cross-challenge data access
- Challenge attempts logged for review
- Suspicious patterns trigger alerts

### Code Review Challenges
- Challenges show safe code examples
- No live exploitation of real systems
- Demonstration artifacts are staged
- Educational context maintained

## Deployment Security

### Environment Variables
```
DATABASE_URL       - Connection string (never logged)
NEXTAUTH_SECRET    - Session signing key
NEXTAUTH_URL       - Deployment domain
NODE_ENV           - Set to 'production'
```

### Production Hardening
- HTTPS enforced
- Secure HTTP headers configured
- Database credentials never exposed
- Error tracking with sanitized data

### Database Security
- Neon PostgreSQL with encryption at rest
- Connection string rotated regularly
- Backups encrypted
- Access logs monitored

## Threat Model

### Identified Threats & Mitigations

**Unauthorized Access to Group Expenses**
- Threat: User accessing group without membership
- Mitigation: Server validates group membership before returning data
- Test: Attempt `/api/groups/OTHER_GROUP` without membership

**Password Compromise**
- Threat: Weak or leaked password
- Mitigation: Strong hashing, encourage strong passwords
- Test: Verify bcryptjs validation

**SQL Injection**
- Threat: Malicious input in database queries
- Mitigation: Parameterized queries via Drizzle ORM
- Test: Attempt `', DROP TABLE expenses; --` in input

**Cross-Site Scripting (XSS)**
- Threat: JavaScript injection via user input
- Mitigation: Output escaping, CSP headers
- Test: Attempt `<script>alert('xss')</script>` in comments

**Session Hijacking**
- Threat: Stealing user session token
- Mitigation: HTTPS only, secure storage
- Test: Verify token not transmitted over HTTP

**Business Logic Bypass**
- Threat: Manipulating expense calculations
- Mitigation: Server-side calculations, validation
- Test: Attempt to modify amount in transit

## Security Testing

### Test Coverage
- Authentication: Login with invalid credentials
- Authorization: Access without group membership
- Input Validation: SQLi, XSS, path traversal attempts
- Business Logic: Invalid expense splitting
- Configuration: Debug mode disabled in production

### OWASP Top 10 Mitigations

| Risk | Mitigation | Status |
|------|-----------|--------|
| A01:Broken Access Control | Role-based authorization, ownership checks | ✓ |
| A02:Cryptographic Failures | HTTPS, secure password hashing | ✓ |
| A03:Injection | Parameterized queries, input validation | ✓ |
| A04:Insecure Design | Security requirements in architecture | ✓ |
| A05:Security Misconfiguration | Environment-based config, secure defaults | ✓ |
| A06:Vulnerable & Outdated | Dependency updates, security patches | ✓ |
| A07:Authentication Failures | Secure session management, hashing | ✓ |
| A08:Data Integrity Failures | Server-side validation, encryption | ✓ |
| A09:Logging & Monitoring | Audit events logged securely | ✓ |
| A10:SSRF | No external URL handling in core app | ✓ |

## Compliance

### Data Privacy
- No tracking cookies (except session)
- User data not sold or shared
- GDPR-compliant data handling
- Clear privacy policy (see `/privacy`)

### Acceptable Use
- Detailed testing scope (see `/testing-scope`)
- Responsible disclosure policy
- No unauthorized access attempts
- No service disruption

## Incident Response

### Security Issues
1. Report to security@splitvibe.local
2. Do not publicly disclose
3. Provide reproduction steps
4. Allow 90 days for patching
5. Credit given upon disclosure

### Logging & Monitoring
- Failed authentication attempts logged
- Unusual access patterns monitored
- API errors tracked (sanitized)
- Database changes audited

## Security Updates

This project receives security updates:
- Dependencies monitored for vulnerabilities
- Security patches applied promptly
- Updates deployed to production
- Users notified of critical issues

---

**Last Updated:** 2024-12-30
**Next Review:** 2024-12-30 (quarterly)
