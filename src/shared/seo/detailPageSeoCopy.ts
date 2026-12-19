/** Short blurbs for detail pages. Facts only, no audience boilerplate. */

const TOUR_SEO_INTROS: Record<string, string> = {
  "kyrgyz-week":
    "A 7-day Kyrgyzstan tour with Issyk-Kul, Song-Kul, nomadic yurt nights, and mountain villages, led by local drivers.",
  "mountain-adventure":
    "A 10-day private-style Mountain Adventure in Kyrgyzstan: trekking, Kel-Suu, and nomadic stays in the Tien Shan.",
  "kyrgyzstan-kazakhstan":
    "A 10-day private tour of Kazakhstan and Kyrgyzstan from Almaty: Charyn Canyon and the Kaindy and Kolsai lakes, then Issyk-Kul, Song-Kul, and Kel-Suu, returning to Almaty via Bishkek.",
  "best-of-kyrgyzstan":
    "Best of Kyrgyzstan in eight days: private or fixed-date departures, Song-Kul horse riding, canyons, hot springs, and nomadic encounters.",
  "song-kul":
    "Two days in the saddle from Kyzart to Song-Kul Lake, two nights in yurt camps, and a drive back to Bishkek over the Kalmak-Ashuu Pass.",
  "altyn-arashan":
    "A 4-day trek from Karakol over the Ala-Kul Pass to the Altyn-Arashan valley, with two tent nights and a night by the hot springs.",
  "unique-experience":
    "A 7-day Kyrgyzstan tour with yoga, meditation, horseback riding, and nomadic yurt stays.",
  "4x4-off-road-adventure":
    "A 10-day 4x4 trip of about 1,900 km on mountain roads: Song-Kul, the Kok-Kyia Valley and Kel-Suu, then Issyk-Kul, Karakol, and Altyn-Arashan.",
  "day-trips":
    "Private day trips from Bishkek to canyons, lakes, and viewpoints, with a return to the city the same day.",
};

const DESTINATION_SEO_INTROS: Record<string, string> = {
  "kel-suu":
    "A practical guide to Kel-Suu: the border permit, the drive from Naryn to the Kok-Kiya Valley, the walk to the lake, and why the water level changes.",
  "issyk-kul":
    "A practical guide to Issyk-Kul: how to get there from Bishkek, which shore to choose, when to swim or hike, and how long to stay.",
  "song-kul":
    "A practical guide to Song-Kul: the roads and passes from Kochkor and Naryn, when the yurt camps are open, where to stay, and what to pack.",
  "world-nomad-games":
    "The 6th World Nomad Games were held in Kyrgyzstan from 31 August to 6 September 2026. The 7th Games are planned for 2028 in Kazan, Russia.",
};

export function getTourSeoIntro(slug: string): string | undefined {
  return TOUR_SEO_INTROS[slug];
}

export function getDestinationSeoIntro(slug: string): string | undefined {
  return DESTINATION_SEO_INTROS[slug];
}
