/**
 * Real zone photography (copied from the TAIF AURA asset pack, resized to 1920px).
 * Each zone has three shots: `-1` is the cover, `-2` / `-3` are gallery views.
 * Keys follow the order of ZONES_LIST in taifAuraContent.ts.
 */
const files = import.meta.glob<string>('../assets/zones/*.jpg', {
  eager: true,
  import: 'default',
});

export const ZONE_IMAGE_KEYS = [
  'main-stage',
  'fnb-district',
  'aura-shops',
  'refresh-bar',
  'aura-lodges',
  'guest-services',
  'vip-lounge',
  'hidden-lake',
  'cinema-zone',
  'aura-yard',
  'water-park',
] as const;

export type ZoneImageKey = (typeof ZONE_IMAGE_KEYS)[number];

export function zoneImage(key: ZoneImageKey, shot: 1 | 2 | 3): string {
  const url = files[`../assets/zones/${key}-${shot}.jpg`];
  if (!url) throw new Error(`Missing zone image: ${key}-${shot}.jpg`);
  return url;
}
