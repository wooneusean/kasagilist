import { Skeleton } from "@mantine/core";

const MyAnimeListEntryCardSkeleton = () => {
  return (
    <div className="flex flex-col w-min">
      <div className="rounded-xl aspect-2/3 h-64 shadow-md overflow-clip relative">
        <Skeleton h={256} w={"auto"} />
      </div>
      <Skeleton mt={4} h={20} />
    </div>
  );
};

export default MyAnimeListEntryCardSkeleton;
