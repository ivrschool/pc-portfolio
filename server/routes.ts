import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertChatSessionSchema } from "@shared/schema";
import { spawn } from "child_process";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // GitHub API routes
  app.get("/api/github/stats", async (req, res) => {
    try {
      const stats = await storage.getGitHubStats("ivrschool");
      if (!stats) {
        // Trigger Python service to fetch fresh data
        const pythonProcess = spawn("python3", [
          path.join(process.cwd(), "server/services/github-service.py"),
          "ivrschool"
        ]);
        
        let output = "";
        pythonProcess.stdout.on("data", (data) => {
          output += data.toString();
        });
        
        pythonProcess.on("close", async (code) => {
          if (code === 0) {
            try {
              const githubData = JSON.parse(output);
              await storage.createGitHubStats(githubData);
              res.json(githubData);
            } catch (error) {
              res.status(500).json({ error: "Failed to parse GitHub data" });
            }
          } else {
            res.status(500).json({ error: "Failed to fetch GitHub data" });
          }
        });
      } else {
        res.json(stats);
      }
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Chat API routes
  app.post("/api/chat/message", async (req, res) => {
    try {
      const { content } = req.body;
      
      if (!content || typeof content !== "string") {
        return res.status(400).json({ error: "Message content is required" });
      }

      // Call Python chat service
      const pythonProcess = spawn("python3", [
        path.join(process.cwd(), "server/services/chat-service.py"),
        content
      ]);
      
      let output = "";
      let errorOutput = "";
      
      pythonProcess.stdout.on("data", (data) => {
        output += data.toString();
      });
      
      pythonProcess.stderr.on("data", (data) => {
        errorOutput += data.toString();
      });
      
      pythonProcess.on("close", async (code) => {
        if (code === 0) {
          try {
            const response = JSON.parse(output);
            
            // Store chat session
            const sessionData = {
              sessionId: (req as any).sessionID || "anonymous",
              messages: [
                { role: "user", content, timestamp: new Date() },
                { role: "assistant", content: response.response, timestamp: new Date() }
              ]
            };
            
            await storage.createChatSession(sessionData);
            res.json(response);
          } catch (error) {
            console.error("Error parsing chat response:", error);
            res.status(500).json({ error: "Failed to parse chat response" });
          }
        } else {
          console.error("Python process error:", errorOutput);
          res.status(500).json({ error: "Failed to process chat message" });
        }
      });
    } catch (error) {
      console.error("Chat API error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // MCP Configuration export
  app.get("/api/mcp/config", async (req, res) => {
    try {
      const config = {
        name: "pankaj-portfolio-chat",
        version: "1.0.0",
        description: "AI-powered chat interface for Pankaj Kumar's portfolio",
        endpoints: {
          chat: `${req.protocol}://${req.get("host")}/api/chat/message`,
          health: `${req.protocol}://${req.get("host")}/api/health`
        },
        capabilities: [
          "natural_language_query",
          "technical_expertise_assessment",
          "role_based_evaluation",
          "experience_validation"
        ]
      };
      
      res.json(config);
    } catch (error) {
      res.status(500).json({ error: "Failed to generate MCP config" });
    }
  });

  // Portfolio data endpoints for testing database integration
  app.get("/api/portfolio/personal", async (req, res) => {
    try {
      const personalInfo = await storage.getPersonalInfo();
      res.json(personalInfo || { message: "No personal info found" });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch personal info" });
    }
  });

  app.get("/api/portfolio/experience", async (req, res) => {
    try {
      const experience = await storage.getExperience();
      res.json(experience);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch experience" });
    }
  });

  app.get("/api/portfolio/services", async (req, res) => {
    try {
      const services = await storage.getServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch services" });
    }
  });

  app.get("/api/portfolio/skills", async (req, res) => {
    try {
      const skillCategories = await storage.getSkillCategories();
      res.json(skillCategories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch skills" });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);
  return httpServer;
}
