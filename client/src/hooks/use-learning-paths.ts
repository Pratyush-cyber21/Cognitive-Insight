import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type GenerateLearningPathRequest, type LearningPathResponse } from "@shared/routes";

export function useLearningPaths() {
  return useQuery({
    queryKey: [api.learningPaths.list.path],
    queryFn: async () => {
      const res = await fetch(api.learningPaths.list.path);
      if (!res.ok) throw new Error("Failed to fetch learning paths");
      return api.learningPaths.list.responses[200].parse(await res.json());
    },
  });
}

export function useLearningPath(id: number) {
  return useQuery({
    queryKey: [api.learningPaths.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.learningPaths.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch learning path");
      return api.learningPaths.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useGenerateLearningPath() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: GenerateLearningPathRequest) => {
      const res = await fetch(api.learningPaths.generate.path, {
        method: api.learningPaths.generate.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to generate learning path");
      }
      
      return api.learningPaths.generate.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.learningPaths.list.path] });
    },
  });
}
