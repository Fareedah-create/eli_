import PhotoPlaceholder from "./PhotoPlaceholder";
import { getCategory, type GalleryItem } from "@/lib/gallery";

type GalleryMediaProps = {
  item: GalleryItem;
  className?: string;
};

// Shows the real photo when `src` is set, otherwise a placeholder tile
// coloured by the item's category.
export default function GalleryMedia({ item, className = "" }: GalleryMediaProps) {
  const category = getCategory(item.category);

  if (item.src) {
    return (
      <img
        className={className}
        src={item.src}
        alt={item.alt || item.title}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <PhotoPlaceholder
      className={className}
      label={category.label}
      color={category.color}
      onColor={category.onColor}
    />
  );
}
