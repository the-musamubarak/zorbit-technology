import sizes from "@/data/image-sizes.json";

type Props = { src: string; alt: string; className?: string; eager?: boolean };

/** Local image with its real dimensions, so the page does not jump while it loads. */
export function Img({ src, alt, className, eager }: Props) {
  const size = (sizes as Record<string, number[]>)[src];
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={size?.[0]}
      height={size?.[1]}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
