/**
 * Production footage — short muted loops, H.264, each with a WebP poster frame
 * of the same name. productionLine and cutting are cut from our own factory film
 * (sewing floor; automatic spreading machine), embroidery from our own
 * embroidery-floor footage; the rest is free Pexels stock material.
 */
export type VideoKey = "cutting" | "sewing" | "sewingDetail" | "productionLine" | "embroidery" | "embroideryCloseup" | "fabric" | "knitting";

export const videos: Record<VideoKey, { src: string; poster: string }> = {
  cutting: { src: "/videos/cutting.mp4?v=2", poster: "/videos/cutting.webp?v=2" },
  sewing: { src: "/videos/sewing.mp4", poster: "/videos/sewing.webp" },
  sewingDetail: { src: "/videos/sewing-detail.mp4", poster: "/videos/sewing-detail.webp" },
  productionLine: { src: "/videos/production-line.mp4?v=2", poster: "/videos/production-line.webp?v=2" },
  embroidery: { src: "/videos/embroidery.mp4?v=2", poster: "/videos/embroidery.webp?v=2" },
  embroideryCloseup: { src: "/videos/embroidery-closeup.mp4", poster: "/videos/embroidery-closeup.webp" },
  fabric: { src: "/videos/fabric.mp4?v=2", poster: "/videos/fabric.webp?v=2" },
  knitting: { src: "/videos/knitting.mp4", poster: "/videos/knitting.webp" },
};
