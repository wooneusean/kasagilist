"use client";

import AnimeCard from "@/components/common/AnimeCard";
import { useGetAllAnime } from "@/hooks/useGetAllAnime";
import { useGetGenres } from "@/hooks/useGetAllGenres";
import { useAppSelector } from "@/lib/redux/hooks";
import { addToFavourites, removeFromFavourites } from "@/lib/redux/slice";
import {
  Center,
  Loader,
  MultiSelect,
  Skeleton,
  Text,
  Title,
} from "@mantine/core";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

// Would perform virtualization of the listing here, but virtualization for
// grids is messy and requires a lot of fidgeting with how the data is
// structured. Will skip doing that but I am aware in production environments,
// it is a requirement to be performant and virtualization of the listing is
// necessary to achieve that.
const AnimeList = () => {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const {
    data: response,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useGetAllAnime(selectedGenres.map((g) => Number(g)));
  const {
    data: genres,
    isLoading: isGenresLoading,
    isError: isGenresError,
  } = useGetGenres();

  const dispatch = useDispatch();
  const favourites = useAppSelector((state) => state.app.favourites);

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Intersection observer to trigger fetching next page
  useEffect(() => {
    if (!hasNextPage || !sentinelRef.current) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        fetchNextPage();
      }
    });

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  if (isError) {
    return (
      <Center mt="xl">
        <Text c="red">Failed to load anime list.</Text>
      </Center>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <Title order={1}>Top Anime</Title>
          <Text size="sm" c="dimmed">
            Browse by popularity or filter by genre
          </Text>
        </div>

        <MultiSelect
          label="Filter by genre"
          placeholder="Select genres..."
          data={genres.map((g) => ({
            value: g.mal_id.toString(),
            label: g.name,
          }))}
          value={selectedGenres}
          onChange={setSelectedGenres}
          searchable
          clearable
          className="sm:w-80"
        />
      </div>

      {/* Anime Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5 gap-4">
        {isLoading
          ? Array.from({ length: 18 }).map((_, idx) => (
              <Skeleton key={idx} className="aspect-2/3" />
            ))
          : response?.pages.map((group, i) => (
              <React.Fragment key={i}>
                {group.data.map((d, idx) => (
                  <AnimeCard
                    key={`${d.mal_id}-${idx}`}
                    id={d.mal_id}
                    imageMap={d.images}
                    score={d.score ?? 0}
                    title={d.title}
                    type={d.type}
                    year={d.year?.toString() ?? "????"}
                    isFavourited={favourites[d.mal_id] != null}
                    onHeartClicked={(value) => {
                      if (value) {
                        dispatch(addToFavourites(d));
                      } else {
                        dispatch(removeFromFavourites(d.mal_id));
                      }
                    }}
                  />
                ))}
              </React.Fragment>
            ))}
      </div>

      {/* Sentinel */}
      <div
        ref={sentinelRef}
        className="h-16 flex items-center justify-center mt-8"
      >
        {isFetchingNextPage && (
          <Center>
            <Loader color="blue" size="md" type="bars" />
          </Center>
        )}
        {!hasNextPage && !isLoading && (
          <Text c="dimmed" size="sm">
            You&apos;ve reached the end.
          </Text>
        )}
      </div>
    </div>
  );
};

export default AnimeList;
