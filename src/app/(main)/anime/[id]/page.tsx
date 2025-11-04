"use client";

import { useGetAnime } from "@/hooks/useGetAnime";
import { useAppSelector } from "@/lib/redux/hooks";
import { addToFavourites, removeFromFavourites } from "@/lib/redux/slice";
import { getBestImageUrl } from "@/utils/anime";
import {
  Anchor,
  Badge,
  Button,
  Center,
  Container,
  Divider,
  Group,
  Loader,
  Image as MantineImage,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import {
  IconBuildingSkyscraper,
  IconCalendar,
  IconCategory,
  IconClockHour4,
  IconExternalLink,
  IconHeart,
  IconHeartFilled,
  IconHierarchy,
  IconMovie,
  IconPlayerPlayFilled,
  IconStarFilled,
  IconTrophy,
  IconUsers,
  IconVideo,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import { useDispatch } from "react-redux";

export default function AnimeDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const favourites = useAppSelector((state) => state.app.favourites);

  const { data, isLoading, isError } = useGetAnime(Number(id));

  if (isLoading)
    return (
      <Center mt="xl">
        <Loader color="blue" size="lg" />
      </Center>
    );

  if (isError || !data)
    return (
      <Center mt="xl">
        <Text c="red">Failed to load anime details.</Text>
      </Center>
    );

  const isFavourited = favourites[data.mal_id] != null;

  const toggleFavourite = () => {
    if (isFavourited) dispatch(removeFromFavourites(data.mal_id));
    else dispatch(addToFavourites(data));
  };

  return (
    <Container size="lg" py="xl">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {/* ===== UPPER SECTION ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Poster */}
          <Paper
            shadow="md"
            radius="md"
            withBorder
            style={{ flex: "0 0 300px", overflow: "hidden" }}
          >
            <MantineImage
              src={getBestImageUrl(data.images)}
              alt={data.title}
              fit="cover"
              height={450}
            />
          </Paper>

          {/* Main Info */}
          <Stack gap="xs" style={{ flex: 1 }}>
            <Group justify="space-between" align="start">
              <div>
                <Title order={2}>{data.title}</Title>
                {data.title_japanese && (
                  <Text size="sm" c="dimmed">
                    {data.title_japanese}
                  </Text>
                )}
                <Group gap="xs" mt="xs" wrap="wrap">
                  {data.type && (
                    <Badge
                      color="blue"
                      leftSection={<IconCategory size={14} />}
                    >
                      {data.type}
                    </Badge>
                  )}
                  {data.year && (
                    <Badge
                      color="gray"
                      leftSection={<IconCalendar size={14} />}
                    >
                      {data.year}
                    </Badge>
                  )}
                  {data.duration && (
                    <Badge
                      color="teal"
                      leftSection={<IconClockHour4 size={14} />}
                    >
                      {data.duration}
                    </Badge>
                  )}
                  {data.rating && <Badge color="pink">{data.rating}</Badge>}
                </Group>
              </div>

              <motion.button
                onClick={toggleFavourite}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.1 }}
                style={{ width: "fit-content" }}
              >
                {isFavourited ? (
                  <IconHeartFilled size={32} className="text-red-500" />
                ) : (
                  <IconHeart
                    size={32}
                    className="text-gray-400 hover:text-red-400 transition-colors"
                  />
                )}
              </motion.button>
            </Group>

            {/* Ratings + Stats */}
            <Group mt="sm" gap="md" wrap="wrap">
              {data.score && (
                <Group gap={4}>
                  <IconStarFilled color="gold" size={20} />
                  <Text fw={500}>{data.score.toFixed(1)}</Text>
                  <Text size="xs" c="dimmed">
                    ({data.scored_by.toLocaleString()} users)
                  </Text>
                </Group>
              )}
              {data.rank && (
                <Group gap={4}>
                  <IconTrophy size={18} color="#eab308" />
                  <Text fw={500}>Rank #{data.rank}</Text>
                </Group>
              )}
              {data.popularity && (
                <Group gap={4}>
                  <IconUsers size={18} color="#22c55e" />
                  <Text fw={500}>Popularity #{data.popularity}</Text>
                </Group>
              )}
            </Group>

            <Divider my="sm" />

            {/* Synopsis */}
            {data.synopsis && (
              <Text size="sm" lh={1.6} maw={800}>
                {data.synopsis}
              </Text>
            )}

            {data.background && (
              <Text size="sm" lh={1.6} maw={800} mt="xs" c="dimmed">
                {data.background}
              </Text>
            )}

            <Divider my="sm" />

            {/* Genres, Themes, Demographics */}
            <Group gap="xs" wrap="wrap">
              {data.genres.map((g) => (
                <Badge key={`genre-${g.mal_id}`} color="grape" variant="light">
                  {g.name}
                </Badge>
              ))}
              {data.themes.map((t) => (
                <Badge key={`theme-${t.mal_id}`} color="yellow" variant="light">
                  {t.name}
                </Badge>
              ))}
              {data.demographics.map((d) => (
                <Badge key={`demo-${d.mal_id}`} color="cyan" variant="light">
                  {d.name}
                </Badge>
              ))}
            </Group>

            <Divider my="sm" />

            {/* Additional Info */}
            <Stack gap={6}>
              {data.source && (
                <Group gap={6}>
                  <IconMovie size={16} />
                  <Text size="sm">
                    <b>Source:</b> {data.source}
                  </Text>
                </Group>
              )}
              {data.status && (
                <Group gap={6}>
                  <IconClockHour4 size={16} />
                  <Text size="sm">
                    <b>Status:</b> {data.status}
                  </Text>
                </Group>
              )}
              {data.broadcast?.string && (
                <Group gap={6}>
                  <IconCalendar size={16} />
                  <Text size="sm">
                    <b>Broadcast:</b> {data.broadcast.string}
                  </Text>
                </Group>
              )}
              {data.studios?.length > 0 && (
                <Group gap={6} align="start">
                  <IconBuildingSkyscraper size={16} />
                  <Text size="sm">
                    <b>Studios:</b> {data.studios.map((s) => s.name).join(", ")}
                  </Text>
                </Group>
              )}
              {data.producers?.length > 0 && (
                <Group gap={6} align="start">
                  <IconBuildingSkyscraper size={16} />
                  <Text size="sm">
                    <b>Producers:</b>{" "}
                    {data.producers.map((p) => p.name).join(", ")}
                  </Text>
                </Group>
              )}
            </Stack>
          </Stack>
        </div>

        {data.trailer && (data.trailer.embed_url || data.trailer.url) && (
          <div className="mt-8 w-full items-center">
            {data.trailer.embed_url ? (
              <Paper
                shadow="sm"
                radius="md"
                withBorder
                style={{
                  aspectRatio: "16 / 9",
                  overflow: "hidden",
                }}
              >
                <iframe
                  src={data.trailer.embed_url}
                  title={`${data.title} Trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  width="100%"
                  height="100%"
                  style={{ border: "none" }}
                />
              </Paper>
            ) : (
              <Button
                component="a"
                href={data.trailer.url}
                target="_blank"
                leftSection={<IconPlayerPlayFilled size={16} />}
                color="red"
                mt="md"
              >
                Watch Trailer
              </Button>
            )}
          </div>
        )}

        {/* ===== LOWER SECTION ===== */}
        <Divider my="xl" label="Related & External" labelPosition="center" />

        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" mt="md">
          {/* External Links */}
          <Paper withBorder radius="md" p="md" shadow="sm">
            <Title order={4} mb="sm">
              <Group gap={8}>
                <IconExternalLink size={18} />
                External Links
              </Group>
            </Title>
            {data.external.length > 0 ? (
              <Stack gap={4}>
                {data.external.map((e) => (
                  <Anchor
                    key={e.url}
                    href={e.url}
                    target="_blank"
                    underline="hover"
                    c="blue"
                  >
                    {e.name}
                  </Anchor>
                ))}
              </Stack>
            ) : (
              <Text size="sm" c="dimmed">
                No external links available.
              </Text>
            )}
          </Paper>

          {/* Streaming Links */}
          <Paper withBorder radius="md" p="md" shadow="sm">
            <Title order={4} mb="sm">
              <Group gap={8}>
                <IconVideo size={18} />
                Streaming
              </Group>
            </Title>
            {data.streaming.length > 0 ? (
              <Stack gap={4}>
                {data.streaming.map((s) => (
                  <Anchor
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    underline="hover"
                    c="blue"
                  >
                    {s.name}
                  </Anchor>
                ))}
              </Stack>
            ) : (
              <Text size="sm" c="dimmed">
                No streaming links found.
              </Text>
            )}
          </Paper>
        </SimpleGrid>

        {/* Relations */}
        {data.relations?.length > 0 && (
          <Paper withBorder radius="md" p="md" shadow="sm" mt="lg">
            <Title order={4} mb="sm">
              <Group gap={8}>
                <IconHierarchy size={18} />
                Related Anime
              </Group>
            </Title>
            <Stack gap="xs">
              {data.relations.map((rel) => (
                <div key={rel.relation}>
                  <Text fw={500}>{rel.relation}</Text>
                  <Group gap="xs" wrap="wrap" mt={4}>
                    {rel.entry.map((entry) => (
                      <Tooltip key={entry.mal_id} label={entry.name} withArrow>
                        <Anchor
                          href={entry.url}
                          target="_blank"
                          underline="hover"
                          size="sm"
                        >
                          {entry.name}
                        </Anchor>
                      </Tooltip>
                    ))}
                  </Group>
                </div>
              ))}
            </Stack>
          </Paper>
        )}
      </motion.div>
    </Container>
  );
}
