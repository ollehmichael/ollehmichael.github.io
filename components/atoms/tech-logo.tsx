import Image, { type StaticImageData } from 'next/image';

interface TechLogoProps {
  /** The technology's display name; its first two letters stand in when there is no logo. */
  name: string;
  image: StaticImageData | null;
  /** Edge of the square tile, in pixels. */
  size?: number;
  className?: string;
}

/** A technology's logo on a small tile, or a two-letter tile when the site holds no logo for it. */
export default function TechLogo({
  name,
  image,
  size = 22,
  className = '',
}: TechLogoProps) {
  const tile =
    `bg-bg grid shrink-0 place-items-center rounded-md ${className}`.trim();
  if (!image) {
    return (
      <span
        className={`${tile} text-muted font-mono text-[9.5px] font-semibold`}
        style={{ width: size, height: size }}
        aria-hidden="true"
        data-initials={name.slice(0, 2)}
      >
        {name.slice(0, 2)}
      </span>
    );
  }
  const mark = Math.round(size * 0.68);
  return (
    <span
      className={tile}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image
        src={image}
        alt=""
        width={mark}
        height={mark}
        className="object-contain"
      />
    </span>
  );
}
