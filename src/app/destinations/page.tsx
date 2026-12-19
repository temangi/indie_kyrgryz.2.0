import aboutStyles from "../about/about.module.scss";
import tourStyles from "@/src/widgets/Tours/Tours.module.scss";
import styles from "./destinations.module.scss";
import { SeoJsonLd } from "@/src/shared/seo/SeoJsonLd";
import { buildPageMetadata } from "@/src/shared/seo/pageMeta";
import {
  DESTINATIONS_DESCRIPTION,
  DESTINATIONS_TITLE,
} from "@/src/shared/seo/pageCopy";
import { buildWebPageGraph } from "@/src/shared/seo/webPageGraph";
import { SITE_ORIGIN } from "@/src/shared/seo/SeoJsonLd";
import { Breadcrumbs } from "@/src/shared/ui/Breadcrumbs";
import { ToursCard } from "@/src/shared/ui/ToursCard/Card";
import { destiontaionTour } from "@/src/widgets/Reise/constants/constants";
import Link from "next/link";

/** Short, factual summaries. Each links to its full destination page. */
const PLACE_SUMMARIES = [
  {
    slug: "issyk-kul",
    heading: "Issyk-Kul: the great mountain lake",
    text: "Issyk-Kul is the largest lake in Kyrgyzstan, at 1,607 meters, framed by the snowy ridges of the Tien Shan. Its south shore leads to the red rocks of Skazka Canyon, the Jeti-Oguz and Barskoon gorges, and Karakol, the starting point for treks to Altyn-Arashan and Ala-Kul.",
    link: "Read the Issyk-Kul travel guide",
  },
  {
    slug: "song-kul",
    heading: "Song-Kul: summer pastures at 3,016 meters",
    text: "Song-Kul is a high lake in central Kyrgyzstan where herders bring their horses, sheep, and yaks for the summer. From June to September, guests stay in yurt camps on the shore and arrive by 4x4 over a mountain pass or on horseback from Kyzart.",
    link: "Read the Song-Kul travel guide",
  },
  {
    slug: "kel-suu",
    heading: "Kel-Suu: a remote lake near the Chinese border",
    text: "Kel-Suu, also called Kol-Tetiri, lies at about 3,500 meters between steep cliffs in the At-Bashy area. It can be visited only in the warmer months and needs a border permit, so it is best reached on a guided tour.",
    link: "Read the Kel-Suu travel guide",
  },
  {
    slug: "world-nomad-games",
    heading: "World Nomad Games: the festival of nomadic sports",
    text: "The World Nomad Games bring together kok-boru, horseback wrestling, eagle hunting, and yurt camps every two years. The 6th Games took place in Kyrgyzstan in 2026, and the 7th are planned for 2028 in Kazan, Russia.",
    link: "World Nomad Games dates and host cities",
  },
];

const DESTINATIONS_URL = `${SITE_ORIGIN}/destinations`;

export const metadata = buildPageMetadata({
  title: DESTINATIONS_TITLE,
  description: DESTINATIONS_DESCRIPTION,
  path: "/destinations",
});

export default function DestinationsPage() {
  const graph = [
    ...buildWebPageGraph({
      url: DESTINATIONS_URL,
      name: "Places in Kyrgyzstan",
      description: DESTINATIONS_DESCRIPTION,
      pageType: "CollectionPage",
      breadcrumbLabel: "Destinations",
    }),
    {
      "@type": "ItemList",
      name: "Places in Kyrgyzstan",
      itemListElement: destiontaionTour.map((place, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: place.title,
        url: `${SITE_ORIGIN}/destination/${place.slug}`,
      })),
    },
  ];

  return (
    <>
      <SeoJsonLd id="destinations-ld" graph={graph} />
      <section className={aboutStyles.page}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Destinations" },
          ]}
        />
        <div className="container">
          <header className={aboutStyles.hero}>
            <h1>Places in Kyrgyzstan</h1>
            <p className={aboutStyles.lead}>{DESTINATIONS_DESCRIPTION}</p>
          </header>
          <div className={tourStyles["tour-page-list__main"]}>
            {destiontaionTour.map((place) => (
              <ToursCard key={place.id} {...place} showPrice={false} />
            ))}
          </div>

          <section
            className={styles.whereToGo}
            aria-labelledby="where-to-go-heading"
          >
            <h2 id="where-to-go-heading">Where to go in Kyrgyzstan</h2>
            <p className={styles.intro}>
              Kyrgyzstan is a mountain country: more than 90 percent of it lies in
              the Tien Shan and the Pamir-Alay. Most trips combine
              a lake, a high pasture, and a night in a yurt. These are the places
              our routes visit most often.
            </p>
            <ul className={styles.places}>
              {PLACE_SUMMARIES.map((place) => (
                <li key={place.slug} className={styles.place}>
                  <h3>{place.heading}</h3>
                  <p>{place.text}</p>
                  <Link
                    href={`/destination/${place.slug}`}
                    className={styles.placeLink}
                  >
                    {place.link}{"\u00a0→"}
                  </Link>
                </li>
              ))}
            </ul>
            <p className={styles.outro}>
              Want to see several of these places in one trip?{" "}
              <Link href="/tours">Compare our Kyrgyzstan tours</Link>.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
