import { Card, CardContent } from "@/components/ui/card";
import { Heart, Scale, Sprout, Users, Globe, Shield } from "lucide-react";

const Beliefs = () => {
  const beliefs = [
    {
      icon: Heart,
      title: "Human-Centered AI",
      content: "I believe AI should augment human capabilities, not replace human judgment. Every AI system I build prioritizes human oversight, transparency, and ethical considerations. Technology should serve humanity's greatest needs while preserving human dignity and creativity."
    },
    {
      icon: Scale,
      title: "Quality Over Quantity",
      content: "Demonstrated through reducing data waste from 40% to 20% and achieving 100% quality review coverage, I believe in meticulous attention to detail. One high-quality solution is worth more than dozens of mediocre ones. This philosophy drives my approach to code, team leadership, and project delivery."
    },
    {
      icon: Sprout,
      title: "Continuous Growth",
      content: "From IIT Guwahati to leading 300+ person teams, I believe in perpetual learning and adaptation. The tech landscape evolves rapidly, and staying curious, humble, and open to new ideas is essential. I invest time in understanding emerging technologies and sharing knowledge with others."
    },
    {
      icon: Users,
      title: "Collaborative Excellence",
      content: "The best solutions emerge from diverse perspectives working together. I foster environments where team members feel safe to innovate, make mistakes, and learn. Leadership is about empowering others to achieve their potential while working toward common goals."
    },
    {
      icon: Globe,
      title: "Global Impact",
      content: "Technology transcends borders, and so should its benefits. My experience working with international teams and companies like Meta, OpenAI, and Google reinforces my belief that we must build inclusive, accessible AI systems that benefit all communities, not just privileged few."
    },
    {
      icon: Shield,
      title: "Ethical Responsibility",
      content: "With great technological power comes great responsibility. I am committed to building AI systems that are fair, transparent, and accountable. This means rigorous testing, bias detection, and always considering the broader societal implications of the systems we create."
    }
  ];

  return (
    <div className="pt-20 pb-16 bg-background">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h1 className="text-4xl font-bold text-foreground mb-4">My Beliefs & Philosophy</h1>
            <p className="text-xl text-muted-foreground">Core principles that guide my work and life decisions</p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-12">
            {beliefs.map((belief, index) => {
              const Icon = belief.icon;
              return (
                <Card 
                  key={belief.title}
                  className={`shadow-lg fade-in-delay-${(index % 3) + 1}`}
                  data-testid={`card-belief-${belief.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="text-primary text-3xl">
                        <Icon className="h-8 w-8" />
                      </div>
                      <h2 className="text-2xl font-bold text-foreground">{belief.title}</h2>
                    </div>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {belief.content}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          {/* Quote Section */}
          <div className="text-center mt-16 fade-in">
            <blockquote className="text-2xl italic text-muted-foreground max-w-3xl mx-auto">
              "The intersection of human creativity and artificial intelligence is where the most meaningful 
              innovations emerge. My goal is to be a bridge between these worlds."
            </blockquote>
            <cite className="text-primary font-medium mt-4 block">- Pankaj Kumar</cite>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Beliefs;
