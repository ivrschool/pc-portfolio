import { Card, CardContent } from "@/components/ui/card";

interface StatsDashboardProps {
  data: {
    totalRepos: number;
    totalCommits: number;
    contributionStreak: number;
  };
}

const StatsDashboard = ({ data }: StatsDashboardProps) => {
  const stats = [
    {
      label: "Total Repositories",
      value: data?.totalRepos || 0,
      testId: "stat-total-repos"
    },
    {
      label: "Total Commits",
      value: data?.totalCommits || 0,
      testId: "stat-total-commits"
    },
    {
      label: "Day Streak",
      value: data?.contributionStreak || 0,
      testId: "stat-contribution-streak"
    }
  ];

  return (
    <div className="grid md:grid-cols-3 gap-8 mb-12">
      {stats.map((stat, index) => (
        <Card key={stat.label} className="shadow-lg text-center fade-in">
          <CardContent className="p-6">
            <div 
              className="text-3xl font-bold text-primary mb-2" 
              data-testid={stat.testId}
            >
              {stat.value.toLocaleString()}
            </div>
            <p className="text-muted-foreground">{stat.label}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsDashboard;
