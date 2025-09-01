import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Calendar, Clock, ArrowRight } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface MediumArticle {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  thumbnail?: string;
  categories: string[];
  author: string;
  guid: string;
}

export default function IWrite() {
  const { data: articles, isLoading, error } = useQuery({
    queryKey: ["/api/medium/articles"],
    retry: 3,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            I Write
          </h1>
          <p className="text-lg text-muted-foreground">
            Loading my latest articles...
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <div className="aspect-video bg-muted rounded-t-lg"></div>
              <CardHeader>
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-muted rounded"></div>
                  <div className="h-3 bg-muted rounded"></div>
                  <div className="h-3 bg-muted rounded w-2/3"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            I Write
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Unable to load articles at the moment. Please try again later.
          </p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const mediumArticles = articles as MediumArticle[] || [];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          I Write
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Exploring AI, technology, and innovation through insights and experiences. 
          Here are my latest articles on building the future with artificial intelligence.
        </p>
      </div>

      {mediumArticles.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No articles found.</p>
          <Button asChild>
            <a 
              href="https://medium.com/@pankaj" 
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="link-visit-medium"
            >
              Visit My Medium Profile
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {mediumArticles.map((article, index) => (
              <Card key={article.guid || index} className="group hover:shadow-lg transition-all duration-300">
                {article.thumbnail && (
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <img 
                      src={article.thumbnail} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Calendar className="h-3 w-3" />
                    <span data-testid={`article-date-${index}`}>
                      {formatDistanceToNow(new Date(article.pubDate), { addSuffix: true })}
                    </span>
                    <Clock className="h-3 w-3 ml-2" />
                    <span>5 min read</span>
                  </div>
                  
                  <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <CardDescription className="line-clamp-3 mb-4">
                    {article.description?.replace(/<[^>]*>/g, '') || 'Click to read the full article on Medium.'}
                  </CardDescription>
                  
                  {article.categories && article.categories.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {article.categories.slice(0, 3).map((category, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {category}
                        </Badge>
                      ))}
                    </div>
                  )}
                  
                  <Button 
                    asChild 
                    className="w-full"
                    data-testid={`button-read-article-${index}`}
                  >
                    <a 
                      href={article.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center"
                    >
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              data-testid="button-explore-more"
            >
              <a 
                href="https://medium.com/@pankaj" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center"
              >
                Explore More Articles
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </>
      )}
    </div>
  );
}