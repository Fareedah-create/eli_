import { forwardRef } from "react";
import type { CSSProperties } from "react";

export type StickerConfig = {
  key: string;
  src: string;
  x: number;
  y: number;
  r: number;
  w: number;
};

type StickerProps = {
  config: StickerConfig;
  index: number;
};

const Sticker = forwardRef<HTMLImageElement, StickerProps>(function Sticker(
  { config, index },
  ref,
) {
  const style = {
    "--x": config.x,
    "--y": config.y,
    "--r": config.r,
    "--w": config.w,
    "--i": index + 1,
  } as CSSProperties;

  return (
    <img
      ref={ref}
      className="sticker"
      style={style}
      src={config.src}
      alt=""
      draggable={false}
    />
  );
});

export default Sticker;
