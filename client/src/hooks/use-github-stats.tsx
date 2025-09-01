import { useQuery } from "@tanstack/react-query";

export const useGitHubStats = () => {
  return useQuery({
    queryKey: ["/api/github/stats"],
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
