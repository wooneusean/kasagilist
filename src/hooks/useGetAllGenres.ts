import { MyAnimeListEntry } from "@/interfaces/type";
import jikanApi from "@/lib/axios-client";
import { useQuery } from "@tanstack/react-query";

export function useGetGenres() {
  return useQuery<MyAnimeListEntry[]>({
    queryKey: ["genres"],
    queryFn: async () => {
      const { data } = await jikanApi.get(`/genres/anime`);
      return data.data;
    },
    initialData: [],
  });
}
