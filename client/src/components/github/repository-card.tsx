import { Badge } from "@/components/ui/badge";
import { ExternalLink, Star, GitCommit } from "lucide-react";
import { GitHubRepository } from "@shared/schema";

interface RepositoryCardProps {
  repository: GitHubRepository;
}

const RepositoryCard = ({ repository }: RepositoryCardProps) => {
  return (
    <div 
      className="border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
      data-testid={`card-repo-${repository.name}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="text-lg font-semibold text-foreground">{repository.name}</h4>
            <a 
              href={repository.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid={`link-repo-${repository.name}`}
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <p className="text-muted-foreground text-sm">{repository.description}</p>
        </div>
        <div className="text-right text-sm text-muted-foreground">
          <div className="flex items-center gap-1 mb-1">
            <GitCommit className="h-3 w-3" />
            <span data-testid={`text-commits-${repository.name}`}>
              Commits: {repository.commits}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3" />
            <span data-testid={`text-stars-${repository.name}`}>
              Stars: {repository.stars}
            </span>
          </div>
        </div>
      </div>
      <div className="flex gap-2 flex-wrap">
        <Badge variant="secondary" className="text-xs">
          {repository.language}
        </Badge>
        {repository.topics.map((topic) => (
          <Badge 
            key={topic}
            variant="outline" 
            className="text-xs"
            data-testid={`badge-topic-${topic}`}
          >
            {topic}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default RepositoryCard;
