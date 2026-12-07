// Generated responsive image helper: real widths of the source files and the
// downscaled variants sitting next to them in public/images.
const META: Record<string, [number, number[]]> = {
  'images/baba.webp': [1333, [640, 1024]],
  'images/baklava.webp': [1200, [640, 1024]],
  'images/brass.webp': [1400, [640, 1024]],
  'images/chef.webp': [1400, [640, 1024]],
  'images/coffee.webp': [1200, [640, 1024]],
  'images/dates.webp': [1200, [640, 1024]],
  'images/door.webp': [1200, [640, 1024]],
  'images/family.webp': [1600, [640, 1024]],
  'images/fattoush.webp': [1200, [640, 1024]],
  'images/gathering.webp': [1600, [640, 1024]],
  'images/hero.webp': [2000, [640, 1024]],
  'images/hummus.webp': [1200, [640, 1024]],
  'images/interior.webp': [1600, [640, 1024]],
  'images/jallab.webp': [1200, [640, 1024]],
  'images/juice.webp': [1200, [640, 1024]],
  'images/kabsa.webp': [1200, [640, 1024]],
  'images/kebab.webp': [1200, [640, 1024]],
  'images/kofta.webp': [1200, [640, 1024]],
  'images/kunafa.webp': [1024, [640]],
  'images/kunafa2.webp': [2000, [640, 1024]],
  'images/lantern.webp': [1400, [640, 1024]],
  'images/manakish.webp': [1200, [640, 1024]],
  'images/mandi.webp': [1200, [640, 1024]],
  'images/mezze.webp': [1400, [640, 1024]],
  'images/molokhia.webp': [1200, [640, 1024]],
  'images/oven.webp': [1400, [640, 1024]],
  'images/pita.webp': [1200, [640, 1024]],
  'images/platter.webp': [1400, [640, 1024]],
  'images/pottery.webp': [1200, [640, 1024]],
  'images/restaurant.webp': [1400, [640, 1024]],
  'images/shared.webp': [1400, [640, 1024]],
  'images/spices.webp': [1200, [640, 1024]],
  'images/sweets.webp': [1400, [640, 1024]],
  'images/table.webp': [1600, [640, 1024]],
  'images/table2.webp': [1600, [640, 1024]],
  'images/tawook.webp': [1200, [640, 1024]],
  'images/tea.webp': [1200, [640, 1024]],
  'images/ummali.webp': [2000, [640, 1024]],
  'images/zaatar.webp': [1200, [640, 1024]],
};

export function srcSet(src: string): string | undefined {
  const m = META[src];
  if (!m) return undefined;
  const base = src.replace(/\.webp$/, '');
  const parts = m[1].map((w) => `${base}-${w}.webp ${w}w`);
  parts.push(`${src} ${m[0]}w`);
  return parts.join(', ');
}
