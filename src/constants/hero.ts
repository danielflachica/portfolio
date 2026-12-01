const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.06'/%3E%3C/svg%3E\")";

export const heroGradient = (
  size: string,
  at: string,
  inner: string,
  outer: string,
) =>
  `${NOISE}, radial-gradient(ellipse ${size} at ${at}, {colors.surfaceTonal.${inner}} 0, {colors.surfaceTonal.${outer}} 60%, transparent 100%)`;
