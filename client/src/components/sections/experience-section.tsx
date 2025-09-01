import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Briefcase } from "lucide-react";

const ExperienceSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Education */}
          <div className="fade-in">
            <h2 className="text-3xl font-bold mb-8 text-foreground flex items-center gap-3">
              <GraduationCap className="h-8 w-8 text-primary" />
              Education
            </h2>
            <div className="space-y-6">
              <Card data-testid="card-education-iit">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">IIT Guwahati</h3>
                      <p className="text-primary font-medium">Bachelor of Technology</p>
                    </div>
                    <span className="text-sm text-muted-foreground">May 2020</span>
                  </div>
                  <p className="text-muted-foreground">CGPA: 7.87/10.0</p>
                </CardContent>
              </Card>
              
              <Card data-testid="card-education-school">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">St. Xavier's Jr./Sr. School</h3>
                      <p className="text-primary font-medium">Intermediate of Science (10+2)</p>
                    </div>
                    <span className="text-sm text-muted-foreground">April 2015</span>
                  </div>
                  <p className="text-muted-foreground">Percentage: 93.0/100.0</p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* Key Experience */}
          <div className="fade-in-delay-1">
            <h2 className="text-3xl font-bold mb-8 text-foreground flex items-center gap-3">
              <Briefcase className="h-8 w-8 text-primary" />
              Key Experience
            </h2>
            <div className="space-y-6">
              <Card data-testid="card-experience-turing">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">TURING</h3>
                      <p className="text-primary font-medium">AI Delivery Manager</p>
                    </div>
                    <span className="text-sm text-muted-foreground">Sept 2022 - May 2025</span>
                  </div>
                  <ul className="text-muted-foreground space-y-2 text-sm">
                    <li>• Delivered 100k+ post training coding datasets to Meta, OpenAI, and Google</li>
                    <li>• Led teams of 300+ developers for LLaMA4 coding improvements</li>
                    <li>• Reduced data wastage from 40% to 20% with quality control tools</li>
                    <li>• Achieved 100% profit in RLHF and 50% in benchmarking projects</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card data-testid="card-experience-valuence">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">Valuence Technologies</h3>
                      <p className="text-primary font-medium">AI Software Engineer</p>
                    </div>
                    <span className="text-sm text-muted-foreground">Aug 2020 - Feb 2024</span>
                  </div>
                  <p className="text-muted-foreground text-sm">R&D on RAG, prompt engineering, and custom Japanese GPT model training on AWS</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
