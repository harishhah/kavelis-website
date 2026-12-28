/**
 * Intrinsic sizes of the optimised WebP images in /public (generated alongside
 * them). Each original has `name.webp` (≤1600px wide) and, when wider than
 * 800px, `name-800.webp` for small screens. Used by <Picture> to emit srcset
 * and explicit dimensions so images never cause layout shift.
 */
export const imageSizes: Record<string, { width: number; height: number }> = {
  '/team/haris-shah.png': { width: 682, height: 693 },
  '/team/sohaib-khan.png': { width: 1199, height: 1312 },
  '/team/ihtesham-ulhaq.png': { width: 742, height: 639 },
  '/CEO.jpg': { width: 1248, height: 832 },
  '/fleet-cost-maintenance.png': { width: 652, height: 445 },
  '/halal-world-depot.png': { width: 1257, height: 581 },
  '/inkline-apparel.png': { width: 1261, height: 577 },
  '/sales-overview.png': { width: 1170, height: 661 },
  '/show-tote.png': { width: 1267, height: 585 },
  '/skinnydipped.png': { width: 1261, height: 580 },
}
