import { AnimeImageMap, ImageVariant } from "@/interfaces/type";

export function getBestImageUrl(
  images: AnimeImageMap | null | undefined
): string {
  if (!images) return "/images/empty_preview.png";

  // Define format priority (webp preferred for smaller + modern browsers)
  const formatPriority = ["webp", "jpg", "jpeg", "png"];

  // Define size priority
  const sizePriority: (keyof ImageVariant)[] = [
    "maximum_image_url",
    "large_image_url",
    "medium_image_url",
    "small_image_url",
    "image_url",
  ];

  for (const format of formatPriority) {
    const imageSet = images[format];
    if (!imageSet) continue;

    for (const size of sizePriority) {
      const url = imageSet[size];
      if (url) return url;
    }
  }

  // If nothing matched, just return the first URL found
  for (const imageSet of Object.values(images)) {
    const fallbackUrl =
      imageSet.maximum_image_url ||
      imageSet.large_image_url ||
      imageSet.medium_image_url ||
      imageSet.small_image_url ||
      imageSet.image_url;
    if (fallbackUrl) return fallbackUrl;
  }

  return "/images/empty_preview.png";
}
