import { AnimeFull } from "@/interfaces/type";
import jikanApi from "@/lib/axios-client";
import { useQuery } from "@tanstack/react-query";

export function useGetEntry(id: number, type: "anime" | "manga" = "anime") {
  return useQuery<AnimeFull>({
    queryKey: ["entry-detail", id],
    queryFn: async () => {
      const { data } = await jikanApi.get(`/${type}/${id}/full`);
      return data.data;
    },
    enabled: !!id,
  });
}
