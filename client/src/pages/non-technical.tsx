import { Card, CardContent } from "@/components/ui/card";
import { UserCog, Handshake, TrendingUp, Calendar, Lightbulb, MessageSquare } from "lucide-react";

const NonTechnical = () => {
  const capabilities = [
    {
      icon: UserCog,
      title: "Strategic Team Management",
      skills: [
        "Scaled teams from 50 to 250+ members in under a week",
        "Managed cross-functional teams across multiple time zones",
        "Developed talent pipeline and succession planning",
        "Implemented performance metrics and KPI tracking"
      ]
    },
    {
      icon: Handshake,
      title: "Client Relationship Management",
      skills: [
        "Strategic communications with Meta, OpenAI, and Google",
        "Requirements gathering and expectation management",
        "Contract negotiation and project scoping",
        "Crisis management and relationship recovery"
      ]
    },
    {
      icon: TrendingUp,
      title: "Business Turnaround",
      skills: [
        "Turned negative revenue projects to 100%+ profit",
        "Implemented cost optimization and waste reduction",
        "Process improvement and operational efficiency",
        "Risk assessment and mitigation strategies"
      ]
    },
    {
      icon: Calendar,
      title: "Event & Project Management",
      skills: [
        "AI Hackathon finalist and award-winning participant",
        "International program coordination (Taiwan GASE)",
        "Multi-stakeholder event planning and execution",
        "Budget management and resource allocation"
      ]
    },
    {
      icon: Lightbulb,
      title: "Innovation & Strategy",
      skills: [
        "Strategic planning for AI product development",
        "Innovation workshops and ideation sessions",
        "Market analysis and competitive positioning",
        "Technology adoption and change management"
      ]
    },
    {
      icon: MessageSquare,
      title: "Communication & Training",
      skills: [
        "Technical documentation and knowledge transfer",
        "Mentorship and professional development programs",
        "Cross-cultural communication (English, Hindi, Japanese)",
        "Public speaking and technical presentations"
      ]
    }
  ];

  return (
    <div className="pt-20 pb-16 bg-muted">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h1 className="text-4xl font-bold text-foreground mb-4">Non-Technical Excellence</h1>
            <p className="text-xl text-muted-foreground">Leadership, management, and organizational capabilities beyond technical expertise</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <Card 
                  key={capability.title}
                  className={`shadow-lg fade-in-delay-${(index % 3) + 1}`}
                  data-testid={`card-capability-${capability.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <CardContent className="p-6">
                    <div className="text-green-600 text-3xl mb-4">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">{capability.title}</h3>
                    <ul className="text-muted-foreground space-y-2 text-sm">
                      {capability.skills.map((skill, skillIndex) => (
                        <li key={skillIndex}>{skill}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NonTechnical;
