import Image from "next/image";
import { images } from "@/data/images";
import { site } from "@/data/site";

type BrandLogoProps = {
  size?: "nav" | "footer" | "hero" | "inline";
  /** light = white/light surfaces; dark = navy/dark surfaces */
  surface?: "light" | "dark";
  className?: string;
  priority?: boolean;
};

const sizes = {
  nav: {
    src: images.logos.withTitle,
    width: 320,
    height: 96,
    className: "h-12 w-auto max-w-[14rem] sm:h-14 sm:max-w-[17rem] lg:h-[3.75rem] lg:max-w-[19rem]",
  },
  footer: {
    src: images.logos.iconOnly,
    width: 64,
    height: 64,
    className: "h-12 w-auto sm:h-14",
  },
  hero: {
    src: images.logos.withTitle,
    width: 340,
    height: 100,
    className: "h-14 w-auto sm:h-16",
  },
  inline: {
    src: images.logos.withTitle,
    width: 200,
    height: 60,
    className: "h-9 w-auto max-w-[11rem] sm:h-10 sm:max-w-[12rem]",
  },
} as const;

export function BrandLogo({
  size = "nav",
  surface = "light",
  className = "",
  priority = false,
}: BrandLogoProps) {
  const config = sizes[size];
  const src =
    surface === "dark" && size !== "footer"
      ? images.logos.iconOnly
      : config.src;

  return (
    <Image
      src={src}
      alt={site.shortName}
      width={config.width}
      height={config.height}
      priority={priority}
      className={`${config.className} object-contain object-left ${className}`}
    />
  );
}
