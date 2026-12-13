import kelSuu1 from "@/public/images/kel-suu/k1.webp";
import kelSuu2 from "@/public/images/kel-suu/k2.webp";
import kelSuu3 from "@/public/images/kel-suu/k3.webp";
import kelSuu4 from "@/public/images/kel-suu/k4.webp";
import kelSuu5 from "@/public/images/kel-suu/k5.webp";
import kelSuu6 from "@/public/images/kel-suu/k6.webp";
import yssykKul1 from "@/public/images/issyk-kul/i1.webp";
import yssykKul2 from "@/public/images/issyk-kul/i2.webp";
import yssykKul3 from "@/public/images/issyk-kul/i3.webp";
import yssykKul4 from "@/public/images/issyk-kul/i4.webp";
import yssykKul5 from "@/public/images/issyk-kul/i5.webp";
import nomadMain from "@/public/images/nomadMain.webp";
import sonKul1 from "@/public/images/son-kul/s1.webp";
import sonKul2 from "@/public/images/son-kul/s2.webp";
import sonKul3 from "@/public/images/son-kul/s3.webp";
import sonKul4 from "@/public/images/son-kul/s4.webp";
import sonKul5 from "@/public/images/son-kul/s5.webp";
import type { StaticImageData } from "next/image";

export type DestinationSection = {
  title?: string;
  desc?: string;
  unTitle?: string;
  arr: string[];
  content?: string;
};

export type Destination = {
  title: string;
  lead?: string;
  slug: string;
  desc: string;
  geographyTitle?: string;
  geography: string;
  arr: DestinationSection[];
  /** Optional "how to get there / when to go" block under its own H2. */
  practicalTitle?: string;
  practical?: DestinationSection[];
  imgs: StaticImageData[];
};

const kelSui = {
  title: "Kel-Suu Lake",
  lead: "A remote mountain lake in Kyrgyzstan",
  slug: "kel-suu",
  desc: `Kel-Suu, also known as Kol-Tetiri, is one of the most isolated and visually striking
destinations in Kyrgyzstan. Hidden deep in the mountains near the Chinese border, this
high-altitude lake feels untouched, raw, and almost unreal.
Steep cliffs rise directly from the water, creating a narrow, fjord-like landscape that changes
constantly with light, weather, and seasons.`,
  geography: `Kel-Suu is a high-mountain lake located at an altitude of approximately 3,500 meters above
sea level in the At-Bashy region, close to the border with China.
The lake was formed as a result of a natural landslide and is fed mainly by underground
water sources. Its water level can change significantly depending on the season and
precipitation, sometimes revealing or hiding parts of the lake.
Due to its remote location, Kel-Suu is accessible only during the warmer months, typically
from June to September, and requires special border permits.`,
  practicalTitle: "Planning a trip to Kel-Suu",
  practical: [
    {
      title: `Border Permit`,
      unTitle: `Kel-Suu lies in the border zone with China, and there is a checkpoint on the way in. Every visitor needs a border-zone permit and must carry the passport it was issued for.`,
      desc: `What to know:`,
      arr: [
        `permits are arranged through a licensed tour operator or CBT Naryn`,
        `apply at least one to two weeks before the trip, with a copy of your passport`,
        `without a permit, the checkpoint will turn you back`,
      ],
      content: `On our tours that visit Kel-Suu, we arrange the permit with you before the trip.`,
    },
    {
      title: `How to Get to Kel-Suu`,
      desc: `Kel-Suu is reached from the town of Naryn:`,
      arr: [
        `Naryn to the Kok-Kiya Valley in the At-Bashy area: several hours by 4x4 on unpaved tracks`,
        `Kok-Kiya Valley to the lake: about 2–4 hours each way on foot or on horseback`,
        `there is no public transport and no road to the shore`,
      ],
      content: `Most travelers spend a night in the Kok-Kiya Valley before and after the walk to the lake.`,
    },
    {
      title: `When to Go and the Water Level`,
      desc: `The season is short:`,
      arr: [
        `June to September, with July and August the most reliable months`,
        `the lake drains through underground channels, and its level can drop sharply, sometimes within days`,
        `boat trips are possible only when the water is high, so treat them as a chance, not a promise`,
      ],
      content: `Even when the water is low, the cliffs and the canyon make the walk worthwhile.`,
    },
    {
      title: `What to Expect`,
      unTitle: `At about 3,500 meters, nights are cold even in summer, and there are no shops, cafés, or phone signal near the lake. Bring warm layers, a rain jacket, sturdy hiking shoes, sun protection, and snacks for the day.`,
      arr: [],
    },
  ],
  arr: [
    {
      title: `The Lake and Cliffs`,
      desc: `Kel-Suu is famous for its dramatic scenery:`,
      arr: [
        `narrow lake stretching between massive vertical rock walls`,
        `changing water colors from deep blue to emerald green`,
        `reflections of cliffs and clouds on calm days`,
        `a feeling of complete isolation and silence`,
      ],
      content: `In some sections, the lake becomes so narrow that it feels like a mountain corridor rather
than an open body of water.`,
    },
    {
      title: `Surrounding Landscapes`,
      desc: `Beyond the lake itself, the surrounding area offers:`,
      arr: [
        `wide high-altitude valleys`,
        `rugged mountain ridges`,
        `untouched alpine terrain`,
        `minimal signs of human presence`,
      ],
      content: `This region is perfect for travelers seeking raw nature and remote exploration.`,
    },
    {
      title: `Trekking and Exploration`,
      unTitle: `Kel-Suu is best explored through trekking and light hiking, often combined with off-road
travel.`,
      desc: `Typical experiences include:`,
      arr: [
        `hiking along the lake’s shoreline`,
        `short treks to panoramic viewpoints above the cliffs`,
        `exploring nearby valleys and passes`,
        `optional boat rides on the lake (depending on water level)`,
      ],
      content: `Due to altitude and remoteness, trips to Kel-Suu are recommended for travelers with good
physical condition or previous mountain experience.`,
    },
    {
      title: `Cultural Context`,
      unTitle: `The Kel-Suu region is sparsely populated, but during summer months, nomadic families
bring their livestock to nearby pastures.`,
      desc: `Travelers may encounter:`,
      arr: [
        `seasonal nomadic camps`,
        `traditional yurts`,
        `shepherd life in high mountain conditions`,
      ],
      content: `This adds a subtle but authentic cultural layer to the journey, without turning the destination
into a tourist attraction.`,
    },
    {
      title: `Why Visit Kel-Suu?`,
      desc: `A journey to Kel-Suu allows you to:`,
      arr: [
        `visit one of the most remote locations in Kyrgyzstan`,
        `experience dramatic mountain landscapes rarely seen by travelers`,
        `explore a destination far from crowds and infrastructure`,
        `feel true wilderness and isolation`,
      ],
      content: `Kel-Suu is ideal for adventurous travelers, photographers, and those looking for a deep
connection with untouched nature.`,
    },
  ],
  imgs: [kelSuu1, kelSuu2, kelSuu3, kelSuu4, kelSuu5, kelSuu6],
};
const issykKul = {
  title: "Issyk-Kul Lake",
  lead: "One of the best travel destinations in Central Asia",
  slug: "issyk-kul",
  desc: `Issyk-Kul is a place where mountains reflect in crystal-clear water, canyons stretch beyond
the horizon, and nomadic culture is still alive. This region offers a rare combination of
untouched nature, outdoor adventures, and deep cultural heritage.
Whether you are looking for scenic landscapes, trekking routes, or authentic local
experiences, Issyk-Kul delivers all of it in one journey.`,
  geography: `Issyk-Kul lies at 1,607 meters between two ranges of the Tien Shan: the Kungey Ala-Too along the north shore and the Teskey Ala-Too along the south shore. It is the largest lake in Kyrgyzstan and the second-largest mountain lake in the world after Lake Titicaca: about 6,236 square kilometers, roughly 180 km long and up to 60 km wide, and as deep as 668 meters. The water is slightly salty, so the lake rarely freezes, even in hard winters. The lake and its region form the Issyk-Kul Biosphere Reserve, part of the UNESCO network since 2000.`,
  practicalTitle: "Planning a trip to Issyk-Kul",
  practical: [
    {
      title: `How to Get to Issyk-Kul`,
      desc: `The lake is a day’s drive from Bishkek on paved roads:`,
      arr: [
        `Bishkek to Cholpon-Ata on the north shore: about 3–4 hours`,
        `Bishkek to Karakol at the eastern end: about 6–7 hours`,
        `the south-shore road is slower than the northern highway, but it passes the canyons and gorges`,
        `in summer, seasonal flights also land at Issyk-Kul International Airport in Tamchy`,
      ],
    },
    {
      title: `North Shore or South Shore?`,
      desc: `The two shores feel very different:`,
      arr: [
        `North shore (Cholpon-Ata, Bosteri, Tamchy): sandy beaches, resorts, and sanatoriums, busy in July and August`,
        `South shore (Bokonbaevo, Tamga, Barskoon): quiet villages, homestays, Skazka Canyon, and the Jeti-Oguz and Barskoon gorges`,
        `Karakol: the base for treks to Altyn-Arashan and Ala-Kul`,
      ],
      content: `Our routes follow the south shore, where the canyons, gorges, and eagle hunters are.`,
    },
    {
      title: `When to Go`,
      desc: `Issyk-Kul works for most of the year, depending on what you want:`,
      arr: [
        `June to September: the swimming season, with the busiest weeks in July and August`,
        `May, September, and early October: quieter shores and good hiking weather in the gorges`,
        `winter: the lake rarely freezes, but the high trails and passes are under snow`,
      ],
    },
    {
      title: `How Long to Stay`,
      unTitle: `Two or three days are enough for the south-shore canyons and Karakol. Add a hot-spring night at Altyn-Arashan, or a multi-day trek to Ala-Kul, if you want to go higher into the mountains. The tours below combine Issyk-Kul with Song-Kul and the rest of the country.`,
      arr: [],
    },
  ],
  arr: [
    {
      title: `Canyons`,
      desc: `Issyk-Kul is home to several unique canyons, each with its own landscape and colors:`,
      arr: [
        `Kok-Moynok Canyon — layered rock formations and panoramic views`,
        `Aksai Canyon — remote and less visited, ideal for nature lovers`,
        `Skazka (Fairy Tale) Canyon — red and orange sandstone shapes resembling castles
and mythical creatures`,
        `Mars Canyon — dramatic landscapes with vibrant, otherworldly colors`,
      ],
    },
    {
      title: `Mountain Gorges`,
      desc: `The mountain gorges around Issyk-Kul are filled with rivers, waterfalls, forests, and alpine
meadows:`,
      arr: [
        `Barskoon Gorge — famous for waterfalls and hiking trails`,
        `Bos-Salkyn Gorge — wide highland pastures and open landscapes`,
        `Jeti-Oguz Gorge — iconic red rock formations known as the “Seven Bulls”`,
        `Karakol Gorge — a starting point for serious trekking routes`,
        `Altyn-Arashan Gorge — alpine valley with natural hot springs`,
        `Grigorievskoe and Semenovskoe Gorges — picturesque valleys ideal for easy walks
and picnics`,
      ],
    },
    {
      title: `Trekking and Outdoor Activities`,
      unTitle: `Issyk-Kul offers numerous trekking routes, from short scenic hikes to multi-day mountain
adventures.
One of the most epic trekking routes in the region is the trail
from Jyluu-Suu Gorge to Altyn-Arashan,
which passes through high mountain passes, remote valleys, and ends at natural hot
springs.`,
      desc: `Other popular activities include:`,
      arr: [
        `day hikes in Karakol Gorge`,
        `trekking routes around Jeti-Oguz`,
        `horseback riding tours`,
        `combined trekking and cultural experiences`,
      ],
    },
    {
      title: `Cultural and Historical Sites`,
      desc: `Issyk-Kul is also a cultural heart of Kyrgyzstan:`,
      arr: [
        `Bokonbaevo Village — home of traditional eagle hunters (berkutchi)`,
        `Cholpon-Ata — birthplace of the World Nomad Games and site of ancient
petroglyphs`,
        `Karakol City — a cultural center where Kyrgyz, Dungan, and Russian heritage meet`,
      ],
      content: `These places offer insight into nomadic traditions, local cuisine, and the region’s diverse
history.`,
    },
    {
      title: `Why Visit Issyk-Kul`,
      desc: `A journey to Issyk-Kul allows you to:`,
      arr: [
        `explore mountains, canyons, and a high-altitude lake in one trip`,
        `enjoy trekking, horseback riding, or relaxed nature travel`,
        `experience authentic nomadic culture`,
        `travel through one of the most scenic regions of Central Asia`,
      ],
      content: `Issyk-Kul is perfect for both first-time visitors to Kyrgyzstan and experienced travelers
seeking deeper, more meaningful adventures.`,
    },
  ],
  imgs: [yssykKul1, yssykKul2, yssykKul3, yssykKul4, yssykKul5],
};
const songKul = {
  title: "Song-Kul Lake",
  lead: "The heart of nomadic Kyrgyzstan",
  slug: "song-kul",
  desc: `Song-Kul is the true heart of nomadic Kyrgyzstan. A vast high-altitude lake surrounded by
endless pastures, mountains, and silence, where the traditional nomadic way of life is not a
performance but a daily reality.
This is one of the best places in Central Asia for horseback trekking, slow travel, and deep
immersion into nature and culture.`,
  geography: `Song-Kul lies at 3,016 meters in the Inner Tien Shan, in the north of Naryn Region. It is the second-largest lake in Kyrgyzstan: about 270 square kilometers, 29 km long and up to 18 km wide, but only 13 meters deep at most. Mountain ridges, including the Song-Kul Too and the Moldo Too, enclose the basin. The lake freezes in winter, and the ice usually melts between late April and late May. Since 2011, Song-Kul has been a Ramsar wetland of international importance, and part of its shore is protected as the Karatal-Japyryk Nature Reserve.`,
  practicalTitle: "Planning a trip to Song-Kul",
  practical: [
    {
      title: `How to Get to Song-Kul`,
      desc: `There is no public transport to the lake. Most travelers come through the village of Kochkor:`,
      arr: [
        `Bishkek to Kochkor: about 3–4 hours on a paved road`,
        `Kochkor to Song-Kul: about 80 km of unpaved road over the Kalmak-Ashuu Pass (around 3,400 m), roughly 2.5–4 hours by 4x4`,
        `From the Naryn side in the south: the road over the Moldo-Ashuu Pass, famous for its tight switchbacks`,
        `On horseback: a two-day ride from Kyzart village through the Kilemche Valley`,
      ],
      content: `The passes need a 4x4 with high clearance, not a regular car. On our tours, a local driver or local horsemen take you all the way.`,
    },
    {
      title: `When to Go`,
      desc: `Song-Kul is a summer destination:`,
      arr: [
        `June to September: yurt camps are open and herders bring horses, sheep, and yaks to the pastures`,
        `July and August: the warmest days, but nights at 3,000 m can still be close to freezing`,
        `October to May: the camps close, snow can block the passes, and the lake is frozen for much of this time`,
      ],
      content: `Snow and cold rain are possible in any month, so plan for mountain weather even in midsummer.`,
    },
    {
      title: `Where to Stay`,
      unTitle: `There are no hotels at Song-Kul. Guests stay in yurt camps run by local herding families, with meals cooked in the camp.`,
      desc: `What to bring:`,
      arr: [
        `warm layers and a down jacket for the evenings`,
        `a rain jacket and sturdy shoes`,
        `sun protection: the sun is strong at this altitude`,
        `a headlamp`,
        `cash: there are no ATMs or shops at the lake`,
      ],
    },
    {
      title: `How Long to Stay`,
      unTitle: `One night is enough to see the lake at sunset and sunrise. Two nights or more leave time to ride along the shore and spend a slow day with a nomadic family. Song-Kul is also part of most of our multi-day tours, listed below.`,
      arr: [],
    },
  ],
  arr: [
    {
      title: `Endless Pastures and Nomadic Life`,
      desc: `The main attraction of Song-Kul is not a single landmark, but the landscape itself:`,
      arr: [
        `wide open valleys stretching to the horizon`,
        `herds of horses, sheep, and yaks`,
        `traditional yurts of nomadic families`,
        `dramatic skies, sunsets, and star-filled nights`,
      ],
      content: `This is one of the best places in Kyrgyzstan to experience authentic nomadic life.`,
    },
    {
      title: `Mountain Passes and Landscapes`,
      desc: `The journey to Song-Kul already feels like an adventure, passing through high mountain
roads and scenic passes such as:`,
      arr: [`Kalmak-Ashuu Pass`, `Moldo-Ashuu Pass`, `Kara-Keche Plateau`],
      content: `Each route offers panoramic views, changing landscapes, and a true sense of remoteness.`,
    },
    {
      title: `Horseback Trekking and Outdoor Activities`,
      unTitle: `Song-Kul is widely considered the best destination for horseback trekking in Kyrgyzstan.
The wide open terrain, gentle alpine meadows, and traditional horse culture make it ideal for
both beginners and experienced riders.`,
      desc: `Popular experiences include:`,
      arr: [
        `multi-day horse trekking routes from valleys to Song-Kul`,
        `riding across jailoo with local nomads`,
        `overnight stays in yurts`,
        `combined trekking and horse-riding routes`,
      ],
      content: `Traveling on horseback here is not just an activity — it is the most natural way to explore the
region.`,
    },
    {
      title: `Cultural Experience`,
      desc: `Song-Kul offers one of the most authentic cultural experiences in Kyrgyzstan:`,
      arr: [
        `staying in traditional yurts`,
        `sharing meals with nomadic families`,
        `learning about livestock, seasonal migration, and daily life`,
        `tasting local dairy products such as kumis`,
      ],
      content: `There are no cities, no museums, and no staged shows — only real life in the highlands.`,
    },
    {
      title: `Why Visit Song-Kul`,
      desc: `A journey to Song-Kul allows you to:`,
      arr: [
        `experience the heart of nomadic Kyrgyz culture`,
        `enjoy the best horseback trekking routes in the country`,
        `disconnect from modern life and reconnect with nature`,
        `travel through one of the most remote and peaceful regions of Central Asia`,
      ],
      content: `Song-Kul is ideal for travelers seeking authenticity, slow adventure, and wide open spaces.`,
    },
  ],
  imgs: [sonKul1, sonKul2, sonKul3, sonKul4, sonKul5],
};
const nomadGames = {
  title: "World Nomad Games",
  lead: "Kok-boru, golden eagles, and yurt camps: the great festival of the nomadic world",
  slug: "world-nomad-games",
  desc: `The World Nomad Games are an international festival of nomadic sports and culture,
held every two years since 2014. Riders play kok-boru, wrestlers meet on horseback in
er enish, and hunters show their golden eagles and taigan hounds in salburun. Around the
competitions, yurt camps, music, crafts, and food turn the Games into a living picture of
nomadic life in Central Asia.`,
  geographyTitle: "Host cities and dates",
  geography: `The first three World Nomad Games were held in Cholpon-Ata, on the shore of Lake
Issyk-Kul in Kyrgyzstan, in 2014, 2016, and 2018. After a delay caused by the COVID-19
pandemic, the 4th Games took place in Iznik, Turkey, in 2022, and the 5th in Astana,
Kazakhstan, in 2024. The 6th Games returned to Kyrgyzstan from 31 August to 6 September
2026, with venues in Bishkek, Cholpon-Ata, Kyrchyn Gorge, and Karakol. The 7th Games are
planned for 2028 in Kazan, Russia.
In 2021, UNESCO recognised the World Nomad Games as a good practice for safeguarding
intangible cultural heritage.`,
  arr: [
    {
      title: `Main Sports of the Games`,
      desc: `The Games keep alive sports that nomadic peoples have played for centuries:`,
      arr: [
        `Kok-boru: two teams of riders fight for a goat carcass and throw it into the opponent’s goal`,
        `Er enish: wrestling on horseback`,
        `Salburun: hunting with golden eagles, falcons, and taigan hounds, and mounted archery`,
        `At chabysh: long-distance horse racing`,
        `Kourach and alysh: traditional belt wrestling`,
        `Ordo: a team game of throwing sheep bones`,
        `Toguz korgool and mangala: board games of strategy`,
      ],
      content: `Each discipline reflects the history, character, and spirit of its people.`,
    },
    {
      title: `More Than Sport`,
      desc: `Beyond competitions, visitors can immerse themselves in a vibrant ethnocultural festival:`,
      arr: [
        `nomadic camps and yurts`,
        `folk music and dance performances`,
        `traditional craft workshops`,
        `authentic national cuisine`,
        `traditional costumes and rituals`,
      ],
      content: `It is a space where past and present come together in one powerful experience.`,
    },
    {
      title: `Nomadic Traditions Between the Games`,
      desc: `The Games come only every two years, but nomadic culture is part of everyday life in Kyrgyzstan. On our tours you can:`,
      arr: [
        `watch a golden eagle hunting demonstration in Bokonbaevo, on the south shore of Issyk-Kul`,
        `sleep in yurt camps at Song-Kul, where herders bring their horses, sheep, and yaks for the summer`,
        `ride horses across high pastures with local guides`,
      ],
      content: `Planning a trip for a future World Nomad Games? Tell us your dates, and we will build a private route around them.`,
    },
    {
      title: `A Symbol of Freedom`,
      unTitle: `The symbol of the World Nomad Games is the snow leopard, representing strength,
independence, and harmony with nature — values that have defined nomadic life for
centuries.`,
      arr: [],
    },
  ],
  imgs: [nomadMain, sonKul2, sonKul3],
};

export const destinationTourInfo: Destination[] = [
  nomadGames,
  issykKul,
  songKul,
  kelSui,
];
