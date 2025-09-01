import { 
  type User, 
  type InsertUser,
  type ChatSession,
  type InsertChatSession,
  type GitHubStats,
  type InsertGitHubStats,
  type KnowledgeBase,
  type InsertKnowledgeBase
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getChatSession(sessionId: string): Promise<ChatSession | undefined>;
  createChatSession(session: InsertChatSession): Promise<ChatSession>;
  
  getGitHubStats(username: string): Promise<GitHubStats | undefined>;
  createGitHubStats(stats: InsertGitHubStats): Promise<GitHubStats>;
  updateGitHubStats(username: string, stats: Partial<GitHubStats>): Promise<GitHubStats | undefined>;
  
  getKnowledgeBase(): Promise<KnowledgeBase[]>;
  createKnowledgeBase(knowledge: InsertKnowledgeBase): Promise<KnowledgeBase>;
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

export const storage = new MemStorage();
