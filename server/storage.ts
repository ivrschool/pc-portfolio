import { 
  type User, 
  type InsertUser,
  type ChatSession,
  type InsertChatSession,
  type GitHubStats,
  type InsertGitHubStats,
  type KnowledgeBase,
  type InsertKnowledgeBase,
  type PersonalInfo,
  type InsertPersonalInfo,
  type Education,
  type InsertEducation,
  type Experience,
  type InsertExperience,
  type ExperienceResponsibility,
  type InsertExperienceResponsibility,
  type ExperienceWithResponsibilities,
  type SkillCategory,
  type InsertSkillCategory,
  type Skill,
  type InsertSkill,
  type SkillCategoryWithSkills,
  type Service,
  type InsertService,
  type ServiceDetail,
  type InsertServiceDetail,
  type ServiceWithDetails,
  type Project,
  type InsertProject,
  type ProjectTechnology,
  type InsertProjectTechnology,
  type ProjectWithTechnologies,
  type Award,
  type InsertAward,
  type Belief,
  type InsertBelief,
  type NonTechnicalCapability,
  type InsertNonTechnicalCapability,
  type NonTechnicalSkill,
  type InsertNonTechnicalSkill,
  type NonTechnicalCapabilityWithSkills,
  type AboutMeSection,
  type InsertAboutMeSection,
  type AboutMeContent,
  type InsertAboutMeContent,
  type AboutMeImage,
  type InsertAboutMeImage,
  type AboutMeQuote,
  type InsertAboutMeQuote,
  type AboutMeSectionWithContent,
  type AboutMeContentWithImages,
  users, 
  chatSessions, 
  githubStats, 
  knowledgeBase,
  personalInfo,
  education,
  experience,
  experienceResponsibilities,
  skillCategories,
  skills,
  services,
  serviceDetails,
  projects,
  projectTechnologies,
  awards,
  beliefs,
  nonTechnicalCapabilities,
  nonTechnicalSkills,
  aboutMeSections,
  aboutMeContent,
  aboutMeImages,
  aboutMeQuotes
} from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, asc, desc, and } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Chat operations
  getChatSession(sessionId: string): Promise<ChatSession | undefined>;
  createChatSession(session: InsertChatSession): Promise<ChatSession>;
  
  // GitHub operations
  getGitHubStats(username: string): Promise<GitHubStats | undefined>;
  createGitHubStats(stats: InsertGitHubStats): Promise<GitHubStats>;
  updateGitHubStats(username: string, stats: Partial<GitHubStats>): Promise<GitHubStats | undefined>;
  
  // Knowledge base operations
  getKnowledgeBase(): Promise<KnowledgeBase[]>;
  createKnowledgeBase(knowledge: InsertKnowledgeBase): Promise<KnowledgeBase>;

  // Personal information operations
  getPersonalInfo(): Promise<PersonalInfo | undefined>;
  updatePersonalInfo(info: InsertPersonalInfo): Promise<PersonalInfo>;

  // Education operations
  getEducation(): Promise<Education[]>;
  createEducation(education: InsertEducation): Promise<Education>;
  updateEducation(id: string, education: Partial<InsertEducation>): Promise<Education | undefined>;
  deleteEducation(id: string): Promise<boolean>;

  // Experience operations
  getExperience(): Promise<ExperienceWithResponsibilities[]>;
  createExperience(experience: InsertExperience): Promise<Experience>;
  updateExperience(id: string, experience: Partial<InsertExperience>): Promise<Experience | undefined>;
  deleteExperience(id: string): Promise<boolean>;
  
  // Experience responsibilities operations
  getExperienceResponsibilities(experienceId: string): Promise<ExperienceResponsibility[]>;
  createExperienceResponsibility(responsibility: InsertExperienceResponsibility): Promise<ExperienceResponsibility>;
  updateExperienceResponsibility(id: string, responsibility: Partial<InsertExperienceResponsibility>): Promise<ExperienceResponsibility | undefined>;
  deleteExperienceResponsibility(id: string): Promise<boolean>;

  // Skill operations
  getSkillCategories(): Promise<SkillCategoryWithSkills[]>;
  createSkillCategory(category: InsertSkillCategory): Promise<SkillCategory>;
  updateSkillCategory(id: string, category: Partial<InsertSkillCategory>): Promise<SkillCategory | undefined>;
  deleteSkillCategory(id: string): Promise<boolean>;
  
  getSkills(categoryId?: string): Promise<Skill[]>;
  createSkill(skill: InsertSkill): Promise<Skill>;
  updateSkill(id: string, skill: Partial<InsertSkill>): Promise<Skill | undefined>;
  deleteSkill(id: string): Promise<boolean>;

  // Service operations
  getServices(): Promise<ServiceWithDetails[]>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: string): Promise<boolean>;
  
  getServiceDetails(serviceId: string): Promise<ServiceDetail[]>;
  createServiceDetail(detail: InsertServiceDetail): Promise<ServiceDetail>;
  updateServiceDetail(id: string, detail: Partial<InsertServiceDetail>): Promise<ServiceDetail | undefined>;
  deleteServiceDetail(id: string): Promise<boolean>;

  // Project operations
  getProjects(): Promise<ProjectWithTechnologies[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;
  
  getProjectTechnologies(projectId: string): Promise<ProjectTechnology[]>;
  createProjectTechnology(technology: InsertProjectTechnology): Promise<ProjectTechnology>;
  deleteProjectTechnology(id: string): Promise<boolean>;

  // Award operations
  getAwards(): Promise<Award[]>;
  createAward(award: InsertAward): Promise<Award>;
  updateAward(id: string, award: Partial<InsertAward>): Promise<Award | undefined>;
  deleteAward(id: string): Promise<boolean>;

  // Belief operations
  getBeliefs(): Promise<Belief[]>;
  createBelief(belief: InsertBelief): Promise<Belief>;
  updateBelief(id: string, belief: Partial<InsertBelief>): Promise<Belief | undefined>;
  deleteBelief(id: string): Promise<boolean>;

  // Non-technical capability operations
  getNonTechnicalCapabilities(): Promise<NonTechnicalCapabilityWithSkills[]>;
  createNonTechnicalCapability(capability: InsertNonTechnicalCapability): Promise<NonTechnicalCapability>;
  updateNonTechnicalCapability(id: string, capability: Partial<InsertNonTechnicalCapability>): Promise<NonTechnicalCapability | undefined>;
  deleteNonTechnicalCapability(id: string): Promise<boolean>;
  
  getNonTechnicalSkills(capabilityId: string): Promise<NonTechnicalSkill[]>;
  createNonTechnicalSkill(skill: InsertNonTechnicalSkill): Promise<NonTechnicalSkill>;
  updateNonTechnicalSkill(id: string, skill: Partial<InsertNonTechnicalSkill>): Promise<NonTechnicalSkill | undefined>;
  deleteNonTechnicalSkill(id: string): Promise<boolean>;

  // About Me operations
  getAboutMeSections(): Promise<AboutMeSectionWithContent[]>;
  createAboutMeSection(section: InsertAboutMeSection): Promise<AboutMeSection>;
  updateAboutMeSection(id: string, section: Partial<InsertAboutMeSection>): Promise<AboutMeSection | undefined>;
  deleteAboutMeSection(id: string): Promise<boolean>;

  getAboutMeContent(sectionId?: string): Promise<AboutMeContentWithImages[]>;
  createAboutMeContent(content: InsertAboutMeContent): Promise<AboutMeContent>;
  updateAboutMeContent(id: string, content: Partial<InsertAboutMeContent>): Promise<AboutMeContent | undefined>;
  deleteAboutMeContent(id: string): Promise<boolean>;

  getAboutMeImages(contentId?: string, sectionId?: string): Promise<AboutMeImage[]>;
  createAboutMeImage(image: InsertAboutMeImage): Promise<AboutMeImage>;
  updateAboutMeImage(id: string, image: Partial<InsertAboutMeImage>): Promise<AboutMeImage | undefined>;
  deleteAboutMeImage(id: string): Promise<boolean>;

  getAboutMeQuotes(): Promise<AboutMeQuote[]>;
  createAboutMeQuote(quote: InsertAboutMeQuote): Promise<AboutMeQuote>;
  updateAboutMeQuote(id: string, quote: Partial<InsertAboutMeQuote>): Promise<AboutMeQuote | undefined>;
  deleteAboutMeQuote(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private chatSessions: Map<string, ChatSession>;
  private githubStats: Map<string, GitHubStats>;
  private knowledgeBase: Map<string, KnowledgeBase>;

  constructor() {
    this.users = new Map();
    this.chatSessions = new Map();
    this.githubStats = new Map();
    this.knowledgeBase = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getChatSession(sessionId: string): Promise<ChatSession | undefined> {
    return this.chatSessions.get(sessionId);
  }

  async createChatSession(insertSession: InsertChatSession): Promise<ChatSession> {
    const id = randomUUID();
    const session: ChatSession = { 
      ...insertSession, 
      id,
      createdAt: new Date()
    };
    this.chatSessions.set(insertSession.sessionId, session);
    return session;
  }

  async getGitHubStats(username: string): Promise<GitHubStats | undefined> {
    return this.githubStats.get(username);
  }

  async createGitHubStats(insertStats: InsertGitHubStats): Promise<GitHubStats> {
    const id = randomUUID();
    const stats: GitHubStats = { 
      ...insertStats, 
      id,
      lastUpdated: new Date()
    };
    this.githubStats.set(insertStats.username, stats);
    return stats;
  }

  async updateGitHubStats(username: string, updateData: Partial<GitHubStats>): Promise<GitHubStats | undefined> {
    const existing = this.githubStats.get(username);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updateData, lastUpdated: new Date() };
    this.githubStats.set(username, updated);
    return updated;
  }

  async getKnowledgeBase(): Promise<KnowledgeBase[]> {
    return Array.from(this.knowledgeBase.values());
  }

  async createKnowledgeBase(insertKnowledge: InsertKnowledgeBase): Promise<KnowledgeBase> {
    const id = randomUUID();
    const knowledge: KnowledgeBase = { 
      ...insertKnowledge, 
      id,
      embedding: insertKnowledge.embedding || null,
      createdAt: new Date()
    };
    this.knowledgeBase.set(id, knowledge);
    return knowledge;
  }
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Chat operations
  async getChatSession(sessionId: string): Promise<ChatSession | undefined> {
    const [session] = await db.select().from(chatSessions).where(eq(chatSessions.sessionId, sessionId));
    return session || undefined;
  }

  async createChatSession(insertSession: InsertChatSession): Promise<ChatSession> {
    const [session] = await db.insert(chatSessions).values(insertSession).returning();
    return session;
  }

  // GitHub operations
  async getGitHubStats(username: string): Promise<GitHubStats | undefined> {
    const [stats] = await db.select().from(githubStats).where(eq(githubStats.username, username));
    return stats || undefined;
  }

  async createGitHubStats(insertStats: InsertGitHubStats): Promise<GitHubStats> {
    const [stats] = await db.insert(githubStats).values(insertStats).returning();
    return stats;
  }

  async updateGitHubStats(username: string, updateData: Partial<GitHubStats>): Promise<GitHubStats | undefined> {
    const [updated] = await db
      .update(githubStats)
      .set({ ...updateData, lastUpdated: new Date() })
      .where(eq(githubStats.username, username))
      .returning();
    return updated || undefined;
  }

  // Knowledge base operations
  async getKnowledgeBase(): Promise<KnowledgeBase[]> {
    return await db.select().from(knowledgeBase).orderBy(asc(knowledgeBase.category));
  }

  async createKnowledgeBase(insertKnowledge: InsertKnowledgeBase): Promise<KnowledgeBase> {
    const [knowledge] = await db.insert(knowledgeBase).values(insertKnowledge).returning();
    return knowledge;
  }

  // Personal information operations
  async getPersonalInfo(): Promise<PersonalInfo | undefined> {
    const [info] = await db.select().from(personalInfo).where(eq(personalInfo.isActive, true));
    return info || undefined;
  }

  async updatePersonalInfo(insertInfo: InsertPersonalInfo): Promise<PersonalInfo> {
    // Check if personal info exists
    const existing = await this.getPersonalInfo();
    
    if (existing) {
      const [updated] = await db
        .update(personalInfo)
        .set({ ...insertInfo, updatedAt: new Date() })
        .where(eq(personalInfo.id, existing.id))
        .returning();
      return updated;
    } else {
      const [created] = await db.insert(personalInfo).values(insertInfo).returning();
      return created;
    }
  }

  // Education operations
  async getEducation(): Promise<Education[]> {
    return await db
      .select()
      .from(education)
      .where(eq(education.isActive, true))
      .orderBy(desc(education.sortOrder), desc(education.endDate));
  }

  async createEducation(insertEducation: InsertEducation): Promise<Education> {
    const [edu] = await db.insert(education).values(insertEducation).returning();
    return edu;
  }

  async updateEducation(id: string, updateData: Partial<InsertEducation>): Promise<Education | undefined> {
    const [updated] = await db
      .update(education)
      .set(updateData)
      .where(eq(education.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteEducation(id: string): Promise<boolean> {
    const [updated] = await db
      .update(education)
      .set({ isActive: false })
      .where(eq(education.id, id))
      .returning();
    return !!updated;
  }

  // Experience operations
  async getExperience(): Promise<ExperienceWithResponsibilities[]> {
    const experienceData = await db
      .select()
      .from(experience)
      .where(eq(experience.isActive, true))
      .orderBy(desc(experience.sortOrder), desc(experience.endDate));

    const experienceWithResponsibilities: ExperienceWithResponsibilities[] = [];
    
    for (const exp of experienceData) {
      const responsibilities = await db
        .select()
        .from(experienceResponsibilities)
        .where(eq(experienceResponsibilities.experienceId, exp.id))
        .where(eq(experienceResponsibilities.isActive, true))
        .orderBy(asc(experienceResponsibilities.sortOrder));
      
      experienceWithResponsibilities.push({
        ...exp,
        responsibilities
      });
    }
    
    return experienceWithResponsibilities;
  }

  async createExperience(insertExperience: InsertExperience): Promise<Experience> {
    const [exp] = await db.insert(experience).values(insertExperience).returning();
    return exp;
  }

  async updateExperience(id: string, updateData: Partial<InsertExperience>): Promise<Experience | undefined> {
    const [updated] = await db
      .update(experience)
      .set(updateData)
      .where(eq(experience.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteExperience(id: string): Promise<boolean> {
    const [updated] = await db
      .update(experience)
      .set({ isActive: false })
      .where(eq(experience.id, id))
      .returning();
    return !!updated;
  }

  // Experience responsibilities operations
  async getExperienceResponsibilities(experienceId: string): Promise<ExperienceResponsibility[]> {
    return await db
      .select()
      .from(experienceResponsibilities)
      .where(eq(experienceResponsibilities.experienceId, experienceId))
      .where(eq(experienceResponsibilities.isActive, true))
      .orderBy(asc(experienceResponsibilities.sortOrder));
  }

  async createExperienceResponsibility(insertResponsibility: InsertExperienceResponsibility): Promise<ExperienceResponsibility> {
    const [responsibility] = await db.insert(experienceResponsibilities).values(insertResponsibility).returning();
    return responsibility;
  }

  async updateExperienceResponsibility(id: string, updateData: Partial<InsertExperienceResponsibility>): Promise<ExperienceResponsibility | undefined> {
    const [updated] = await db
      .update(experienceResponsibilities)
      .set(updateData)
      .where(eq(experienceResponsibilities.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteExperienceResponsibility(id: string): Promise<boolean> {
    const [updated] = await db
      .update(experienceResponsibilities)
      .set({ isActive: false })
      .where(eq(experienceResponsibilities.id, id))
      .returning();
    return !!updated;
  }

  // Skill operations
  async getSkillCategories(): Promise<SkillCategoryWithSkills[]> {
    const categories = await db
      .select()
      .from(skillCategories)
      .where(eq(skillCategories.isActive, true))
      .orderBy(asc(skillCategories.sortOrder));

    const categoriesWithSkills: SkillCategoryWithSkills[] = [];
    
    for (const category of categories) {
      const categorySkills = await db
        .select()
        .from(skills)
        .where(eq(skills.categoryId, category.id))
        .where(eq(skills.isActive, true))
        .orderBy(asc(skills.sortOrder));
      
      categoriesWithSkills.push({
        ...category,
        skills: categorySkills
      });
    }
    
    return categoriesWithSkills;
  }

  async createSkillCategory(insertCategory: InsertSkillCategory): Promise<SkillCategory> {
    const [category] = await db.insert(skillCategories).values(insertCategory).returning();
    return category;
  }

  async updateSkillCategory(id: string, updateData: Partial<InsertSkillCategory>): Promise<SkillCategory | undefined> {
    const [updated] = await db
      .update(skillCategories)
      .set(updateData)
      .where(eq(skillCategories.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteSkillCategory(id: string): Promise<boolean> {
    const [updated] = await db
      .update(skillCategories)
      .set({ isActive: false })
      .where(eq(skillCategories.id, id))
      .returning();
    return !!updated;
  }

  async getSkills(categoryId?: string): Promise<Skill[]> {
    let query = db.select().from(skills).where(eq(skills.isActive, true));
    
    if (categoryId) {
      query = query.where(eq(skills.categoryId, categoryId));
    }
    
    return await query.orderBy(asc(skills.sortOrder));
  }

  async createSkill(insertSkill: InsertSkill): Promise<Skill> {
    const [skill] = await db.insert(skills).values(insertSkill).returning();
    return skill;
  }

  async updateSkill(id: string, updateData: Partial<InsertSkill>): Promise<Skill | undefined> {
    const [updated] = await db
      .update(skills)
      .set(updateData)
      .where(eq(skills.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteSkill(id: string): Promise<boolean> {
    const [updated] = await db
      .update(skills)
      .set({ isActive: false })
      .where(eq(skills.id, id))
      .returning();
    return !!updated;
  }

  // Service operations
  async getServices(): Promise<ServiceWithDetails[]> {
    const servicesData = await db
      .select()
      .from(services)
      .where(eq(services.isActive, true))
      .orderBy(asc(services.sortOrder));

    const servicesWithDetails: ServiceWithDetails[] = [];
    
    for (const service of servicesData) {
      const details = await db
        .select()
        .from(serviceDetails)
        .where(eq(serviceDetails.serviceId, service.id))
        .where(eq(serviceDetails.isActive, true))
        .orderBy(asc(serviceDetails.sortOrder));
      
      servicesWithDetails.push({
        ...service,
        details
      });
    }
    
    return servicesWithDetails;
  }

  async createService(insertService: InsertService): Promise<Service> {
    const [service] = await db.insert(services).values(insertService).returning();
    return service;
  }

  async updateService(id: string, updateData: Partial<InsertService>): Promise<Service | undefined> {
    const [updated] = await db
      .update(services)
      .set(updateData)
      .where(eq(services.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteService(id: string): Promise<boolean> {
    const [updated] = await db
      .update(services)
      .set({ isActive: false })
      .where(eq(services.id, id))
      .returning();
    return !!updated;
  }

  async getServiceDetails(serviceId: string): Promise<ServiceDetail[]> {
    return await db
      .select()
      .from(serviceDetails)
      .where(eq(serviceDetails.serviceId, serviceId))
      .where(eq(serviceDetails.isActive, true))
      .orderBy(asc(serviceDetails.sortOrder));
  }

  async createServiceDetail(insertDetail: InsertServiceDetail): Promise<ServiceDetail> {
    const [detail] = await db.insert(serviceDetails).values(insertDetail).returning();
    return detail;
  }

  async updateServiceDetail(id: string, updateData: Partial<InsertServiceDetail>): Promise<ServiceDetail | undefined> {
    const [updated] = await db
      .update(serviceDetails)
      .set(updateData)
      .where(eq(serviceDetails.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteServiceDetail(id: string): Promise<boolean> {
    const [updated] = await db
      .update(serviceDetails)
      .set({ isActive: false })
      .where(eq(serviceDetails.id, id))
      .returning();
    return !!updated;
  }

  // Project operations
  async getProjects(): Promise<ProjectWithTechnologies[]> {
    const projectsData = await db
      .select()
      .from(projects)
      .where(eq(projects.isActive, true))
      .orderBy(desc(projects.isFeatured), asc(projects.sortOrder));

    const projectsWithTechnologies: ProjectWithTechnologies[] = [];
    
    for (const project of projectsData) {
      const technologies = await db
        .select()
        .from(projectTechnologies)
        .where(eq(projectTechnologies.projectId, project.id));
      
      projectsWithTechnologies.push({
        ...project,
        technologies
      });
    }
    
    return projectsWithTechnologies;
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const [project] = await db.insert(projects).values(insertProject).returning();
    return project;
  }

  async updateProject(id: string, updateData: Partial<InsertProject>): Promise<Project | undefined> {
    const [updated] = await db
      .update(projects)
      .set(updateData)
      .where(eq(projects.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteProject(id: string): Promise<boolean> {
    const [updated] = await db
      .update(projects)
      .set({ isActive: false })
      .where(eq(projects.id, id))
      .returning();
    return !!updated;
  }

  async getProjectTechnologies(projectId: string): Promise<ProjectTechnology[]> {
    return await db
      .select()
      .from(projectTechnologies)
      .where(eq(projectTechnologies.projectId, projectId));
  }

  async createProjectTechnology(insertTechnology: InsertProjectTechnology): Promise<ProjectTechnology> {
    const [technology] = await db.insert(projectTechnologies).values(insertTechnology).returning();
    return technology;
  }

  async deleteProjectTechnology(id: string): Promise<boolean> {
    const result = await db
      .delete(projectTechnologies)
      .where(eq(projectTechnologies.id, id));
    return result.rowCount > 0;
  }

  // Award operations
  async getAwards(): Promise<Award[]> {
    return await db
      .select()
      .from(awards)
      .where(eq(awards.isActive, true))
      .orderBy(desc(awards.year), asc(awards.sortOrder));
  }

  async createAward(insertAward: InsertAward): Promise<Award> {
    const [award] = await db.insert(awards).values(insertAward).returning();
    return award;
  }

  async updateAward(id: string, updateData: Partial<InsertAward>): Promise<Award | undefined> {
    const [updated] = await db
      .update(awards)
      .set(updateData)
      .where(eq(awards.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteAward(id: string): Promise<boolean> {
    const [updated] = await db
      .update(awards)
      .set({ isActive: false })
      .where(eq(awards.id, id))
      .returning();
    return !!updated;
  }

  // Belief operations
  async getBeliefs(): Promise<Belief[]> {
    return await db
      .select()
      .from(beliefs)
      .where(eq(beliefs.isActive, true))
      .orderBy(asc(beliefs.sortOrder));
  }

  async createBelief(insertBelief: InsertBelief): Promise<Belief> {
    const [belief] = await db.insert(beliefs).values(insertBelief).returning();
    return belief;
  }

  async updateBelief(id: string, updateData: Partial<InsertBelief>): Promise<Belief | undefined> {
    const [updated] = await db
      .update(beliefs)
      .set(updateData)
      .where(eq(beliefs.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteBelief(id: string): Promise<boolean> {
    const [updated] = await db
      .update(beliefs)
      .set({ isActive: false })
      .where(eq(beliefs.id, id))
      .returning();
    return !!updated;
  }

  // Non-technical capability operations
  async getNonTechnicalCapabilities(): Promise<NonTechnicalCapabilityWithSkills[]> {
    const capabilities = await db
      .select()
      .from(nonTechnicalCapabilities)
      .where(eq(nonTechnicalCapabilities.isActive, true))
      .orderBy(asc(nonTechnicalCapabilities.sortOrder));

    const capabilitiesWithSkills: NonTechnicalCapabilityWithSkills[] = [];
    
    for (const capability of capabilities) {
      const capabilitySkills = await db
        .select()
        .from(nonTechnicalSkills)
        .where(eq(nonTechnicalSkills.capabilityId, capability.id))
        .orderBy(asc(nonTechnicalSkills.sortOrder));
      
      capabilitiesWithSkills.push({
        ...capability,
        skills: capabilitySkills
      });
    }
    
    return capabilitiesWithSkills;
  }

  async createNonTechnicalCapability(insertCapability: InsertNonTechnicalCapability): Promise<NonTechnicalCapability> {
    const [capability] = await db.insert(nonTechnicalCapabilities).values(insertCapability).returning();
    return capability;
  }

  async updateNonTechnicalCapability(id: string, updateData: Partial<InsertNonTechnicalCapability>): Promise<NonTechnicalCapability | undefined> {
    const [updated] = await db
      .update(nonTechnicalCapabilities)
      .set(updateData)
      .where(eq(nonTechnicalCapabilities.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteNonTechnicalCapability(id: string): Promise<boolean> {
    const [updated] = await db
      .update(nonTechnicalCapabilities)
      .set({ isActive: false })
      .where(eq(nonTechnicalCapabilities.id, id))
      .returning();
    return !!updated;
  }

  async getNonTechnicalSkills(capabilityId: string): Promise<NonTechnicalSkill[]> {
    return await db
      .select()
      .from(nonTechnicalSkills)
      .where(eq(nonTechnicalSkills.capabilityId, capabilityId))
      .orderBy(asc(nonTechnicalSkills.sortOrder));
  }

  async createNonTechnicalSkill(insertSkill: InsertNonTechnicalSkill): Promise<NonTechnicalSkill> {
    const [skill] = await db.insert(nonTechnicalSkills).values(insertSkill).returning();
    return skill;
  }

  async updateNonTechnicalSkill(id: string, updateData: Partial<InsertNonTechnicalSkill>): Promise<NonTechnicalSkill | undefined> {
    const [updated] = await db
      .update(nonTechnicalSkills)
      .set(updateData)
      .where(eq(nonTechnicalSkills.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteNonTechnicalSkill(id: string): Promise<boolean> {
    const result = await db
      .delete(nonTechnicalSkills)
      .where(eq(nonTechnicalSkills.id, id));
    return result.rowCount > 0;
  }

  // About Me operations
  async getAboutMeSections(): Promise<AboutMeSectionWithContent[]> {
    try {
      const sections = await db.query.aboutMeSections.findMany({
        where: eq(aboutMeSections.isActive, true),
        orderBy: [asc(aboutMeSections.sortOrder), asc(aboutMeSections.title)],
        with: {
          content: {
            where: eq(aboutMeContent.isActive, true),
            orderBy: [asc(aboutMeContent.sortOrder), asc(aboutMeContent.createdAt)],
            with: {
              images: {
                where: eq(aboutMeImages.isActive, true),
                orderBy: [asc(aboutMeImages.sortOrder)],
              },
            },
          },
          images: {
            where: eq(aboutMeImages.isActive, true),
            orderBy: [asc(aboutMeImages.sortOrder)],
          },
        },
      });
      return sections;
    } catch (error) {
      console.error("Error fetching about me sections:", error);
      return [];
    }
  }

  async createAboutMeSection(section: InsertAboutMeSection): Promise<AboutMeSection> {
    const [newSection] = await db.insert(aboutMeSections).values(section).returning();
    return newSection;
  }

  async updateAboutMeSection(id: string, section: Partial<InsertAboutMeSection>): Promise<AboutMeSection | undefined> {
    try {
      const [updated] = await db
        .update(aboutMeSections)
        .set(section)
        .where(eq(aboutMeSections.id, id))
        .returning();
      return updated;
    } catch (error) {
      console.error("Error updating about me section:", error);
      return undefined;
    }
  }

  async deleteAboutMeSection(id: string): Promise<boolean> {
    try {
      await db.delete(aboutMeSections).where(eq(aboutMeSections.id, id));
      return true;
    } catch (error) {
      console.error("Error deleting about me section:", error);
      return false;
    }
  }

  async getAboutMeContent(sectionId?: string): Promise<AboutMeContentWithImages[]> {
    try {
      const whereClause = sectionId
        ? and(eq(aboutMeContent.sectionId, sectionId), eq(aboutMeContent.isActive, true))
        : eq(aboutMeContent.isActive, true);

      const content = await db.query.aboutMeContent.findMany({
        where: whereClause,
        orderBy: [asc(aboutMeContent.sortOrder), asc(aboutMeContent.createdAt)],
        with: {
          images: {
            where: eq(aboutMeImages.isActive, true),
            orderBy: [asc(aboutMeImages.sortOrder)],
          },
          section: true,
        },
      });
      return content;
    } catch (error) {
      console.error("Error fetching about me content:", error);
      return [];
    }
  }

  async createAboutMeContent(content: InsertAboutMeContent): Promise<AboutMeContent> {
    const [newContent] = await db.insert(aboutMeContent).values(content).returning();
    return newContent;
  }

  async updateAboutMeContent(id: string, content: Partial<InsertAboutMeContent>): Promise<AboutMeContent | undefined> {
    try {
      const [updated] = await db
        .update(aboutMeContent)
        .set({ ...content, updatedAt: new Date() })
        .where(eq(aboutMeContent.id, id))
        .returning();
      return updated;
    } catch (error) {
      console.error("Error updating about me content:", error);
      return undefined;
    }
  }

  async deleteAboutMeContent(id: string): Promise<boolean> {
    try {
      await db.delete(aboutMeContent).where(eq(aboutMeContent.id, id));
      return true;
    } catch (error) {
      console.error("Error deleting about me content:", error);
      return false;
    }
  }

  async getAboutMeImages(contentId?: string, sectionId?: string): Promise<AboutMeImage[]> {
    try {
      let whereClause = eq(aboutMeImages.isActive, true);

      if (contentId) {
        whereClause = and(whereClause, eq(aboutMeImages.contentId, contentId));
      }
      if (sectionId) {
        whereClause = and(whereClause, eq(aboutMeImages.sectionId, sectionId));
      }

      const images = await db.select().from(aboutMeImages)
        .where(whereClause)
        .orderBy(asc(aboutMeImages.sortOrder), asc(aboutMeImages.createdAt));
      return images;
    } catch (error) {
      console.error("Error fetching about me images:", error);
      return [];
    }
  }

  async createAboutMeImage(image: InsertAboutMeImage): Promise<AboutMeImage> {
    const [newImage] = await db.insert(aboutMeImages).values(image).returning();
    return newImage;
  }

  async updateAboutMeImage(id: string, image: Partial<InsertAboutMeImage>): Promise<AboutMeImage | undefined> {
    try {
      const [updated] = await db
        .update(aboutMeImages)
        .set(image)
        .where(eq(aboutMeImages.id, id))
        .returning();
      return updated;
    } catch (error) {
      console.error("Error updating about me image:", error);
      return undefined;
    }
  }

  async deleteAboutMeImage(id: string): Promise<boolean> {
    try {
      await db.delete(aboutMeImages).where(eq(aboutMeImages.id, id));
      return true;
    } catch (error) {
      console.error("Error deleting about me image:", error);
      return false;
    }
  }

  async getAboutMeQuotes(): Promise<AboutMeQuote[]> {
    try {
      const quotes = await db.select().from(aboutMeQuotes)
        .where(eq(aboutMeQuotes.isActive, true))
        .orderBy(asc(aboutMeQuotes.sortOrder), asc(aboutMeQuotes.createdAt));
      return quotes;
    } catch (error) {
      console.error("Error fetching about me quotes:", error);
      return [];
    }
  }

  async createAboutMeQuote(quote: InsertAboutMeQuote): Promise<AboutMeQuote> {
    const [newQuote] = await db.insert(aboutMeQuotes).values(quote).returning();
    return newQuote;
  }

  async updateAboutMeQuote(id: string, quote: Partial<InsertAboutMeQuote>): Promise<AboutMeQuote | undefined> {
    try {
      const [updated] = await db
        .update(aboutMeQuotes)
        .set(quote)
        .where(eq(aboutMeQuotes.id, id))
        .returning();
      return updated;
    } catch (error) {
      console.error("Error updating about me quote:", error);
      return undefined;
    }
  }

  async deleteAboutMeQuote(id: string): Promise<boolean> {
    try {
      await db.delete(aboutMeQuotes).where(eq(aboutMeQuotes.id, id));
      return true;
    } catch (error) {
      console.error("Error deleting about me quote:", error);
      return false;
    }
  }
}

export const storage = new DatabaseStorage();
