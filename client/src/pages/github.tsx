import { useQuery } from "@tanstack/react-query";
import StatsDashboard from "@/components/github/stats-dashboard";
import RepositoryCard from "@/components/github/repository-card";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

const GitHub = () => {
  const { data: githubData, isLoading, error } = useQuery({
    queryKey: ["/api/github/stats"],
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  return (
    <div className="pt-20 pb-16 bg-muted">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h1 className="text-4xl font-bold text-foreground mb-4">My GitHub Portfolio</h1>
            <p className="text-xl text-muted-foreground">Open source contributions and project showcase</p>
          </div>
          
          {/* GitHub Stats Overview */}
          {isLoading ? (
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[...Array(3)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-6 text-center">
                    <Skeleton className="h-8 w-16 mx-auto mb-2" />
                    <Skeleton className="h-4 w-24 mx-auto" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : error ? (
            <Alert className="mb-12" data-testid="alert-github-error">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Unable to load GitHub statistics. Please check your connection and try again.
              </AlertDescription>
            </Alert>
          ) : (
            <StatsDashboard data={githubData as any} />
          )}
          
          {/* Repository Dashboard */}
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Repository Dashboard</h2>
              
              {isLoading ? (
                <div className="space-y-6">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="border border-border rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <Skeleton className="h-6 w-48 mb-2" />
                          <Skeleton className="h-4 w-full" />
                        </div>
                        <div className="text-right">
                          <Skeleton className="h-4 w-20 mb-1" />
                          <Skeleton className="h-4 w-16" />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-6 w-12" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : error ? (
                <Alert data-testid="alert-repos-error">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Unable to load repository data. Please check your connection and try again.
                  </AlertDescription>
                </Alert>
              ) : (githubData as any)?.repositories ? (
                <div className="grid gap-6">
                  {(githubData as any).repositories.map((repo: any) => (
                    <RepositoryCard key={repo.id} repository={repo} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No repository data available.</p>
                </div>
              )}
              
              {/* GitHub Activity Graph Placeholder */}
              <div className="mt-8 p-6 bg-muted rounded-lg">
                <h3 className="text-lg font-semibold text-foreground mb-4">Contribution Activity</h3>
                <div className="h-32 bg-gradient-to-r from-primary/20 to-primary/60 rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground text-sm">GitHub contribution visualization coming soon</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default GitHub;
