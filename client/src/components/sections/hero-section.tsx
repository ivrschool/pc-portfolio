import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="pt-20 pb-16 min-h-screen flex items-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/20 dark:to-indigo-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              AI Delivery Manager & 
              <span className="text-primary"> ML Engineer</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Leading AI teams at scale, delivering 100k+ training datasets to Meta, OpenAI, and Google. 
              Specialized in LLM optimization, prompt engineering, and building production AI systems.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <Link href="/services">
                <Button size="lg" data-testid="button-explore-services">
                  Explore My Services
                </Button>
              </Link>
              <Link href="/interview">
                <Button variant="outline" size="lg" data-testid="button-interview-me">
                  Interview Me
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center gap-6">
              <a 
                href="mailto:chandravanshi.pankaj@gmail.com" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-hero-email"
              >
                <Mail className="h-6 w-6" />
              </a>
              <a 
                href="https://linkedin.com/in/chandravanshi-pankaj" 
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-hero-linkedin"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a 
                href="https://github.com/ivrschool" 
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-hero-github"
              >
                <Github className="h-6 w-6" />
              </a>
              <a 
                href="https://medium.com/@pankaj" 
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-hero-medium"
              >
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75S24 8.83 24 12z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div className="fade-in-delay-1">
            <div className="relative">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center shadow-2xl">
                <svg className="w-32 h-32 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">
                <span className="text-sm font-medium">Available for Projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
