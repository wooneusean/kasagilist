import { AnimeFull } from "@/interfaces/type";
import jikanApi from "@/lib/axios-client";
import { useQuery } from "@tanstack/react-query";

export function useGetAnime(id: number) {
  return useQuery<AnimeFull>({
    queryKey: ["anime-detail", id],
    queryFn: async () => {
      const { data } = await jikanApi.get(`/anime/${id}/full`);
      return data.data;
    },
    enabled: !!id,
  });
}
