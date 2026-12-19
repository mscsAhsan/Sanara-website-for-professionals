// Responsive image: serves WebP variants (320/640/1024/1600w, generated
// alongside the original JPGs in public/images) via srcset, so browsers
// download only the size they need. The original JPG stays as the src
// fallback. Defaults: lazy loading + async decoding; pass loading="eager"
// and fetchPriority="high" for the hero image.
const WIDTHS = [320, 640, 1024, 1600];

export default function Img({ src, sizes, className, loading = "lazy", ...rest }) {
  const isLocal = typeof src === "string" && src.startsWith("/images/") && src.endsWith(".jpg");
  const base = isLocal ? src.slice(0, -4) : null;
  const srcSet = base ? WIDTHS.map((w) => `${base}-${w}.webp ${w}w`).join(", ") : undefined;
  // Avatars and thumbnails render tiny; tell the browser so it picks 320w.
  const isThumb = className && /(^|\s)(avatar|doc)(\s|$)/.test(className);
  const finalSizes =
    sizes || (isThumb ? "96px" : "(max-width: 620px) 92vw, (max-width: 1080px) 46vw, 440px");
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? finalSizes : undefined}
      className={className}
      loading={loading}
      decoding="async"
      {...rest}
    />
  );
}
