import { useGetEntry } from "@/hooks/useGetEntry";
import { MyAnimeListEntry } from "@/interfaces/type";
import MyAnimeListEntryCard from "./MyAnimeListEntryCard";
import MyAnimeListEntryCardSkeleton from "./MyAnimeListEntryCardSkeleton";

interface Props {
  data: MyAnimeListEntry;
}

const RelatedAnime = ({ data }: Props) => {
  const { data: response, isLoading } = useGetEntry(data.mal_id, data.type);

  if (isLoading) {
    return <MyAnimeListEntryCardSkeleton />;
  }

  return (
    <MyAnimeListEntryCard
      id={data.mal_id}
      type={data.type}
      imageMap={response?.images}
      title={data.name}
      url={data.url}
    />
  );
};

export default RelatedAnime;
