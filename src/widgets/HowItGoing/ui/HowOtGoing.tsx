"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import StepCard from "@/src/shared/ui/step-card/StepCard";
import { MainHero } from "../../MainHero";
import { TourInfo } from "@/src/shared/ui/TourInfo/TourInfo";
import { ToursCard } from "@/src/shared/ui/ToursCard/Card";
import styles from "../HowItGoing.module.scss";
import { stepsTours } from "../model/constants/step";
import { GROUP_TOUR_2026_SLUG, tours } from "../../Tours/constants/constants";
import { ArrowRight } from "@phosphor-icons/react/ArrowRight";
import { BackButton } from "@/src/shared/ui/btnBack/btnBack";
import { Props } from "@/src/views/tourDetail/page";
import BookTour from "@/src/shared/ui/BookTour/BookTour";
import { getTourSeoIntro } from "@/src/shared/seo/detailPageSeoCopy";
import { MiniSeoIntro } from "@/src/shared/ui/MiniSeoIntro/MiniSeoIntro";
import { linkPlaceMentions } from "@/src/shared/lib/linkPlaceMentions";
import { tourPageH1 } from "@/src/shared/seo/tourPageHeading";
import { practicalDetails } from "../model/tourPractical";
import { TourPractical } from "./TourPractical";
import { HeroActions } from "@/src/shared/ui/HeroActions/HeroActions";
import { StickyBookingBar } from "@/src/shared/ui/StickyBookingBar/StickyBookingBar";
import { formatTourPrice } from "@/src/shared/lib/tourPrice";
import { whatsappUrlForTour } from "@/src/shared/lib/whatsapp";

const MAX_OPEN_ITINERARY_DAYS = 2;

const HowItGoing = ({ slug }: Props) => {
  const [openDayOrder, setOpenDayOrder] = useState<number[]>([0]);

  const toggleDay = useCallback((index: number) => {
    setOpenDayOrder((prev) => {
      if (prev.includes(index)) {
        return prev.filter((i) => i !== index);
      }
      const next = [...prev, index];
      while (next.length > MAX_OPEN_ITINERARY_DAYS) {
        next.shift();
      }
      return next;
    });
  }, []);

  const currentTour = stepsTours.find(tour => tour.slug === slug);
  if (!currentTour) {
    return (
      <section className={styles.notFound}>
        <h2>Tour not found</h2>
      </section>
    );
  }

  const { arr, title, desc, chapter, slider, route, price, duration ,dates } =
    currentTour;

  const listingFormat =
    slug === GROUP_TOUR_2026_SLUG ? ("group" as const) : ("private" as const);

  const seoIntro = getTourSeoIntro(slug);
  const priceLabel = formatTourPrice(price);
  const isDayTrips = slug === "day-trips";
  const heroFacts = isDayTrips
    ? ["1 day", "Private tour"]
    : [
        duration,
        ...(priceLabel ? [priceLabel] : []),
        listingFormat === "group" ? "Group tour" : "Private tour",
      ];
  const pageHeading = tourPageH1(slug, duration, chapter);
  const facts = practicalDetails(slug);
  const linkedPlaces = new Set<string>();
  const linkedRoute = linkPlaceMentions(desc, linkedPlaces);
  const linkedDays = arr.map((day) => ({
    descContent: linkPlaceMentions(day.desc, linkedPlaces),
    routeContent: day.routeSummary
      ? linkPlaceMentions(day.routeSummary, linkedPlaces)
      : undefined,
    placeContent: linkPlaceMentions(day.place, linkedPlaces),
  }));

  return (
    <>
      <MainHero
        title={pageHeading}
        img={slider[0].item}
        imageAlt={`${slider[0].title} — Kyrgyzstan travel with Indie Kyrgyz`}
        facts={heroFacts}
        actions={
          <HeroActions
            primary={{ label: "Book this tour", book: true }}
            whatsappHref={whatsappUrlForTour(chapter)}
          />
        }
      />
      <StickyBookingBar
        tourName={chapter}
        price={isDayTrips ? undefined : priceLabel}
        duration={isDayTrips ? "Day trips from Bishkek" : duration}
      />
      <BackButton
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tours", href: "/tours" },
          { label: chapter },
        ]}
      />
      {slug !== "day-trips" && <TourInfo route={route} price={price} duration={duration} tour={chapter} dates={dates} />}
      <section className={styles.tourDetails}>
        <div className="container">
          <div className={styles.tourDetails__layout}>
            <div className={styles.tourDetails__main}>
              <header className={styles.tourDetails__header}>
                <p className={styles.tourDetails__title}>{chapter}</p>
                <p className={styles.tourDetails__subtitle}>{title}</p>
                <p className={styles.tourDetails__desc}>{linkedRoute}</p>
                <TourPractical details={facts} />
              </header>

              <div className={styles.tourDetails__program}>
                <h2 className={styles.programTitle}>Itinerary</h2>
                {arr.map((el, index) => (
                  <StepCard
                    {...el}
                    {...linkedDays[index]}
                    id={index}
                    key={index}
                    isOpen={openDayOrder.includes(index)}
                    onToggle={() => toggleDay(index)}
                  />
                ))}
              </div>
              {seoIntro ? (
                <MiniSeoIntro
                  text={seoIntro}
                  className={styles.tourDetails__seoIntro}
                />
              ) : null}
            </div>

            <aside className={styles.tourDetails__sidebar}>
              <div className={styles.tourDetails__gallery}>
                {slider[0].arr.map((photo) => (
                  <div key={photo.image.src} className={styles.tourDetails__imageWrapper}>
                    <Image
                      src={photo.image}
                      alt={photo.alt}
                      width={photo.image.width}
                      height={photo.image.height}
                      sizes="(max-width: 992px) 100vw, 40vw"
                      className={styles.tourDetails__image} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
      {slug === "day-trips" && <div className={styles.bookTourContainer}><BookTour/></div>}


      <section className={styles.related}>
        <div className="container">
          <div className={styles.relatedTours__head}>
            <h2 className={styles.relatedTours__title}>You might also like</h2>

            <Link
              className={styles.relatedTours__link}
              href="/tours"
              aria-label="View all available tours"
            >
              <span>Watch all tours</span>
              <ArrowRight
                className={styles.relatedTours__arrow}
                size={20}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
        <div className={styles.relatedTours__list}>
          {tours
            .filter((el) => el.slug !== slug)
            .slice(0, 5)
            .map((el) => (
              <ToursCard {...el} key={el.id} />
            ))}
        </div>
      </section>
    </>
  );
};

export default HowItGoing;
