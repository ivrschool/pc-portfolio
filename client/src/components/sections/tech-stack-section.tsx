import { Badge } from "@/components/ui/badge";

const TechStackSection = () => {
  const techStacks = [
    {
      title: "AI/ML Technologies",
      skills: ["Python", "PyTorch", "LangChain", "LangGraph", "GPT", "RAG", "RLHF", "SFT"],
      color: "primary"
    },
    {
      title: "Development & Cloud",
      skills: ["AWS", "SageMaker", "FastAPI", "Flask", "Docker", "MySQL", "C++"],
      color: "secondary"
    },
    {
      title: "Specialized Protocols",
      skills: ["MCP", "A2A", "ACP", "Agentic RAG", "Function Calling"],
      color: "accent"
    }
  ];

  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 fade-in">
          <h2 className="text-3xl font-bold text-foreground mb-4">Tech Stack & Expertise</h2>
          <p className="text-xl text-muted-foreground">Technologies I work with daily</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {techStacks.map((stack, index) => (
            <div key={stack.title} className={`fade-in-delay-${index + 1}`}>
              <h3 className="text-xl font-semibold mb-6 text-foreground">{stack.title}</h3>
              <div className="flex flex-wrap gap-3">
                {stack.skills.map((skill) => (
                  <Badge 
                    key={skill}
                    variant={stack.color === "primary" ? "default" : "secondary"}
                    className={`skill-tag px-4 py-2 text-sm font-medium ${
                      stack.color === "accent" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : ""
                    }`}
                    data-testid={`skill-${skill.toLowerCase().replace(/[\s\/]/g, '-')}`}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
