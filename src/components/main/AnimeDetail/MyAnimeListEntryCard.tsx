import { AnimeImageMap } from "@/interfaces/type";
import { getBestImageUrl } from "@/utils/anime";
import { Anchor, Text, Tooltip } from "@mantine/core";
import Image from "next/image";
import Link from "next/link";

interface Props {
  id: number;
  type: "anime" | ("manga" & {});
  url: string;
  title: string;
  imageMap?: AnimeImageMap;
}

const MyAnimeListEntryCard = ({ id, type, imageMap, title, url }: Props) => {
  const getHref = () => {
    if (type === "anime") {
      return `/anime/${id}`;
    }

    return url;
  };

  return (
    <div className="flex flex-col w-min">
      <Anchor
        component={Link}
        href={getHref()}
        target={type === "anime" ? "_self" : "_blank"}
        underline="hover"
        size="sm"
      >
        <div className="rounded-xl aspect-2/3 h-64 shadow-lg overflow-clip relative transition-transform hover:scale-[1.02]">
          <Image
            src={getBestImageUrl(imageMap)}
            alt={title ?? "Anime"}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 256px"
            priority
          />
        </div>
        <Tooltip label={title}>
          <Text lineClamp={3} mt={4}>
            {title}
          </Text>
        </Tooltip>
      </Anchor>
    </div>
  );
};

export default MyAnimeListEntryCard;
