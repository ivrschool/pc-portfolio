import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdminLogin } from "@/components/admin/AdminLogin";

const Footer = () => {
  return (
    <footer className="bg-secondary py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Get In Touch</h3>
            <div className="space-y-3">
              <a 
                href="mailto:chandravanshi.pankaj@gmail.com" 
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-email"
              >
                <Mail className="h-4 w-4" />
                chandravanshi.pankaj@gmail.com
              </a>
              <a 
                href="tel:+91-7277467815" 
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-phone"
              >
                <Phone className="h-4 w-4" />
                +91-7277467815
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                Remote • India
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Professional Links</h3>
            <div className="space-y-3">
              <a 
                href="https://linkedin.com/in/chandravanshi-pankaj" 
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-linkedin"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn Profile
              </a>
              <a 
                href="https://github.com/ivrschool" 
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-github"
              >
                <Github className="h-4 w-4" />
                GitHub Portfolio
              </a>
              <a 
                href="https://medium.com/@pankaj" 
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-medium"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75S24 8.83 24 12z"/>
                </svg>
                AI Fundamentals Blog
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link href="/interview">
                <Button className="w-full" data-testid="button-start-interview">
                  Start Interview Chat
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" className="w-full" data-testid="button-view-services">
                  View All Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left text-muted-foreground">
              <p>&copy; 2025 Pankaj Kumar. Built with modern web technologies and AI-powered features.</p>
              <p className="text-sm mt-2">Portfolio powered by Agentic RAG • MCP Protocol Compatible</p>
            </div>
            <div className="flex-shrink-0">
              <AdminLogin />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
