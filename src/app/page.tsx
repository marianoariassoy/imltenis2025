import { Suspense } from "react";
import Notice from "@/components/Notice";
import { Veinteventiseis } from "@/lib/icons";
import Whatsapp from "@/components/WhatsApp";
import Countdown from "./home/countdown";
import AIIntroBubble from "@/components/AIIntroBubble";
import Ordendejuego from "./home/ordendejuego";
import Link from "next/link";
import Clubes from "./home/clubes";
import Jugadores from "./home/jugadores";
import Loader from "@/components/Loader";

export const dynamic = "force-dynamic";

export default function Home() {
  const dates = [
    {
      title: "Fecha 1",
      date: "2026-08-22T13:00:00",
    },
    {
      title: "Fecha 2",
      date: "2026-08-29T13:00:00",
    },
    {
      title: "Fecha 3",
      date: "2026-09-05T13:00:00",
    },
    {
      title: "Fecha 4",
      date: "2026-09-12T13:00:00",
    },
    {
      title: "Fecha 5",
      date: "2026-09-19T13:00:00",
    },
    {
      title: "Fecha 6",
      date: "2026-09-26T13:00:00",
    },
    {
      title: "Fecha 7",
      date: "2026-10-03T13:00:00",
    },
    {
      title: "Fecha 8",
      date: "2026-10-10T13:00:00",
    },
    {
      title: "Fecha 9",
      date: "2026-10-17T13:00:00",
    },
    {
      title: "Fecha 10",
      date: "2026-10-24T13:00:00",
    },
    {
      title: "Fecha 11",
      date: "2026-10-31T13:00:00",
    },
    {
      title: "Fecha 12",
      date: "2026-11-07T13:00:00",
    },
    {
      title: "Fecha 13",
      date: "2026-11-14T13:00:00",
    },
    {
      title: "Fecha 14",
      date: "2026-11-21T13:00:00",
    },
    {
      title: "Fecha 15",
      date: "2026-11-28T13:00:00",
    },
    {
      title: "Fecha 16",
      date: "2026-12-05T13:00:00",
    },
    {
      title: "Super Finales",
      date: "2026-12-12T13:00:00",
    },
    {
      title: "Torneo Apertura",
      date: "2027-02-20T13:00:00",
    },
  ];

  const isWeekend = () => {
    const now = new Date();
    return now.getDay() === 0 || now.getDay() === 6;
  };

  const getRelevantDate = () => {
    const now = new Date();

    // Domingo pertenece a la fecha del sábado anterior
    const reference = new Date(now);

    if (reference.getDay() === 0) {
      reference.setDate(reference.getDate() - 1);
    }

    return (
      dates
        .slice()
        .reverse()
        .find((item) => {
          const date = new Date(item.date);

          // La fecha corresponde desde el lunes anterior
          // hasta el domingo de esa semana
          const monday = new Date(date);
          monday.setDate(date.getDate() - 5);
          monday.setHours(0, 0, 0, 0);

          const nextMonday = new Date(monday);
          nextMonday.setDate(monday.getDate() + 7);

          return reference >= monday && reference < nextMonday;
        }) ?? dates[0]
    );
  };

  const relevantDate = getRelevantDate();

  return (
    <section className="flex-col gap-y-4">
      <div className="pt-[32vh] pb-[18vh] md:pt-[25vh] md:pb-[10vh] ">
        <div className="text-center flex flex-col opacity-0 fade-in delay-100 items-center justify-center gap-2 overflow-hidden">
          <Link
            href="/orden-de-juego"
            className="text-[3.3rem] md:text-[5.5rem] font-black leading-none tracking-tight flex flex-col transition-all cursor-pointer text-primary"
          >
            Torneo <br /> Interclubes <br /> Clausura <br />
            <div className="mt-2 flex justify-center">
              <Veinteventiseis />
            </div>
          </Link>
        </div>
      </div>

      <div className="w-full flex flex-col gap-y-4 px-4 max-w-5xl mx-auto">
        {!isWeekend() ? (
          <Countdown date={relevantDate} />
        ) : (
          <Suspense fallback={<Loader />}>
            <Ordendejuego date={relevantDate} />
          </Suspense>
        )}
        <Suspense fallback={<Loader />}>
          <Clubes />
        </Suspense>
        <Suspense fallback={<Loader />}>
          <Jugadores />
        </Suspense>
      </div>

      <Notice />
      <AIIntroBubble />
      <Whatsapp />

      <div className="absolute h-screen w-full left-0 top-0 -z-10 overflow-hidden">
        <div className="absolute w-full h-full top-0 left-0 bg-linear-to-b from-black/35 to-black/45 z-10"></div>
        <div className="absolute w-full h-20 bottom-0 left-0 bg-linear-to-b from-background/0 to-background z-10"></div>
        <img
          src="/images/bg-home.webp"
          alt="IML Tenis"
          className="w-full h-full object-center object-cover opacity-80 saturate-[.8] blur-sm"
        />
      </div>
    </section>
  );
}
