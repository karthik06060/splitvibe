// Design tokens
export const COLORS = {
  dark: '#101018',
  surface: '#181824',
  elevated: '#202030',
  violet: '#8B5CF6',
  lime: '#C4F82A',
  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
} as const;

// Expense categories
export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Entertainment',
  'Utilities',
  'Shopping',
  'Travel',
  'Events',
  'Other',
] as const;

// Group categories
export const GROUP_CATEGORIES = [
  'Friends',
  'Roommates',
  'Trips',
  'Food',
  'Events',
  'Household',
  'Custom',
] as const;

// Challenge difficulties
export const CHALLENGE_DIFFICULTIES = [
  'Foundation',
  'Beginner',
  'Intermediate',
  'Advanced',
  'Expert',
] as const;

// Challenge rewards
export const CHALLENGE_REWARDS: Record<string, { research: number; defense: number }> = {
  'Foundation': { research: 100, defense: 50 },
  'Beginner': { research: 150, defense: 75 },
  'Intermediate': { research: 250, defense: 125 },
  'Advanced': { research: 350, defense: 175 },
  'Expert': { research: 450, defense: 225 },
};

// Researcher levels
export const RESEARCHER_LEVELS = [
  'Script Rookie',
  'Bug Seeker',
  'Request Whisperer',
  'Logic Breaker',
  'Zero Chill',
  'Arena Legend',
] as const;

// XP thresholds for levels
export const LEVEL_THRESHOLDS = [0, 500, 1500, 3500, 7000, 15000];

// Split methods
export const SPLIT_METHODS = ['equal', 'percentage', 'custom'] as const;

// Achievement definitions
export const ACHIEVEMENTS = [
  {
    slug: 'first-blood',
    title: 'First Blood',
    description: 'Complete your first research scenario',
  },
  {
    slug: 'identity-detective',
    title: 'Identity Detective',
    description: 'Complete all authentication challenges',
  },
  {
    slug: 'api-whisperer',
    title: 'API Whisperer',
    description: 'Complete all API security challenges',
  },
  {
    slug: 'logic-breaker',
    title: 'Logic Breaker',
    description: 'Complete all business logic challenges',
  },
  {
    slug: 'patch-master',
    title: 'Patch Master',
    description: 'Earn 2000 Defense XP',
  },
  {
    slug: 'double-agent',
    title: 'Double Agent',
    description: 'Complete both research and defense for a challenge',
  },
  {
    slug: 'clean-sweep',
    title: 'Clean Sweep',
    description: 'Complete all initial challenges',
  },
  {
    slug: 'arena-legend',
    title: 'Arena Legend',
    description: 'Reach the highest initial progression level',
  },
] as const;

// Challenge categories
export const CHALLENGE_CATEGORY_DATA = [
  { name: 'Authentication', icon: 'Key' },
  { name: 'Broken Access Control', icon: 'LockOpen' },
  { name: 'Session Security', icon: 'Shield' },
  { name: 'API Security', icon: 'Zap' },
  { name: 'Business Logic', icon: 'Activity' },
  { name: 'Sensitive Data Exposure', icon: 'Eye' },
  { name: 'Injection Security', icon: 'AlertTriangle' },
  { name: 'Cross-Site Scripting', icon: 'AlertCircle' },
  { name: 'CORS', icon: 'Share2' },
  { name: 'Authorization', icon: 'Lock' },
  { name: 'Security Misconfiguration', icon: 'Settings' },
  { name: 'Remediation', icon: 'Wrench' },
] as const;
