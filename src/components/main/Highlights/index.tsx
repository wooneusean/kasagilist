"use client";

import { useGetAllAnime } from "@/hooks/useGetAllAnime";
import { getBestImageUrl } from "@/utils/anime";
import { Carousel } from "@mantine/carousel";
import Image from "next/image";

const Highlights = () => {
  const { data: response, isLoading, isError } = useGetAllAnime();

  const sortedResponse = response?.data
    .sort((a, b) => a.score - b.score)
    .slice(0, 6);

  return (
    <Carousel height={500}>
      {sortedResponse?.map((anime) => (
        <Carousel.Slide key={anime.mal_id}>
          <Image
            src={getBestImageUrl(anime.images)}
            alt={anime.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 256px"
            priority
          />
        </Carousel.Slide>
      ))}
    </Carousel>
  );
};

export default Highlights;
