import ServiceCard from "@/components/services/service-card";
import { Brain, Code, FlaskConical, Bot, BarChart3, Settings, Users, UserCheck, PenTool, Heart } from "lucide-react";

const Services = () => {
  const services = [
    {
      id: "prompt-engineering",
      icon: Brain,
      title: "Prompt Engineering/Context Engineering",
      description: "Advanced prompt optimization for LLMs with proven results in production environments.",
      details: [
        "Designed prompts for ChatGPT 3.5, 4.0, 4.5 & 4o across RLHF and SFT pipelines",
        "Created thousands of high-quality coding datasets for OpenAI",
        "Specialized in function/tool calling prompt optimization",
        "Context window optimization for large-scale applications"
      ],
      portfolio: "OpenAI Projects"
    },
    {
      id: "ml-engineering",
      icon: Code,
      title: "ML/AI Software Engineering",
      description: "Full-stack AI application development with scalable architectures.",
      details: [
        "Production-ready AI systems using FastAPI and FlaskConical",
        "AWS SageMaker deployment and optimization",
        "Custom neural network architectures with PyTorch",
        "API design for ML model serving"
      ],
      portfolio: "Valuence helpmeee KEIKO"
    },
    {
      id: "research-engineering",
      icon: FlaskConical,
      title: "ML/AI Research Engineering",
      description: "Cutting-edge research implementation with academic rigor.",
      details: [
        "Image aesthetic assessment using large neural networks",
        "Custom model fine-tuning and training pipelines",
        "Research paper implementation and optimization",
        "Experimental design and statistical analysis"
      ],
      portfolio: "National Tsing Hua University"
    },
    {
      id: "ai-agents",
      icon: Bot,
      title: "Build AI Agents",
      description: "Autonomous AI agents using LangGraph and advanced orchestration.",
      details: [
        "Multi-agent systems with LangGraph orchestration",
        "Custom tool integration and function calling",
        "Agentic RAG pipeline development",
        "Real-time decision making and workflow automation"
      ],
      portfolio: "agentic-systems-portfolio"
    },
    {
      id: "llm-eval",
      icon: BarChart3,
      title: "LLM Evaluations",
      description: "Comprehensive evaluation frameworks for large language models.",
      details: [
        "Custom benchmarking for coding capabilities",
        "Quality metrics for RLHF and SFT datasets",
        "Performance evaluation across 10+ programming languages",
        "A/B testing frameworks for model improvements"
      ],
      portfolio: "LLaMA4 Benchmarking"
    },
    {
      id: "agent-eval",
      icon: Settings,
      title: "AI Agent Evaluations",
      description: "Performance testing and optimization for autonomous AI systems.",
      details: [
        "Multi-agent system performance metrics",
        "Tool usage accuracy and efficiency testing",
        "Workflow optimization and bottleneck analysis",
        "Real-world task completion benchmarks"
      ],
      portfolio: "agent-evaluation-suite"
    },
    {
      id: "data-annotation",
      icon: PenTool,
      title: "Post Training Data Annotations",
      description: "RLHF and SFT data annotation with quality control systems.",
      details: [
        "100k+ high-quality coding datasets delivered",
        "RLHF and SFT pipeline optimization",
        "Quality control reducing waste from 40% to 20%",
        "Custom annotation tools and automated review systems"
      ],
      portfolio: "Meta LLaMA4 Project"
    },
    {
      id: "team-lead",
      icon: Users,
      title: "AI Team Lead",
      description: "Technical leadership for AI/ML teams with proven scaling success.",
      details: [
        "Led teams of 18+ engineers for Meta projects",
        "Technical mentorship and code review processes",
        "Agile development methodology implementation",
        "Cross-functional collaboration with product and research teams"
      ],
      portfolio: "Llama3.2 POC Leadership"
    },
    {
      id: "team-manager",
      icon: UserCheck,
      title: "AI Team Manager",
      description: "Strategic management of large-scale AI delivery teams.",
      details: [
        "Managed 300+ developers across multiple projects",
        "Scaled teams from 50 to 250 members in under a week",
        "Strategic client communications with Meta, OpenAI, Google",
        "Revenue turnaround: 100% profit in RLHF, 50% in benchmarking"
      ],
      portfolio: "Turing AI Delivery"
    },
    {
      id: "vibe-coding",
      icon: Heart,
      title: "Vibe Coding",
      description: "Creative coding sessions and innovative problem-solving approaches.",
      details: [
        "Collaborative coding sessions with creative problem-solving",
        "Experimental AI implementations and prototypes",
        "Pair programming for complex AI/ML challenges",
        "Innovation workshops and hackathon mentoring"
      ],
      portfolio: "AI Hackathon Winner 2019"
    }
  ];

  return (
    <div className="pt-20 pb-16 bg-background">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h1 className="text-4xl font-bold text-foreground mb-4">I Can Help You With</h1>
            <p className="text-xl text-muted-foreground">Specialized AI and ML services with proven track record</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard 
                key={service.id}
                service={service}
                delay={index % 3}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
