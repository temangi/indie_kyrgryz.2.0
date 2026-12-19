import Link from "next/link";
import aboutStyles from "../about/about.module.scss";
import cardStyles from "../destinations/destinations.module.scss";
import styles from "./singapore.module.scss";
import { SeoJsonLd, SITE_ORIGIN } from "@/src/shared/seo/SeoJsonLd";
import { buildPageMetadata } from "@/src/shared/seo/pageMeta";
import {
  SINGAPORE_DESCRIPTION,
  SINGAPORE_TITLE,
} from "@/src/shared/seo/pageCopy";
import { buildWebPageGraph } from "@/src/shared/seo/webPageGraph";
import { Breadcrumbs } from "@/src/shared/ui/Breadcrumbs";
import { WhatsAppCta } from "../contacts/WhatsAppCta";

const PATH = "/kyrgyzstan-tours-from-singapore";
const PAGE_URL = `${SITE_ORIGIN}${PATH}`;

export const metadata = buildPageMetadata({
  title: SINGAPORE_TITLE,
  description: SINGAPORE_DESCRIPTION,
  path: PATH,
});

const WHATSAPP_URL =
  "https://wa.me/996555203101?text=Hi%20Indie%20Kyrgyz%20Travel%2C%20I%27m%20writing%20from%20Singapore";

/** Prices and lengths match the tour pages (step.ts). Update both together. */
const TOUR_PICKS = [
  {
    slug: "song-kul",
    name: "Song-Kul Horse Trek",
    meta: "3 days · from $470",
    text: "The shortest option, for a long weekend or a few days of leave: two days on horseback to Song-Kul Lake and two nights in yurt camps.",
  },
  {
    slug: "kyrgyz-week",
    name: "Kyrgyz Week",
    meta: "7 days · from $960",
    text: "One week for a first visit: Issyk-Kul, the Skazka canyon, Song-Kul, an eagle hunting show, and nights in yurts. No special fitness needed.",
  },
  {
    slug: "best-of-kyrgyzstan",
    name: "Best of Kyrgyzstan",
    meta: "8 days · from $930",
    text: "Eight days with fixed departure dates, so you can join a small group instead of booking a private trip.",
  },
  {
    slug: "kyrgyzstan-kazakhstan",
    name: "Kazakhstan & Kyrgyzstan",
    meta: "10 days · from $1,390",
    text: "Starts and ends in Almaty, a common connection from Singapore: Charyn Canyon and the Kolsai lakes, then Issyk-Kul, Song-Kul, and Kel-Suu.",
  },
] as const;

export default function SingaporePage() {
  return (
    <>
      <SeoJsonLd
        id="singapore-ld"
        graph={buildWebPageGraph({
          url: PAGE_URL,
          name: "Kyrgyzstan tours from Singapore",
          description: SINGAPORE_DESCRIPTION,
          breadcrumbLabel: "Tours from Singapore",
        })}
      />
      <section className={aboutStyles.page}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Tours from Singapore" },
          ]}
        />
        <div className="container">
          <header className={aboutStyles.hero}>
            <p className={aboutStyles.kicker}>For travelers from Singapore</p>
            <h1>Kyrgyzstan Tours from Singapore</h1>
            <p className={aboutStyles.lead}>
              Cool mountain air, alpine lakes, and nights in yurts, one connection away from Singapore. We are a local team in Bishkek and
              plan private and small-group trips around your dates, including the
              June school holidays.
            </p>
            <WhatsAppCta href={WHATSAPP_URL} phoneDisplay="+996 555 203 101" />
          </header>

          <div className={styles.facts}>
            <article className={styles.fact}>
              <h2>Visa</h2>
              <p>
                Singapore citizens can visit Kyrgyzstan without a visa for up to
                30 days within any 60-day period, according to Singapore&apos;s
                Ministry of Foreign Affairs. Kazakhstan is also visa-free for up
                to 30 days, so a combined trip needs no visa either.
              </p>
            </article>
            <article className={styles.fact}>
              <h2>Getting there</h2>
              <p>
                There is no direct flight between Singapore and Bishkek. Most
                travelers connect once, for example in Almaty, Dubai, or
                Istanbul. From Almaty, the flight to Bishkek takes about an hour,
                and the drive takes four to five hours.
              </p>
            </article>
            <article className={styles.fact}>
              <h2>When to go</h2>
              <p>
                The main season runs from June to September, when the yurt camps
                at Song-Kul are open and mountain roads are clear. That matches
                the June school holidays. Days are warm, but nights in the
                mountains can be close to freezing, so bring a warm layer.
              </p>
            </article>
            <article className={styles.fact}>
              <h2>Time and money</h2>
              <p>
                Kyrgyzstan is two hours behind Singapore. The local currency is
                the Kyrgyz som. Cards work in Bishkek and Karakol, but villages
                and yurt camps take cash. Our tour prices are in US dollars.
              </p>
            </article>
          </div>

          <section
            className={cardStyles.whereToGo}
            aria-labelledby="singapore-tours-heading"
          >
            <h2 id="singapore-tours-heading">Which tour fits your trip</h2>
            <p className={cardStyles.intro}>
              With a connection on each side, plan on one travel day in each
              direction. These routes work well for the length of leave most
              travelers from Singapore take.
            </p>
            <ul className={cardStyles.places}>
              {TOUR_PICKS.map((tour) => (
                <li key={tour.slug} className={cardStyles.place}>
                  <h3>{tour.name}</h3>
                  <p className={styles.tourMeta}>{tour.meta}</p>
                  <p>{tour.text}</p>
                  <Link
                    href={`/tour/${tour.slug}`}
                    className={cardStyles.placeLink}
                  >
                    {`See the ${tour.name} itinerary`}
                    {" →"}
                  </Link>
                </li>
              ))}
            </ul>
            <p className={cardStyles.outro}>
              Want a different length or a private trip for your family?{" "}
              <Link href="/tours">See all tours</Link> or message us on WhatsApp
              with your dates.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
