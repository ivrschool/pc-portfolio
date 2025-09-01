import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp, ArrowRight } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  service: {
    id: string;
    icon: LucideIcon;
    title: string;
    description: string;
    details: string[];
    portfolio: string;
  };
  delay: number;
}

const ServiceCard = ({ service, delay }: ServiceCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = service.icon;

  return (
    <Card 
      className={`service-card shadow-lg hover:shadow-xl transition-all duration-300 fade-in-delay-${delay + 1}`}
      data-testid={`card-service-${service.id}`}
    >
      <CardContent className="p-6">
        <div className="text-primary text-3xl mb-4">
          <Icon className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
        <p className="text-muted-foreground mb-4 text-sm">{service.description}</p>
        
        <Button 
          variant="ghost" 
          className="text-primary hover:text-blue-600 font-medium text-sm p-0 h-auto"
          onClick={() => setIsExpanded(!isExpanded)}
          data-testid={`button-toggle-${service.id}`}
        >
          Learn More 
          {isExpanded ? (
            <ChevronUp className="ml-2 h-4 w-4" />
          ) : (
            <ArrowRight className="ml-2 h-4 w-4" />
          )}
        </Button>
        
        {isExpanded && (
          <div className="service-details mt-4 pt-4 border-t border-border">
            <ul className="text-sm text-muted-foreground space-y-2">
              {service.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
            <div className="mt-4">
              <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                Portfolio: {service.portfolio}
              </Badge>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
