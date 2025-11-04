"use client";

import AnimeCard from "@/components/common/AnimeCard";
import { useAppSelector } from "@/lib/redux/hooks";
import { addToFavourites, removeFromFavourites } from "@/lib/redux/slice";
import { Center, Text, Title } from "@mantine/core";
import { useDispatch } from "react-redux";

const Favourites = () => {
  const favourites = useAppSelector((state) => state.app.favourites);
  const dispatch = useDispatch();

  return (
    <>
      <Title order={1} mb={16}>
        Your Favourites
      </Title>

      {Object.keys(favourites).length === 0 ? (
        <Center>
          <Text c="dimmed" size="sm">
            You have no favourites.
          </Text>
        </Center>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5 gap-4">
          {Object.values(favourites).map((d) => (
            <AnimeCard
              key={d.mal_id}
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
        </div>
      )}
    </>
  );
};

export default Favourites;
