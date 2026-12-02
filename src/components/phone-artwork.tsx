import type { ArtworkPalette } from '@/lib/products';

type PhoneArtworkProps = {
  name: string;
  palette: ArtworkPalette;
};

const paletteStyles: Record<
  ArtworkPalette,
  { backdrop: string; screen: string; detail: string }
> = {
  mint: {
    backdrop: 'bg-primary/10',
    screen: 'fill-primary',
    detail: 'fill-secondary',
  },
  sunrise: {
    backdrop: 'bg-accent/10',
    screen: 'fill-accent',
    detail: 'fill-secondary',
  },
  ocean: {
    backdrop: 'bg-secondary/20',
    screen: 'fill-secondary',
    detail: 'fill-primary',
  },
  graphite: {
    backdrop: 'bg-muted',
    screen: 'fill-foreground',
    detail: 'fill-primary',
  },
};

export function PhoneArtwork({ name, palette }: PhoneArtworkProps) {
  const colors = paletteStyles[palette];

  return (
    <div
      aria-label={`${name} phone illustration`}
      className={`rounded-control flex aspect-[4/3] items-center justify-center overflow-hidden ${colors.backdrop}`}
      role="img"
    >
      <svg
        aria-hidden="true"
        className="h-full max-h-56 w-auto drop-shadow-lg"
        focusable="false"
        viewBox="0 0 210 300"
      >
        <rect
          className="fill-foreground"
          height="284"
          rx="31"
          width="160"
          x="25"
          y="8"
        />
        <rect
          className="fill-card"
          height="270"
          rx="25"
          width="146"
          x="32"
          y="15"
        />
        <rect
          className={colors.screen}
          height="256"
          rx="20"
          width="132"
          x="39"
          y="22"
        />
        <path
          className={colors.detail}
          d="M39 173c31-40 66-28 132-90v195H39z"
          opacity="0.76"
        />
        <circle className="fill-card/35" cx="83" cy="106" r="45" />
        <circle className="fill-card/25" cx="131" cy="147" r="28" />
        <rect
          className="fill-foreground/80"
          height="7"
          rx="4"
          width="38"
          x="86"
          y="30"
        />
      </svg>
    </div>
  );
}
