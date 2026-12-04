/**
 * Single source of truth for all business content.
 * Official details below were supplied by Asiri Weda Medura — do not change them
 * without confirmation from the centre.
 */

export const siteUrl = (() => {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  // Provided automatically by Vercel — no manual env var needed.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
})();

export const business = {
  nameSi: "ආසිරි වෙද මැදුර",
  nameEn: "Asiri Weda Medura",
  taglineEn: "Ayurvedic Medical Centre",
  locationSi: "කනදරාව, මැදවච්චිය",
  locationEn: "Kanadarawa, Medawachchiya, Sri Lanka",
  descriptionSi:
    "ආසිරි වෙද මැදුර, කනදරාව, මැදවච්චිය. සාම්ප්‍රදායික ආයුර්වේද වෛද්‍ය ප්‍රතිකාර සහ සුවතා සේවාවන්.",
};

export const doctor = {
  nameSi: "වෛද්‍ය චන්ද්‍රලාල් ඉලේසිංහ",
  qualificationSi: "ඩී.එස්.ඒ.එම්.එස් (ගෞරව)",
  registrationSi: "ලි.ප.අංක 10165",
  /**
   * PLACEHOLDER — set to e.g. "/assets/doctor/dr-chandralal-ilesinghe.webp"
   * (portrait, ~1200×1500) once the real photograph is supplied.
   */
  photo: null as string | null,
};

export type Phone = { display: string; tel: string; whatsapp: string };

export const phones: Phone[] = [
  { display: "071 220 5648", tel: "0712205648", whatsapp: "94712205648" },
  { display: "078 615 0119", tel: "0786150119", whatsapp: "94786150119" },
  { display: "076 615 0119", tel: "0766150119", whatsapp: "94766150119" },
];

export const primaryPhone = phones[0];

export const telHref = (p: Phone) => `tel:${p.tel}`;
export const waHref = (p: Phone) => `https://wa.me/${p.whatsapp}`;

/** Location search only — exact coordinates not yet verified. */
export const mapQuery = "Kanadarawa, Medawachchiya, Sri Lanka";
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=13&output=embed`;

export const navItems = [
  { id: "home", si: "මුල් පිටුව", en: "Home" },
  { id: "about", si: "අප ගැන", en: "About Us" },
  { id: "treatments", si: "ප්‍රතිකාර", en: "Treatments" },
  { id: "doctor", si: "වෛද්‍යතුමා", en: "Our Doctor" },
  { id: "products", si: "ඖෂධ", en: "Products" },
  { id: "gallery", si: "ඡායාරූප", en: "Gallery" },
  { id: "contact", si: "සම්බන්ධ වන්න", en: "Contact" },
] as const;

/** Official services — Sinhala text is verbatim from the centre. */
export const services = [
  { no: "01", en: "Ayurvedic Treatments", si: "සියළුම රෝග ආබාධ සඳහා ආයුර්වේද ප්‍රතිකාර." },
  { no: "02", en: "Traditional Ayurvedic Treatments", si: "තැවීම, පත්තු දැමීම හා පංචකර්ම ප්‍රතිකාර." },
  { no: "03", en: "Medical Certificates", si: "වෛද්‍ය සහතික, යෝග්‍යතා සහතික, වෛද්‍ය බිල්පත් නිකුත් කිරීම." },
  { no: "04", en: "Ear Piercing", si: "කන් විදීම." },
  { no: "05", en: "Ayurvedic Products", si: "නිෂ්පාදිත ආයුර්වේද ඖෂධ අලෙවිය." },
  { no: "06", en: "Free Consultation", si: "නොමිලේ වෛද්‍ය උපදේශන සේවය." },
] as const;

export type Photo = { src: string; w: number; h: number; alt: string };

const p = (src: string, w: number, h: number, alt: string): Photo => ({ src: `/assets/${src}`, w, h, alt });

/** Illustrative royalty-free photography (see ATTRIBUTION.md). Replace with real photos of the centre when available. */
export const photos = {
  hero: p("hero/gotu-kola-leaves.webp", 2400, 1600, "Fresh green gotu kola (Centella asiatica) leaves, a traditional Ayurvedic medicinal herb"),
  about: p("about/traditional-herbal-ingredients.webp", 1600, 1600, "A tray of traditional dried herbal medicine ingredients – roots, barks, seeds and spices"),
  oil: p("treatments/herbal-oil-preparation.webp", 1600, 900, "Herbs and spices being prepared in a pot for a traditional herbal oil"),
  spoons: p("treatments/herbal-remedies-spoons.webp", 1600, 1200, "Wooden spoons holding turmeric and other powdered Ayurvedic herbs"),
  gotuKolaSky: p("treatments/gotu-kola-sky.webp", 1600, 1200, "Gotu kola leaves photographed against a bright sky"),
  turmericMortar: p("products/turmeric-stone-mortar.webp", 1400, 1867, "Turmeric paste being ground in a traditional stone mortar"),
  cinnamon: p("products/ceylon-cinnamon.webp", 1400, 802, "Ceylon cinnamon sticks with ground cinnamon"),
  aloe: p("products/aloe-vera-cut.webp", 1400, 1050, "A freshly cut aloe vera leaf"),
  turmericRoots: p("products/turmeric-roots.webp", 1400, 576, "Turmeric roots with turmeric powder"),
  betel: p("gallery/betel-vines.webp", 1400, 788, "Heart-shaped betel leaves growing on the vine"),
  cinnamonLeaves: p("gallery/cinnamon-leaves-flowers.webp", 1400, 930, "Ceylon cinnamon tree with glossy leaves, red young leaves and small flowers"),
  moringa: p("gallery/moringa-dew.webp", 1400, 1867, "Moringa leaves with dew drops in the morning light"),
  waterLily: p("gallery/blue-water-lily.webp", 1400, 919, "A blue water lily (nil manel) flower in Sri Lanka"),
  forest: p("gallery/knuckles-forest.webp", 1800, 1200, "Misty tropical forest in the Knuckles range, Sri Lanka"),
  nutmeg: p("gallery/nutmeg-tree.webp", 1400, 1050, "Nutmeg fruits on a tree in a Sri Lankan spice garden"),
  pepper: p("gallery/pepper-vine.webp", 1400, 1867, "Black pepper vine growing in a Sri Lankan spice garden"),
};

export const galleryPhotos: Photo[] = [
  photos.forest,
  photos.moringa,
  photos.about,
  photos.betel,
  photos.waterLily,
  photos.cinnamonLeaves,
  photos.pepper,
  photos.hero,
  photos.nutmeg,
];
