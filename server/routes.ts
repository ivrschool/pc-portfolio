import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertChatSessionSchema } from "@shared/schema";
import { spawn } from "child_process";
import path from "path";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";
import { MailService } from "@sendgrid/mail";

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

  // About Me endpoints
  app.get("/api/about-me/sections", async (req, res) => {
    try {
      const sections = await storage.getAboutMeSections();
      res.json(sections);
    } catch (error) {
      console.error("Error fetching about me sections:", error);
      res.status(500).json({ error: "Failed to fetch about me sections" });
    }
  });

  app.get("/api/about-me/content", async (req, res) => {
    try {
      const sectionId = req.query.sectionId as string;
      const content = await storage.getAboutMeContent(sectionId);
      res.json(content);
    } catch (error) {
      console.error("Error fetching about me content:", error);
      res.status(500).json({ error: "Failed to fetch about me content" });
    }
  });

  app.get("/api/about-me/images", async (req, res) => {
    try {
      const contentId = req.query.contentId as string;
      const sectionId = req.query.sectionId as string;
      const images = await storage.getAboutMeImages(contentId, sectionId);
      res.json(images);
    } catch (error) {
      console.error("Error fetching about me images:", error);
      res.status(500).json({ error: "Failed to fetch about me images" });
    }
  });

  app.get("/api/about-me/quotes", async (req, res) => {
    try {
      const quotes = await storage.getAboutMeQuotes();
      res.json(quotes);
    } catch (error) {
      console.error("Error fetching about me quotes:", error);
      res.status(500).json({ error: "Failed to fetch about me quotes" });
    }
  });

  // Object Storage endpoints for image uploads
  app.get("/public-objects/:filePath(*)", async (req, res) => {
    const filePath = req.params.filePath;
    const objectStorageService = new ObjectStorageService();
    try {
      const file = await objectStorageService.searchPublicObject(filePath);
      if (!file) {
        return res.status(404).json({ error: "File not found" });
      }
      objectStorageService.downloadObject(file, res);
    } catch (error) {
      console.error("Error searching for public object:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/objects/:objectPath(*)", async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    try {
      const objectFile = await objectStorageService.getObjectEntityFile(
        req.path,
      );
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error checking object access:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.sendStatus(404);
      }
      return res.sendStatus(500);
    }
  });

  app.post("/api/objects/upload", async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    try {
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ error: "Failed to get upload URL" });
    }
  });

  app.put("/api/about-me/images", async (req, res) => {
    if (!req.body.imageURL) {
      return res.status(400).json({ error: "imageURL is required" });
    }

    try {
      const objectStorageService = new ObjectStorageService();
      const objectPath = objectStorageService.normalizeObjectEntityPath(
        req.body.imageURL,
      );

      // Create the image record in database
      const imageData = {
        imageUrl: objectPath,
        title: req.body.title || null,
        description: req.body.description || null,
        altText: req.body.altText || null,
        caption: req.body.caption || null,
        year: req.body.year || null,
        location: req.body.location || null,
        contentId: req.body.contentId || null,
        sectionId: req.body.sectionId || null,
        isProfileImage: req.body.isProfileImage || false,
        isPrimary: req.body.isPrimary || false,
        sortOrder: req.body.sortOrder || 0,
      };

      const savedImage = await storage.createAboutMeImage(imageData);

      res.status(200).json({
        objectPath: objectPath,
        image: savedImage,
      });
    } catch (error) {
      console.error("Error saving image:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message, attachmentUrl } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required" });
      }

      // Initialize SendGrid
      const mailService = new MailService();
      mailService.setApiKey(process.env.SENDGRID_API_KEY!);

      // Create email content
      let emailContent = `
        New contact form submission:
        
        Name: ${name}
        Email: ${email}
        ${subject ? `Subject: ${subject}` : ''}
        
        Message:
        ${message}
      `;

      if (attachmentUrl) {
        emailContent += `\n\nAttachment: ${attachmentUrl}`;
      }

      const emailData = {
        to: email, // This should be your email address where you want to receive contact form submissions
        from: "noreply@your-domain.com", // This should be a verified sender in SendGrid
        subject: subject ? `Contact Form: ${subject}` : "New Contact Form Submission",
        text: emailContent,
        html: emailContent.replace(/\n/g, '<br>'),
      };

      await mailService.send(emailData);

      res.json({ 
        success: true, 
        message: "Email sent successfully" 
      });

    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ 
        error: "Failed to send email",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Admin authentication endpoint
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { password } = req.body;
      
      if (!password) {
        return res.status(400).json({ success: false, error: "Password is required" });
      }
      
      if (password === process.env.ADMIN_PASSWORD) {
        res.json({ success: true });
      } else {
        res.status(401).json({ success: false, error: "Invalid password" });
      }
    } catch (error) {
      console.error("Admin login error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Medium articles endpoint
  app.get("/api/medium/articles", async (req, res) => {
    try {
      // Fetch Medium RSS feed
      const response = await fetch("https://medium.com/feed/@pankaj");
      if (!response.ok) {
        throw new Error("Failed to fetch Medium RSS feed");
      }
      
      const rssText = await response.text();
      
      // Parse RSS XML - simplified parsing for common Medium RSS structure
      const articles = [];
      const itemMatches = rssText.match(/<item>(.*?)<\/item>/gs) || [];
      
      for (let i = 0; i < Math.min(itemMatches.length, 10); i++) {
        const item = itemMatches[i];
        
        // Extract title
        const titleMatch = item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/);
        const title = titleMatch ? titleMatch[1] : '';
        
        // Extract link
        const linkMatch = item.match(/<link>(.*?)<\/link>/);
        const link = linkMatch ? linkMatch[1] : '';
        
        // Extract publication date
        const pubDateMatch = item.match(/<pubDate>(.*?)<\/pubDate>/);
        const pubDate = pubDateMatch ? pubDateMatch[1] : '';
        
        // Extract description/content
        const descMatch = item.match(/<description><!\[CDATA\[(.*?)\]\]><\/description>/);
        let description = descMatch ? descMatch[1] : '';
        
        // Extract thumbnail from description HTML
        let thumbnail = '';
        const imgMatch = description.match(/<img[^>]+src="([^">]+)"/);
        if (imgMatch) {
          thumbnail = imgMatch[1];
        }
        
        // Clean description text
        description = description.replace(/<[^>]*>/g, '').substring(0, 200) + '...';
        
        // Extract categories
        const categoryMatches = item.match(/<category><!\[CDATA\[(.*?)\]\]><\/category>/g) || [];
        const categories = categoryMatches.map(cat => {
          const match = cat.match(/<category><!\[CDATA\[(.*?)\]\]><\/category>/);
          return match ? match[1] : '';
        }).filter(Boolean);
        
        // Extract GUID
        const guidMatch = item.match(/<guid[^>]*>(.*?)<\/guid>/);
        const guid = guidMatch ? guidMatch[1] : '';
        
        if (title && link) {
          articles.push({
            title,
            link,
            pubDate,
            description,
            thumbnail,
            categories,
            author: "Pankaj Kumar",
            guid
          });
        }
      }
      
      res.json(articles);
    } catch (error) {
      console.error("Error fetching Medium articles:", error);
      res.status(500).json({ 
        error: "Failed to fetch Medium articles",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);
  return httpServer;
}
