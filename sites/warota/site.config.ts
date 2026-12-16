export const siteConfig = {
  siteName: 'Warota Guide',
  domain: 'warota.wiki',
  url: 'https://warota.wiki',
  gameTitle: 'Warota',
  fullTitle: "Warota: I Live Next to The Demon King's Castle LOL",
  steamAppId: 2860490,
  steamUrl: 'https://store.steampowered.com/app/2860490/Warota_I_Live_Next_to_The_Demon_Kings_Castle_LOL/',
  demoUrl: 'https://store.steampowered.com/app/5214670/',
  officialUrl: 'https://one-or-eight.co.jp/WRT/',
  supportEmail: 'contact@warota.wiki',
  social: [
    { href: 'https://dropcodex.com/warota/', label: 'DropCodex Hub' },
    { href: 'https://one-or-eight.co.jp/WRT/', label: 'Official site' },
    { href: 'https://x.com/EarthWarsJP', label: 'X' },
    { href: 'https://discord.gg/M2WjEGP3sd', label: 'Discord' },
  ],
  developer: 'One or Eight, Team EARTHWARS',
  publisher: 'One or Eight',
  tagline: 'Patch-verified English database & material calculator for Warota (Ver.0.3.11.2).',
  locale: 'en',
  themeColor: '#161022',
  contentRoot: 'warota',
  homeTitle: "Warota Wiki & Calculator (Ver.0.3.11.2) — All 26 Job Hats, Village Recipes & Bosses",
  homeDescription:
    "Updated for Warota Ver.0.3.11.2: search all 26 Job Hat crafting recipes, 35+ village facilities, 44 Goddess Blessings, 7 Boss HP/ATK stats, and plan Mana Silk costs with our free interactive calculator.",
  analytics: {
    gaId: 'G-V21R6C5BSQ',
  },
  art: {
    hero: '/images/official/steam/capsule-616x353.jpg',
    heroAlt:
      "Official Steam capsule for Warota: I Live Next to The Demon King's Castle LOL, showing the Idol Demon King and village characters",
    header: '/images/official/steam/header.jpg',
    headerAlt:
      "Official Steam header for Warota: I Live Next to The Demon King's Castle LOL",
    ogImage: '/images/official/steam/capsule-616x353.jpg',
  },
  ads: {
    network: 'none' as const,
    format: 'native-banner' as const,
  },
  disclaimer:
    "warota.wiki is an independent fan-operated utility and database for Warota: I Live Next to The Demon King's Castle LOL. It is not affiliated with, endorsed by, or sponsored by One or Eight, Team EARTHWARS, Valve, or Steam. All item IDs, recipes, and enemy stats are verified against live Early Access builds and official Steam patch notes.",
  nav: [
    { href: '/hats', label: 'Hats (26)' },
    { href: '/village', label: 'Village' },
    { href: '/bosses', label: 'Bosses' },
    { href: '/calculator', label: 'Calculator' },
  ],
  moreNav: [
    { href: '/guide', label: 'Guide & Blessings' },
    { href: '/demon-king', label: 'Demon King Live' },
    { href: '/about', label: 'About' },
    { href: '/privacy', label: 'Privacy' },
  ],
  footerNav: [
    { href: '/hats', label: 'Hats (26)' },
    { href: '/village', label: 'Village' },
    { href: '/bosses', label: 'Bosses' },
    { href: '/calculator', label: 'Calculator' },
    { href: '/guide', label: 'Guide' },
    { href: '/demon-king', label: 'Demon King' },
    { href: '/about', label: 'About' },
    { href: '/privacy', label: 'Privacy' },
  ],
  version: {
    label: 'Ver.0.3.11.2 Verified',
    detail:
      'Verified against live Steam Early Access ($24.99) builds and official Steam patch notes. Latest Steam patch checked: Ver.0.3.11.2 (Dec 2026 — fixes farmer work freezes, optimizes farmer/rancher pathfinding, updates plant data structure, and fixes live-event revive bug; follows Ver.0.3.8.2 Guard Shed & Shed Lover update with no hat recipe or boss stat changes).',
  },
  databases: [
    {
      href: 'https://dropcodex.com/warota/',
      label: 'DropCodex Warota Workbench',
    },
    {
      href: 'https://store.steampowered.com/app/2860490/Warota_I_Live_Next_to_The_Demon_Kings_Castle_LOL/',
      label: 'Steam store ($24.99 EA)',
    },
    {
      href: 'https://store.steampowered.com/app/5214670/',
      label: 'Free Steam Demo',
    },
  ],
} as const;

export type NavItem = { href: string; label: string };
