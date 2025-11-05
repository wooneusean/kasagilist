// ---------------------------
// Shared Structures
// ---------------------------
export interface PaginatedResponse<T> {
  pagination: PaginationMetadata;
  data: T[];
}

export interface PaginationMetadata {
  last_visible_page: number;
  has_next_page: boolean;
  current_page: number;
  items: PaginationCountMetadata;
}

export interface PaginationCountMetadata {
  count: number;
  total: number;
  per_page: number;
}

export interface MyAnimeListEntry {
  mal_id: number;
  type: "anime" | "manga";
  name: string;
  url: string;
}

export interface Title {
  type: string;
  title: string;
}

export interface ImageVariant {
  image_url?: string;
  small_image_url?: string;
  medium_image_url?: string;
  large_image_url?: string;
  maximum_image_url?: string;
}

export interface AnimeImageMap {
  [extension: string]: ImageVariant;
}

export interface PropDate {
  day: number;
  month: number;
  year: number;
}

export interface DateRange {
  from: PropDate;
  to: PropDate;
  string: string;
}

// ---------------------------
// Base Media (shared between Anime & Manga)
// ---------------------------
export interface BaseMedia {
  mal_id: number;
  url: string;
  images: AnimeImageMap;
  approved: boolean;
  titles: Title[];
  title: string;
  title_english?: string;
  title_japanese?: string;
  title_synonyms: string[];
  type: string;
  status: string;
  score?: number;
  scored_by: number;
  rank: number;
  popularity: number;
  members: number;
  favorites: number;
  synopsis: string;
  background: string;
  genres: MyAnimeListEntry[];
  explicit_genres: MyAnimeListEntry[];
  themes: MyAnimeListEntry[];
  demographics: MyAnimeListEntry[];
}

// ---------------------------
// Anime Types
// ---------------------------
export interface Broadcast {
  day: string;
  time: string;
  timezone: string;
  string: string;
}

export interface Trailer {
  youtube_id: string;
  url: string;
  embed_url?: string;
  images: ImageVariant;
}

export interface Theme {
  openings: string[];
  endings: string[];
}

export interface Link {
  name: string;
  url: string;
}

export interface Anime extends BaseMedia {
  source: string;
  episodes: number;
  airing: boolean;
  aired: DateRange;
  duration: string;
  rating: string;
  season: string;
  year: number;
  broadcast: Broadcast;
  producers: MyAnimeListEntry[];
  licensors: MyAnimeListEntry[];
  studios: MyAnimeListEntry[];
  trailer: Trailer;
}

export interface Relation {
  relation: string;
  entry: MyAnimeListEntry[];
}

export interface AnimeFull extends Anime {
  relations: Relation[];
  theme: Theme;
  external: Link[];
  streaming: Link[];
}

// ---------------------------
// Manga Types
// ---------------------------
export interface Manga extends BaseMedia {
  chapters: number;
  volumes: number;
  publishing: boolean;
  published: DateRange;
  authors: MyAnimeListEntry[];
  serializations: MyAnimeListEntry[];
}

export interface MangaFull extends Manga {
  relations: Relation[];
  external: Link[];
}
