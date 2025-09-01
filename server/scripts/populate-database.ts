import { db } from "../db";
import { 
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
  nonTechnicalSkills
} from "@shared/schema";
import resumeData from "../knowledge/resume-data.json";

async function populateDatabase() {
  console.log("Starting database population...");

  try {
    // Personal Information
    console.log("Inserting personal information...");
    const personalData = resumeData.personal_info;
    await db.insert(personalInfo).values({
      name: personalData.name,
      title: personalData.title,
      email: personalData.email,
      phone: personalData.phone,
      linkedin: `https://linkedin.com/in/${personalData.linkedin}`,
      github: `https://github.com/${personalData.github}`,
      medium: personalData.medium,
      location: personalData.location,
      bio: "Experienced AI Delivery Manager with expertise in prompt engineering, team leadership, and large-scale AI model development. Proven track record of delivering high-quality training datasets to major AI labs and managing teams of 300+ developers.",
      isActive: true
    });

    // Education
    console.log("Inserting education data...");
    const educationData = resumeData.education;
    for (let i = 0; i < educationData.length; i++) {
      const edu = educationData[i];
      await db.insert(education).values({
        institution: edu.institution,
        degree: edu.degree,
        fieldOfStudy: edu.degree.includes("Technology") ? "Computer Science" : "Science",
        startDate: edu.completion.includes("2020") ? "2016" : edu.completion.includes("2015") ? "2013" : "2011",
        endDate: edu.completion.split(" ")[1],
        grade: edu.cgpa || edu.percentage,
        description: edu.board ? `Board: ${edu.board}` : undefined,
        location: edu.location || "India",
        isActive: true,
        sortOrder: i
      });
    }

    // Experience
    console.log("Inserting experience data...");
    const experienceData = resumeData.experience;
    for (let i = 0; i < experienceData.length; i++) {
      const exp = experienceData[i];
      
      // Extract start and end dates
      const [startDate, endDate] = exp.duration.split(" - ");
      
      const [expResult] = await db.insert(experience).values({
        company: exp.company,
        position: exp.position,
        employmentType: exp.type || "Full Time",
        startDate: startDate.trim(),
        endDate: endDate?.trim() || null,
        location: exp.location || "Remote",
        client: exp.client || null,
        description: `Led ${exp.position} responsibilities with focus on AI/ML development and team management.`,
        isActive: true,
        sortOrder: i
      }).returning();

      // Add responsibilities
      for (let j = 0; j < exp.responsibilities.length; j++) {
        const responsibility = exp.responsibilities[j];
        
        // Extract metrics if available
        let metric = null;
        if (responsibility.includes("40% to 20%")) metric = "40% to 20%";
        if (responsibility.includes("35% to 100%")) metric = "35% to 100%";
        if (responsibility.includes("100k+")) metric = "100k+";
        if (responsibility.includes("300+")) metric = "300+";
        if (responsibility.includes("50 to 250")) metric = "50 to 250";

        await db.insert(experienceResponsibilities).values({
          experienceId: expResult.id,
          responsibility: responsibility,
          achievement: responsibility.includes("Led") || responsibility.includes("Delivered") ? responsibility : null,
          metric: metric,
          sortOrder: j,
          isActive: true
        });
      }
    }

    // Skill Categories
    console.log("Inserting skill categories...");
    const skillCategoriesData = [
      { name: "Programming Languages", icon: "Code", color: "blue", description: "Core programming languages and syntax" },
      { name: "AI/ML Technologies", icon: "Brain", color: "purple", description: "Artificial Intelligence and Machine Learning frameworks" },
      { name: "Cloud & DevOps", icon: "Cloud", color: "green", description: "Cloud platforms and deployment technologies" },
      { name: "Interpersonal Skills", icon: "Users", color: "orange", description: "Communication and leadership abilities" },
      { name: "Languages", icon: "Globe", color: "pink", description: "Human languages and communication" }
    ];

    for (let i = 0; i < skillCategoriesData.length; i++) {
      const category = skillCategoriesData[i];
      const [categoryResult] = await db.insert(skillCategories).values({
        name: category.name,
        description: category.description,
        color: category.color,
        icon: category.icon,
        sortOrder: i,
        isActive: true
      }).returning();

      // Add skills for each category
      let skillsToAdd: string[] = [];
      if (category.name === "Programming Languages") {
        skillsToAdd = ["Python", "C++"];
      } else if (category.name === "AI/ML Technologies") {
        skillsToAdd = ["GPT", "LangGraph", "LangChain", "RAG", "MCP", "A2A", "ACP", "PyTorch", "TensorFlow", "SkLearn"];
      } else if (category.name === "Cloud & DevOps") {
        skillsToAdd = ["FastAPI", "Flask", "MySQL", "AWS", "SageMaker", "Docker"];
      } else if (category.name === "Interpersonal Skills") {
        skillsToAdd = resumeData.skills.interpersonal;
      } else if (category.name === "Languages") {
        skillsToAdd = resumeData.skills.languages;
      }

      for (let j = 0; j < skillsToAdd.length; j++) {
        const skill = skillsToAdd[j];
        await db.insert(skills).values({
          name: skill,
          categoryId: categoryResult.id,
          level: "Expert",
          yearsOfExperience: category.name === "Programming Languages" ? 5 : 
                            category.name === "AI/ML Technologies" ? 4 : 3,
          description: `Professional experience with ${skill}`,
          isActive: true,
          sortOrder: j
        });
      }
    }

    // Services (I Can Help You With)
    console.log("Inserting services data...");
    const servicesData = [
      {
        title: "Prompt Engineering & Context Optimization",
        slug: "prompt-engineering",
        description: "Advanced prompt optimization for LLMs with proven results in production environments",
        icon: "Zap",
        details: [
          "Designed prompts for ChatGPT 3.5, 4.0, 4.5 & 4o across RLHF and SFT pipelines",
          "Created thousands of high-quality coding datasets for OpenAI",
          "Specialized in function/tool calling prompt optimization",
          "Context engineering for complex multi-turn conversations"
        ]
      },
      {
        title: "AI Team Leadership & Management",
        slug: "ai-team-leadership",
        description: "Technical and strategic leadership for AI/ML teams",
        icon: "Users",
        details: [
          "Led teams of 300+ developers across multiple projects",
          "Scaled teams from 50 to 250 members in under a week",
          "Strategic client communications with Meta, OpenAI, Google",
          "Quality control and process optimization"
        ]
      },
      {
        title: "Large Language Model Development",
        slug: "llm-development",
        description: "Full-stack LLM application development and fine-tuning",
        icon: "Brain",
        details: [
          "Custom GPT model training and fine-tuning",
          "RLHF and SFT pipeline development",
          "Model performance optimization",
          "Production deployment strategies"
        ]
      },
      {
        title: "RAG & Agentic AI Systems",
        slug: "rag-agentic-ai",
        description: "Retrieval-Augmented Generation and intelligent agent architectures",
        icon: "Search",
        details: [
          "LangGraph and LangChain implementation",
          "Custom RAG pipeline development",
          "Knowledge base integration",
          "Multi-agent system design"
        ]
      }
    ];

    for (let i = 0; i < servicesData.length; i++) {
      const service = servicesData[i];
      const [serviceResult] = await db.insert(services).values({
        title: service.title,
        slug: service.slug,
        description: service.description,
        icon: service.icon,
        portfolioProject: null,
        isActive: true,
        sortOrder: i
      }).returning();

      for (let j = 0; j < service.details.length; j++) {
        await db.insert(serviceDetails).values({
          serviceId: serviceResult.id,
          detail: service.details[j],
          type: "achievement",
          sortOrder: j,
          isActive: true
        });
      }
    }

    // Awards
    console.log("Inserting awards data...");
    const awardsData = resumeData.awards;
    for (let i = 0; i < awardsData.length; i++) {
      const award = awardsData[i];
      await db.insert(awards).values({
        title: award.award.split(" - ")[1] || award.award,
        organization: award.organization,
        year: award.year,
        description: award.award,
        rank: award.award.includes("1st") ? "1st" : award.award.includes("Finalist") ? "Finalist" : null,
        category: "AI/Technology",
        isActive: true,
        sortOrder: i
      });
    }

    // Beliefs/Philosophy
    console.log("Inserting beliefs data...");
    const beliefsData = [
      {
        title: "Continuous Learning",
        content: "In the rapidly evolving field of AI, staying curious and continuously learning new technologies is essential for innovation and growth.",
        icon: "BookOpen",
        category: "Growth"
      },
      {
        title: "Team Collaboration",
        content: "Great AI solutions emerge from diverse teams working together, combining different perspectives and expertise to solve complex problems.",
        icon: "Users",
        category: "Teamwork"
      },
      {
        title: "Quality Over Quantity",
        content: "Focus on delivering high-quality, well-tested solutions rather than rushing to quantity. Quality work builds trust and long-term success.",
        icon: "Target",
        category: "Excellence"
      },
      {
        title: "Ethical AI Development",
        content: "AI technology should be developed responsibly, considering its impact on society and ensuring transparency and fairness in all implementations.",
        icon: "Shield",
        category: "Ethics"
      }
    ];

    for (let i = 0; i < beliefsData.length; i++) {
      const belief = beliefsData[i];
      await db.insert(beliefs).values({
        title: belief.title,
        content: belief.content,
        icon: belief.icon,
        category: belief.category,
        isActive: true,
        sortOrder: i
      });
    }

    // Non-Technical Capabilities
    console.log("Inserting non-technical capabilities...");
    const capabilitiesData = [
      {
        title: "Strategic Leadership",
        description: "Leading large-scale teams and managing complex AI projects",
        icon: "Target",
        category: "leadership",
        skills: [
          { skill: "Team scaling from 50 to 250+ members", example: "Rapidly scaled teams for LLaMA4 project", metric: "50 to 250+" },
          { skill: "Cross-functional coordination", example: "Coordinated between AI labs, engineering teams, and clients", metric: "3+ organizations" },
          { skill: "Strategic planning and execution", example: "Led turnaround of RLHF and benchmarking projects", metric: "100%+ profit" }
        ]
      },
      {
        title: "Client Management",
        description: "Managing relationships with major AI companies and stakeholders",
        icon: "Handshake",
        category: "communication",
        skills: [
          { skill: "Strategic client communications", example: "Direct communication with Meta, OpenAI, and Google", metric: "3 major clients" },
          { skill: "Project stakeholder management", example: "Managed expectations across multiple high-stakes projects", metric: "100k+ datasets" },
          { skill: "Technical requirement gathering", example: "Translated business needs into technical specifications", metric: "10+ languages" }
        ]
      },
      {
        title: "Quality Assurance",
        description: "Implementing quality control systems and process optimization",
        icon: "CheckCircle",
        category: "management",
        skills: [
          { skill: "Quality control implementation", example: "Developed duplicate task checker and AI-powered auto-reviewer", metric: "100% coverage" },
          { skill: "Process optimization", example: "Reduced data wastage and improved review processes", metric: "40% to 20%" },
          { skill: "Performance monitoring", example: "Implemented metrics tracking for large-scale operations", metric: "300+ developers" }
        ]
      }
    ];

    for (let i = 0; i < capabilitiesData.length; i++) {
      const capability = capabilitiesData[i];
      const [capabilityResult] = await db.insert(nonTechnicalCapabilities).values({
        title: capability.title,
        description: capability.description,
        icon: capability.icon,
        category: capability.category,
        isActive: true,
        sortOrder: i
      }).returning();

      for (let j = 0; j < capability.skills.length; j++) {
        const skill = capability.skills[j];
        await db.insert(nonTechnicalSkills).values({
          capabilityId: capabilityResult.id,
          skill: skill.skill,
          example: skill.example,
          metric: skill.metric,
          sortOrder: j
        });
      }
    }

    console.log("Database population completed successfully!");
  } catch (error) {
    console.error("Error populating database:", error);
    throw error;
  }
}

// Run the population script
populateDatabase()
  .then(() => {
    console.log("Database populated successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Failed to populate database:", error);
    process.exit(1);
  });

export { populateDatabase };