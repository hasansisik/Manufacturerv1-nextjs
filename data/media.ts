/**
 * Production footage (Pexels, free licence) — short muted loops, 1280px H.264,
 * each with a WebP poster frame of the same name. Machine-focused stock
 * material: replace with your own factory footage when available.
 */
export type VideoKey = "cutting" | "sewing" | "sewingDetail" | "productionLine" | "embroidery" | "embroideryCloseup" | "fabric" | "knitting";

export const videos: Record<VideoKey, { src: string; poster: string }> = {
  cutting: { src: "/videos/cutting.mp4", poster: "/videos/cutting.webp" },
  sewing: { src: "/videos/sewing.mp4", poster: "/videos/sewing.webp" },
  sewingDetail: { src: "/videos/sewing-detail.mp4", poster: "/videos/sewing-detail.webp" },
  productionLine: { src: "/videos/production-line.mp4", poster: "/videos/production-line.webp" },
  embroidery: { src: "/videos/embroidery.mp4", poster: "/videos/embroidery.webp" },
  embroideryCloseup: { src: "/videos/embroidery-closeup.mp4", poster: "/videos/embroidery-closeup.webp" },
  fabric: { src: "/videos/fabric.mp4", poster: "/videos/fabric.webp" },
  knitting: { src: "/videos/knitting.mp4", poster: "/videos/knitting.webp" },
};
