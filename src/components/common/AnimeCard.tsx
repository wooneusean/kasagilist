"use client";

import { AnimeImageMap } from "@/interfaces/type";
import { getBestImageUrl } from "@/utils/anime";
import {
  IconHeart,
  IconHeartFilled,
  IconStarFilled,
} from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Props = {
  id: number;
  title: string;
  score: number;
  imageMap: AnimeImageMap;
  year?: string;
  type?: string;
  isFavourited?: boolean;
  onHeartClicked?: (value: boolean) => void;
};

export default function AnimeCard({
  id,
  title,
  score,
  imageMap,
  year,
  type,
  isFavourited = false,
  onHeartClicked,
}: Props) {
  const [favourited, setFavourited] = useState(isFavourited);

  const toggleFavourite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavourited((prev) => !prev);

    // At this point, favourited has not yet been updated, so it is safe to do this.
    onHeartClicked?.(!favourited);
  };

  return (
    <Link
      href={`/anime/${id}`}
      className="group flex flex-col rounded-xl"
      role="figure"
      aria-label={`Anime: ${title}`}
    >
      {/* Image Section */}
      <div className="relative aspect-2/3 w-full transition-transform hover:scale-[1.02]">
        <Image
          src={getBestImageUrl(imageMap) ?? ""}
          alt={title}
          fill
          className="object-cover rounded-xl shadow-md"
          sizes="(max-width: 768px) 100vw, 256px"
          priority
        />

        {/* Favourite Button */}
        <button
          onClick={toggleFavourite}
          className="absolute top-2 right-2 rounded-full bg-black/60 p-2 hover:bg-black/80 transition-colors"
          aria-label={
            favourited ? "Remove from favourites" : "Add to favourites"
          }
        >
          <AnimatePresence mode="wait" initial={false}>
            {favourited ? (
              <motion.div
                key="filled"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1.15, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              >
                <IconHeartFilled size={24} className="text-red-500" />
              </motion.div>
            ) : (
              <motion.div
                key="outline"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.12, ease: "easeOut" }}
              >
                <IconHeart size={24} className="text-gray-200" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Text Section */}
      <div className="flex flex-col justify-between h-full gap-1 p-3 text-white">
        <div className="flex items-start justify-between">
          <h3 className="text-base font-bold line-clamp-3 pr-2">{title}</h3>
          <div className="flex items-center gap-1 text-sm text-yellow-400 shrink-0">
            <IconStarFilled size={14} />
            <span>{score.toFixed(1)}</span>
          </div>
        </div>

        <p className="text-xs text-gray-400">
          {[type, year].filter(Boolean).join(" • ")}
        </p>
      </div>
    </Link>
  );
}
