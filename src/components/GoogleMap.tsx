import { site } from "@/data/site";

type GoogleMapProps = {
  className?: string;
  title?: string;
};

export function GoogleMap({
  className = "aspect-[16/10] w-full min-h-[16rem] sm:min-h-[20rem]",
  title = "Dhirendra Outdoor Media office location on Google Maps",
}: GoogleMapProps) {
  return (
    <iframe
      title={title}
      src={site.mapsEmbedUrl}
      className={`border-0 ${className}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
