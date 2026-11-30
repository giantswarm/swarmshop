// The catalogue. Add, remove or change products here.
// `art` is an inline SVG drawn on the card's dark background; LOGO prints the
// official Giant Swarm logomark (logomark.svg) onto it.
const LOGO = (x, y, w) => `<image href="logomark.svg" x="${x}" y="${y}" width="${w}" height="${w * 0.894}"/>`;

window.PRODUCTS = [
  {
    id: "hoodie",
    name: "Swarm Hoodie",
    description: "Heavyweight hoodie for long on-call nights. Logomark on the chest.",
    price: 59.0,
    art: `<svg viewBox="0 0 120 120"><path d="M38 22c6 8 38 8 44 0l20 12 10 26-16 6-4-12v52H28V54l-4 12-16-6 10-26z" fill="#f0f7f9"/><path d="M48 22c2 10 22 10 24 0" fill="none" stroke="#002645" stroke-width="4"/>${LOGO(50, 48, 20)}<path d="M46 92h28" stroke="#002645" stroke-width="4" stroke-linecap="round"/></svg>`,
  },
  {
    id: "tshirt",
    name: "Cluster T-Shirt",
    description: "Soft organic cotton. Says \"kubectl get swag\" on the back.",
    price: 25.0,
    art: `<svg viewBox="0 0 120 120"><path d="M42 20h36l26 16-10 18-12-6v58H38V48l-12 6-10-18z" fill="#007CFF"/><path d="M50 20c2 8 18 8 20 0" fill="none" stroke="#002645" stroke-width="4"/>${LOGO(50, 50, 20)}</svg>`,
  },
  {
    id: "mug",
    name: "Pager Mug",
    description: "Holds enough coffee to survive an upgrade window.",
    price: 15.0,
    art: `<svg viewBox="0 0 120 120"><rect x="24" y="30" width="56" height="66" rx="8" fill="#f0f7f9"/><path d="M80 44h10a12 12 0 0 1 0 24H80" fill="none" stroke="#f0f7f9" stroke-width="8"/>${LOGO(38, 50, 28)}<path d="M40 20c0-6 6-6 6-12M54 20c0-6 6-6 6-12M68 20c0-6 6-6 6-12" fill="none" stroke="#727F8C" stroke-width="3" stroke-linecap="round"/></svg>`,
  },
  {
    id: "stickers",
    name: "Sticker Pack",
    description: "Ten die-cut stickers. Your laptop lid deserves this.",
    price: 6.0,
    art: `<svg viewBox="0 0 120 120"><rect x="14" y="18" width="44" height="44" rx="10" fill="#f0f7f9"/>${LOGO(22, 26, 28)}<circle cx="84" cy="44" r="22" fill="#007CFF"/>${LOGO(72, 34, 24)}<rect x="36" y="68" width="48" height="36" rx="18" fill="#f0f7f9"/><text x="60" y="91" text-anchor="middle" font-family="Roboto, sans-serif" font-size="11" font-weight="700" fill="#002645">k8s ♥</text></svg>`,
  },
  {
    id: "beanie",
    name: "Beanie",
    description: "Knitted, warm, and ready for the KubeCon hallway track.",
    price: 22.0,
    art: `<svg viewBox="0 0 120 120"><circle cx="60" cy="22" r="9" fill="#f65954"/><path d="M22 78c0-28 16-48 38-48s38 20 38 48z" fill="#f65954"/><path d="M36 30v44M60 30v44M84 34v40" stroke="#d94a46" stroke-width="3"/><rect x="18" y="74" width="84" height="20" rx="6" fill="#f0f7f9"/>${LOGO(53, 77, 14)}</svg>`,
  },
  {
    id: "tote",
    name: "Tote Bag",
    description: "Carries conference swag, groceries or a spare Raspberry Pi cluster.",
    price: 12.0,
    art: `<svg viewBox="0 0 120 120"><path d="M42 40V30a18 18 0 0 1 36 0v10" fill="none" stroke="#f0f7f9" stroke-width="6"/><rect x="26" y="40" width="68" height="62" rx="6" fill="#f0f7f9"/>${LOGO(44, 56, 32)}</svg>`,
  },
];
