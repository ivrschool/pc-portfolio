import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb, decimal, index } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Personal Information
export const personalInfo = pgTable("personal_info", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  title: varchar("title").notNull(),
  email: varchar("email").notNull(),
  phone: varchar("phone"),
  linkedin: varchar("linkedin"),
  github: varchar("github"),
  medium: varchar("medium"),
  location: varchar("location"),
  bio: text("bio"),
  profileImage: varchar("profile_image"),
  isActive: boolean("is_active").default(true),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Education
export const education = pgTable("education", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  institution: varchar("institution").notNull(),
  degree: varchar("degree").notNull(),
  fieldOfStudy: varchar("field_of_study"),
  startDate: varchar("start_date"),
  endDate: varchar("end_date"),
  grade: varchar("grade"),
  description: text("description"),
  location: varchar("location"),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Experience/Jobs
export const experience = pgTable("experience", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  company: varchar("company").notNull(),
  position: varchar("position").notNull(),
  employmentType: varchar("employment_type"), // Full Time, Part Time, Freelancer, etc.
  startDate: varchar("start_date").notNull(),
  endDate: varchar("end_date"),
  location: varchar("location"),
  client: varchar("client"), // For contracted work
  description: text("description"),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Experience Responsibilities
export const experienceResponsibilities = pgTable("experience_responsibilities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  experienceId: varchar("experience_id").notNull().references(() => experience.id, { onDelete: "cascade" }),
  responsibility: text("responsibility").notNull(),
  achievement: text("achievement"),
  metric: varchar("metric"), // e.g., "40% to 20%", "100k+", etc.
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
});

// Skills Categories
export const skillCategories = pgTable("skill_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull().unique(),
  description: text("description"),
  color: varchar("color").default("primary"),
  icon: varchar("icon"),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
});

// Skills
export const skills = pgTable("skills", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  categoryId: varchar("category_id").notNull().references(() => skillCategories.id),
  level: varchar("level"), // Beginner, Intermediate, Advanced, Expert
  yearsOfExperience: integer("years_of_experience"),
  description: text("description"),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
});

// Services (I Can Help You With)
export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  slug: varchar("slug").notNull().unique(),
  description: text("description").notNull(),
  icon: varchar("icon"),
  portfolioProject: varchar("portfolio_project"),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Service Details
export const serviceDetails = pgTable("service_details", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  serviceId: varchar("service_id").notNull().references(() => services.id, { onDelete: "cascade" }),
  detail: text("detail").notNull(),
  type: varchar("type").default("achievement"), // achievement, capability, project
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
});

// Projects
export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description").notNull(),
  longDescription: text("long_description"),
  githubUrl: varchar("github_url"),
  liveUrl: varchar("live_url"),
  imageUrl: varchar("image_url"),
  status: varchar("status").default("completed"), // completed, in-progress, planned
  impact: text("impact"),
  isActive: boolean("is_active").default(true),
  isFeatured: boolean("is_featured").default(false),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Project Technologies
export const projectTechnologies = pgTable("project_technologies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  technology: varchar("technology").notNull(),
  category: varchar("category"), // frontend, backend, database, deployment, etc.
});

// Awards
export const awards = pgTable("awards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  organization: varchar("organization").notNull(),
  year: varchar("year").notNull(),
  description: text("description"),
  rank: varchar("rank"), // 1st, 2nd, Finalist, etc.
  category: varchar("category"),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
});

// Beliefs/Philosophy
export const beliefs = pgTable("beliefs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  content: text("content").notNull(),
  icon: varchar("icon"),
  category: varchar("category"),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Non-Technical Capabilities
export const nonTechnicalCapabilities = pgTable("non_technical_capabilities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description"),
  icon: varchar("icon"),
  category: varchar("category"), // management, leadership, communication, etc.
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
});

// Non-Technical Capability Skills
export const nonTechnicalSkills = pgTable("non_technical_skills", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  capabilityId: varchar("capability_id").notNull().references(() => nonTechnicalCapabilities.id, { onDelete: "cascade" }),
  skill: text("skill").notNull(),
  example: text("example"),
  metric: varchar("metric"),
  sortOrder: integer("sort_order").default(0),
});

// About Me Sections
export const aboutMeSections = pgTable("about_me_sections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  slug: varchar("slug").notNull().unique(),
  description: text("description"),
  icon: varchar("icon"),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// About Me Content
export const aboutMeContent = pgTable("about_me_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sectionId: varchar("section_id").notNull().references(() => aboutMeSections.id, { onDelete: "cascade" }),
  title: varchar("title"),
  content: text("content").notNull(),
  imageUrl: varchar("image_url"),
  videoUrl: varchar("video_url"),
  type: varchar("type").default("story"), // story, milestone, reflection, quote, memory
  emotionalTone: varchar("emotional_tone"), // happy, challenging, inspiring, nostalgic, proud
  timeframe: varchar("timeframe"), // childhood, teenage, college, early-career, recent
  tags: jsonb("tags"), // Array of strings for categorization
  isPrivate: boolean("is_private").default(false),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// About Me Images (for photo galleries, childhood photos, etc.)
export const aboutMeImages = pgTable("about_me_images", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  contentId: varchar("content_id").references(() => aboutMeContent.id, { onDelete: "cascade" }),
  sectionId: varchar("section_id").references(() => aboutMeSections.id, { onDelete: "cascade" }),
  title: varchar("title"),
  description: text("description"),
  imageUrl: varchar("image_url").notNull(),
  altText: varchar("alt_text"),
  caption: text("caption"),
  year: varchar("year"),
  location: varchar("location"),
  isProfileImage: boolean("is_profile_image").default(false),
  isPrimary: boolean("is_primary").default(false),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// About Me Quotes/Beliefs (specific to personal philosophy)
export const aboutMeQuotes = pgTable("about_me_quotes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  quote: text("quote").notNull(),
  context: text("context"), // When/why this became important to them
  author: varchar("author"), // If it's from someone else, or "Personal Belief"
  category: varchar("category"), // life, work, relationships, growth, etc.
  significance: text("significance"), // Why this quote/belief is important
  learnedFrom: text("learned_from"), // What experience taught them this
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Existing tables (kept for compatibility)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const chatSessions = pgTable("chat_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").notNull(),
  messages: jsonb("messages").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const githubStats = pgTable("github_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: varchar("username").notNull(),
  totalRepos: integer("total_repos").notNull(),
  totalCommits: integer("total_commits").notNull(),
  contributionStreak: integer("contribution_streak").notNull(),
  repositories: jsonb("repositories").notNull(),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export const knowledgeBase = pgTable("knowledge_base", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  content: text("content").notNull(),
  metadata: jsonb("metadata").notNull(),
  embedding: text("embedding"),
  category: varchar("category").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Session storage table for authentication
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Relations
export const personalInfoRelations = relations(personalInfo, ({ many }) => ({
  education: many(education),
  experience: many(experience),
}));

export const experienceRelations = relations(experience, ({ many }) => ({
  responsibilities: many(experienceResponsibilities),
}));

export const experienceResponsibilitiesRelations = relations(experienceResponsibilities, ({ one }) => ({
  experience: one(experience, {
    fields: [experienceResponsibilities.experienceId],
    references: [experience.id],
  }),
}));

export const skillCategoriesRelations = relations(skillCategories, ({ many }) => ({
  skills: many(skills),
}));

export const skillsRelations = relations(skills, ({ one }) => ({
  category: one(skillCategories, {
    fields: [skills.categoryId],
    references: [skillCategories.id],
  }),
}));

export const servicesRelations = relations(services, ({ many }) => ({
  details: many(serviceDetails),
}));

export const serviceDetailsRelations = relations(serviceDetails, ({ one }) => ({
  service: one(services, {
    fields: [serviceDetails.serviceId],
    references: [services.id],
  }),
}));

export const projectsRelations = relations(projects, ({ many }) => ({
  technologies: many(projectTechnologies),
}));

export const projectTechnologiesRelations = relations(projectTechnologies, ({ one }) => ({
  project: one(projects, {
    fields: [projectTechnologies.projectId],
    references: [projects.id],
  }),
}));

export const nonTechnicalCapabilitiesRelations = relations(nonTechnicalCapabilities, ({ many }) => ({
  skills: many(nonTechnicalSkills),
}));

export const nonTechnicalSkillsRelations = relations(nonTechnicalSkills, ({ one }) => ({
  capability: one(nonTechnicalCapabilities, {
    fields: [nonTechnicalSkills.capabilityId],
    references: [nonTechnicalCapabilities.id],
  }),
}));

export const aboutMeSectionsRelations = relations(aboutMeSections, ({ many }) => ({
  content: many(aboutMeContent),
  images: many(aboutMeImages),
}));

export const aboutMeContentRelations = relations(aboutMeContent, ({ one, many }) => ({
  section: one(aboutMeSections, {
    fields: [aboutMeContent.sectionId],
    references: [aboutMeSections.id],
  }),
  images: many(aboutMeImages),
}));

export const aboutMeImagesRelations = relations(aboutMeImages, ({ one }) => ({
  content: one(aboutMeContent, {
    fields: [aboutMeImages.contentId],
    references: [aboutMeContent.id],
  }),
  section: one(aboutMeSections, {
    fields: [aboutMeImages.sectionId],
    references: [aboutMeSections.id],
  }),
}));

// Insert schemas for new tables
export const insertPersonalInfoSchema = createInsertSchema(personalInfo).omit({
  id: true,
  updatedAt: true,
});

export const insertEducationSchema = createInsertSchema(education).omit({
  id: true,
  createdAt: true,
});

export const insertExperienceSchema = createInsertSchema(experience).omit({
  id: true,
  createdAt: true,
});

export const insertExperienceResponsibilitySchema = createInsertSchema(experienceResponsibilities).omit({
  id: true,
});

export const insertSkillCategorySchema = createInsertSchema(skillCategories).omit({
  id: true,
});

export const insertSkillSchema = createInsertSchema(skills).omit({
  id: true,
});

export const insertServiceSchema = createInsertSchema(services).omit({
  id: true,
  createdAt: true,
});

export const insertServiceDetailSchema = createInsertSchema(serviceDetails).omit({
  id: true,
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
});

export const insertProjectTechnologySchema = createInsertSchema(projectTechnologies).omit({
  id: true,
});

export const insertAwardSchema = createInsertSchema(awards).omit({
  id: true,
});

export const insertBeliefSchema = createInsertSchema(beliefs).omit({
  id: true,
  createdAt: true,
});

export const insertNonTechnicalCapabilitySchema = createInsertSchema(nonTechnicalCapabilities).omit({
  id: true,
});

export const insertNonTechnicalSkillSchema = createInsertSchema(nonTechnicalSkills).omit({
  id: true,
});

// About Me insert schemas
export const insertAboutMeSectionSchema = createInsertSchema(aboutMeSections).omit({
  id: true,
  createdAt: true,
});

export const insertAboutMeContentSchema = createInsertSchema(aboutMeContent).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAboutMeImageSchema = createInsertSchema(aboutMeImages).omit({
  id: true,
  createdAt: true,
});

export const insertAboutMeQuoteSchema = createInsertSchema(aboutMeQuotes).omit({
  id: true,
  createdAt: true,
});

// Existing insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const insertChatSessionSchema = createInsertSchema(chatSessions).omit({
  id: true,
  createdAt: true,
});

export const insertGithubStatsSchema = createInsertSchema(githubStats).omit({
  id: true,
  lastUpdated: true,
});

export const insertKnowledgeBaseSchema = createInsertSchema(knowledgeBase).omit({
  id: true,
  createdAt: true,
});

// New types
export type PersonalInfo = typeof personalInfo.$inferSelect;
export type InsertPersonalInfo = z.infer<typeof insertPersonalInfoSchema>;

export type Education = typeof education.$inferSelect;
export type InsertEducation = z.infer<typeof insertEducationSchema>;

export type Experience = typeof experience.$inferSelect;
export type InsertExperience = z.infer<typeof insertExperienceSchema>;

export type ExperienceResponsibility = typeof experienceResponsibilities.$inferSelect;
export type InsertExperienceResponsibility = z.infer<typeof insertExperienceResponsibilitySchema>;

export type SkillCategory = typeof skillCategories.$inferSelect;
export type InsertSkillCategory = z.infer<typeof insertSkillCategorySchema>;

export type Skill = typeof skills.$inferSelect;
export type InsertSkill = z.infer<typeof insertSkillSchema>;

export type Service = typeof services.$inferSelect;
export type InsertService = z.infer<typeof insertServiceSchema>;

export type ServiceDetail = typeof serviceDetails.$inferSelect;
export type InsertServiceDetail = z.infer<typeof insertServiceDetailSchema>;

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

export type ProjectTechnology = typeof projectTechnologies.$inferSelect;
export type InsertProjectTechnology = z.infer<typeof insertProjectTechnologySchema>;

export type Award = typeof awards.$inferSelect;
export type InsertAward = z.infer<typeof insertAwardSchema>;

export type Belief = typeof beliefs.$inferSelect;
export type InsertBelief = z.infer<typeof insertBeliefSchema>;

export type NonTechnicalCapability = typeof nonTechnicalCapabilities.$inferSelect;
export type InsertNonTechnicalCapability = z.infer<typeof insertNonTechnicalCapabilitySchema>;

export type NonTechnicalSkill = typeof nonTechnicalSkills.$inferSelect;
export type InsertNonTechnicalSkill = z.infer<typeof insertNonTechnicalSkillSchema>;

// Existing types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type ChatSession = typeof chatSessions.$inferSelect;
export type InsertChatSession = z.infer<typeof insertChatSessionSchema>;

export type GitHubStats = typeof githubStats.$inferSelect;
export type InsertGitHubStats = z.infer<typeof insertGithubStatsSchema>;

export type KnowledgeBase = typeof knowledgeBase.$inferSelect;
export type InsertKnowledgeBase = z.infer<typeof insertKnowledgeBaseSchema>;

// Chat message types
export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export interface GitHubRepository {
  id: number;
  name: string;
  description: string;
  language: string;
  stars: number;
  commits: number;
  url: string;
  topics: string[];
}

// Extended types with relations
export interface ExperienceWithResponsibilities extends Experience {
  responsibilities: ExperienceResponsibility[];
}

export interface ServiceWithDetails extends Service {
  details: ServiceDetail[];
}

export interface ProjectWithTechnologies extends Project {
  technologies: ProjectTechnology[];
}

export interface SkillCategoryWithSkills extends SkillCategory {
  skills: Skill[];
}

export interface NonTechnicalCapabilityWithSkills extends NonTechnicalCapability {
  skills: NonTechnicalSkill[];
}

// About Me types
export type AboutMeSection = typeof aboutMeSections.$inferSelect;
export type InsertAboutMeSection = z.infer<typeof insertAboutMeSectionSchema>;

export type AboutMeContent = typeof aboutMeContent.$inferSelect;
export type InsertAboutMeContent = z.infer<typeof insertAboutMeContentSchema>;

export type AboutMeImage = typeof aboutMeImages.$inferSelect;
export type InsertAboutMeImage = z.infer<typeof insertAboutMeImageSchema>;

export type AboutMeQuote = typeof aboutMeQuotes.$inferSelect;
export type InsertAboutMeQuote = z.infer<typeof insertAboutMeQuoteSchema>;

// Extended About Me types with relations
export interface AboutMeSectionWithContent extends AboutMeSection {
  content: AboutMeContent[];
  images: AboutMeImage[];
}

export interface AboutMeContentWithImages extends AboutMeContent {
  images: AboutMeImage[];
  section: AboutMeSection;
}
