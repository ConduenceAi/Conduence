export const heroBgSrc = "/images/hero_bg.webp";
export const heroCloudsSrc = {
  src: "/images/hero-section.png",
};
export const logoWhiteSrc = "/images/conduence-logo-white.png";
/** 800px-wide copy of the 2400px mark; the nav shows it at ~187 CSS px. */
export const logoBlackSrc = "/images/conduence-logo-black-800.png";

export const pillarGraphSrc = { url: "/images/pillar-graph.png" };
export const pillarMindSrc = { url: "/images/pillar-mind.png" };
export const pillarFlowSrc = { url: "/images/pillar-flow.png" };

/*
 * Feature images are WebP at 1536px (`name.webp`) with a 768px copy
 * (`name-768.webp`) for phones. `featureImageSrcSet` builds the srcset.
 * The PNG/JPG originals stay in public/images as the editable sources.
 */
export const featGraphSrc = "/images/pillar-graph.webp";
export const featBrainstormSrc = "/images/feat-brainstorm.webp";
export const featPaperSrc = "/images/feat-paper.webp";
export const featObservabilitySrc = "/images/feat-trace.webp";
export const featCanvasSrc = "/images/feat-canvas.webp";
export const featMindSrc = "/images/feat-mind.jpg";
export const featExploreSrc = "/images/feat-explore.webp";
export const featConnectorsSrc = "/images/feat-connectors.webp";
export const featByosSrc = "/images/feat-byos.jpg";
export const agentsOrbSrc = "/images/agents-orb.png";

export function featureImageSrcSet(src: string): string | undefined {
  if (!src.endsWith(".webp")) return undefined;
  return `${src.replace(/\.webp$/, "-768.webp")} 768w, ${src} 1536w`;
}
