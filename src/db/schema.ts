import { pgTable, text, timestamp, integer, boolean, uuid, foreignKey, unique, index, decimal } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ============================================================================
// PRODUCT ENTITIES - Expense Management
// ============================================================================

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash'),
  pseudonym: text('pseudonym').notNull().unique(),
  avatar: text('avatar').default('https://api.dicebear.com/7.x/avataaars/svg?seed=SplitVibe'),
  bio: text('bio').default(''),
  githubUrl: text('github_url'),
  linkedinUrl: text('linkedin_url'),
  isPublic: boolean('is_public').default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const profiles = pgTable('profiles', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().unique(),
  researchXp: integer('research_xp').default(0),
  defenseXp: integer('defense_xp').default(0),
  currentLevel: integer('current_level').default(1),
  totalXp: integer('total_xp').default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => ({
  userFk: foreignKey({
    columns: [table.userId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
}));

export const groups = pgTable('groups', {
  id: uuid('id').primaryKey().defaultRandom(),
  ownerId: uuid('owner_id').notNull(),
  name: text('name').notNull(),
  description: text('description').default(''),
  category: text('category').notNull().default('friends'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => ({
  ownerFk: foreignKey({
    columns: [table.ownerId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
}));

export const groupMembers = pgTable('group_members', {
  id: uuid('id').primaryKey().defaultRandom(),
  groupId: uuid('group_id').notNull(),
  userId: uuid('user_id').notNull(),
  role: text('role').notNull().default('member'),
  joinedAt: timestamp('joined_at').notNull().defaultNow(),
}, (table) => ({
  groupFk: foreignKey({
    columns: [table.groupId],
    foreignColumns: [groups.id],
  }).onDelete('cascade'),
  userFk: foreignKey({
    columns: [table.userId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
  uniqueGroupUser: unique('unique_group_user').on(table.groupId, table.userId),
}));

export const expenses = pgTable('expenses', {
  id: uuid('id').primaryKey().defaultRandom(),
  groupId: uuid('group_id').notNull(),
  payerId: uuid('payer_id').notNull(),
  title: text('title').notNull(),
  description: text('description').default(''),
  amountPaise: integer('amount_paise').notNull(),
  currency: text('currency').notNull().default('INR'),
  category: text('category').notNull(),
  splitMethod: text('split_method').notNull().default('equal'),
  date: timestamp('date').notNull().defaultNow(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => ({
  groupFk: foreignKey({
    columns: [table.groupId],
    foreignColumns: [groups.id],
  }).onDelete('cascade'),
  payerFk: foreignKey({
    columns: [table.payerId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
  groupIdx: index('expense_group_idx').on(table.groupId),
}));

export const expenseShares = pgTable('expense_shares', {
  id: uuid('id').primaryKey().defaultRandom(),
  expenseId: uuid('expense_id').notNull(),
  userId: uuid('user_id').notNull(),
  amountPaise: integer('amount_paise').notNull(),
  percentage: decimal('percentage', { precision: 5, scale: 2 }).default('0'),
}, (table) => ({
  expenseFk: foreignKey({
    columns: [table.expenseId],
    foreignColumns: [expenses.id],
  }).onDelete('cascade'),
  userFk: foreignKey({
    columns: [table.userId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
  uniqueExpenseUser: unique('unique_expense_user').on(table.expenseId, table.userId),
}));

export const settlements = pgTable('settlements', {
  id: uuid('id').primaryKey().defaultRandom(),
  groupId: uuid('group_id').notNull(),
  fromUserId: uuid('from_user_id').notNull(),
  toUserId: uuid('to_user_id').notNull(),
  amountPaise: integer('amount_paise').notNull(),
  currency: text('currency').notNull().default('INR'),
  settledAt: timestamp('settled_at').notNull().defaultNow(),
}, (table) => ({
  groupFk: foreignKey({
    columns: [table.groupId],
    foreignColumns: [groups.id],
  }).onDelete('cascade'),
  fromFk: foreignKey({
    columns: [table.fromUserId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
  toFk: foreignKey({
    columns: [table.toUserId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
  groupIdx: index('settlement_group_idx').on(table.groupId),
}));

// ============================================================================
// ARENA ENTITIES - Cybersecurity Learning
// ============================================================================

export const challengeCategories = pgTable('challenge_categories', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull().unique(),
  description: text('description'),
  icon: text('icon'),
});

export const challenges = pgTable('challenges', {
  id: uuid('id').primaryKey().defaultRandom(),
  categoryId: uuid('category_id').notNull(),
  title: text('title').notNull().unique(),
  slug: text('slug').notNull().unique(),
  difficulty: text('difficulty').notNull(),
  scenario: text('scenario').notNull(),
  learningObjective: text('learning_objective').notNull(),
  researchXpReward: integer('research_xp_reward').notNull(),
  defenseXpReward: integer('defense_xp_reward').notNull(),
  remediationExplanation: text('remediation_explanation').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => ({
  categoryFk: foreignKey({
    columns: [table.categoryId],
    foreignColumns: [challengeCategories.id],
  }).onDelete('cascade'),
}));

export const learningArtifacts = pgTable('learning_artifacts', {
  id: uuid('id').primaryKey().defaultRandom(),
  challengeId: uuid('challenge_id').notNull(),
  type: text('type').notNull(),
  content: text('content').notNull(),
  order: integer('order').default(0),
}, (table) => ({
  challengeFk: foreignKey({
    columns: [table.challengeId],
    foreignColumns: [challenges.id],
  }).onDelete('cascade'),
}));

export const hints = pgTable('hints', {
  id: uuid('id').primaryKey().defaultRandom(),
  challengeId: uuid('challenge_id').notNull(),
  content: text('content').notNull(),
  xpPenalty: integer('xp_penalty').default(0),
  order: integer('order').default(0),
}, (table) => ({
  challengeFk: foreignKey({
    columns: [table.challengeId],
    foreignColumns: [challenges.id],
  }).onDelete('cascade'),
}));

export const challengeAttempts = pgTable('challenge_attempts', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull(),
  challengeId: uuid('challenge_id').notNull(),
  startedAt: timestamp('started_at').notNull().defaultNow(),
  submittedAt: timestamp('submitted_at'),
  answer: text('answer'),
  isCorrect: boolean('is_correct').default(false),
}, (table) => ({
  userFk: foreignKey({
    columns: [table.userId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
  challengeFk: foreignKey({
    columns: [table.challengeId],
    foreignColumns: [challenges.id],
  }).onDelete('cascade'),
}));

export const challengeCompletions = pgTable('challenge_completions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull(),
  challengeId: uuid('challenge_id').notNull(),
  completionType: text('completion_type').notNull(),
  earnedResearchXp: integer('earned_research_xp').notNull(),
  earnedDefenseXp: integer('earned_defense_xp').notNull(),
  completedAt: timestamp('completed_at').notNull().defaultNow(),
}, (table) => ({
  userFk: foreignKey({
    columns: [table.userId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
  challengeFk: foreignKey({
    columns: [table.challengeId],
    foreignColumns: [challenges.id],
  }).onDelete('cascade'),
  uniqueCompletion: unique('unique_completion').on(table.userId, table.challengeId, table.completionType),
}));

export const xpEvents = pgTable('xp_events', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull(),
  eventType: text('event_type').notNull(),
  researchXpChange: integer('research_xp_change').default(0),
  defenseXpChange: integer('defense_xp_change').default(0),
  metadata: text('metadata'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => ({
  userFk: foreignKey({
    columns: [table.userId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
  userIdx: index('xp_events_user_idx').on(table.userId),
}));

export const achievements = pgTable('achievements', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  description: text('description'),
  icon: text('icon'),
});

export const userAchievements = pgTable('user_achievements', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull(),
  achievementId: uuid('achievement_id').notNull(),
  unlockedAt: timestamp('unlocked_at').notNull().defaultNow(),
}, (table) => ({
  userFk: foreignKey({
    columns: [table.userId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
  achievementFk: foreignKey({
    columns: [table.achievementId],
    foreignColumns: [achievements.id],
  }).onDelete('cascade'),
  uniqueAchievement: unique('unique_user_achievement').on(table.userId, table.achievementId),
}));

export const leaderboardPreferences = pgTable('leaderboard_preferences', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().unique(),
  isPublic: boolean('is_public').default(true),
}, (table) => ({
  userFk: foreignKey({
    columns: [table.userId],
    foreignColumns: [users.id],
  }).onDelete('cascade'),
}));

export const auditEvents = pgTable('audit_events', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id'),
  eventType: text('event_type').notNull(),
  resourceType: text('resource_type'),
  resourceId: text('resource_id'),
  action: text('action').notNull(),
  details: text('details'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => ({
  userIdx: index('audit_events_user_idx').on(table.userId),
  eventIdx: index('audit_events_type_idx').on(table.eventType),
}));

// ============================================================================
// Relations
// ============================================================================

export const usersRelations = relations(users, ({ one, many }) => ({
  profile: one(profiles, { fields: [users.id], references: [profiles.userId] }),
  ownedGroups: many(groups),
  groupMembers: many(groupMembers),
  paidExpenses: many(expenses),
  expenseShares: many(expenseShares),
  achievements: many(userAchievements),
}));
