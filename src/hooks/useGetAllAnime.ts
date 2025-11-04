import { Anime, PaginatedResponse } from "@/interfaces/type";
import jikanApi from "@/lib/axios-client";
import { useInfiniteQuery } from "@tanstack/react-query";

export function useGetAllAnime(genres?: number[]) {
  return useInfiniteQuery<PaginatedResponse<Anime>>({
    queryKey: ["all-anime", { genres }],
    queryFn: async ({ pageParam }) => {
      const params = new URLSearchParams({
        order_by: "popularity",
        sort: "asc",
        type: "tv",
        page: `${pageParam}`,
      });

      // Only append genres if any exist
      if (genres != null && genres.length > 0) {
        params.append("genres", genres.join(",")); // Jikan expects comma-separated IDs
      }

      const { data } = await jikanApi.get(`/anime?${params.toString()}`);
      return data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      return lastPage.pagination.has_next_page
        ? lastPage.pagination.current_page + 1
        : undefined;
    },
    staleTime: 1000 * 60 * 5, // 5 min cache
    retry: 2,
  });
}
