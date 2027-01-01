"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type TournamentDate = {
  title: string;
  date: Date | string;
};

type CountdownProps = {
  date: TournamentDate;
  onComplete?: () => void;
  className?: string;
};

type TimeLeft = {
  total: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function calculateTimeLeft(targetDate: Date): TimeLeft {
  const difference = targetDate.getTime() - Date.now();

  if (difference <= 0) {
    return {
      total: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    total: difference,
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function formatDateRange(startDate: Date, includeYear: boolean = true): string {
  const day1 = startDate.getDate();

  const nextDate = new Date(startDate);
  nextDate.setDate(startDate.getDate() + 1);

  const day2 = nextDate.getDate();

  const month = startDate.toLocaleString("es-AR", {
    month: "long",
  });

  if (includeYear) {
    const year = startDate.getFullYear();
    return `${day1} y ${day2} de ${month} de ${year}`;
  }

  return `${day1} y ${day2} de ${month}`;
}

export default function Countdown({
  date,
  onComplete,
  className = "",
}: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const targetDate =
      typeof date.date === "string" ? new Date(date.date) : date.date;

    const update = () => {
      const remaining = calculateTimeLeft(targetDate);

      setTimeLeft(remaining);

      if (remaining.total <= 0) {
        onComplete?.();
      }
    };

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, [date.date, onComplete]);

  if (!timeLeft) {
    return null;
  }

  const targetDate =
    typeof date.date === "string" ? new Date(date.date) : date.date;

  const Item = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="flex items-center justify-center w-10 md:w-12 text-2xl md:text-3xl font-semibold text-primary">
        {value.toString().padStart(2, "0")}
      </div>

      <span className="text-sm font-medium uppercase tracking-wide">
        {label}
      </span>
    </div>
  );

  return (
    <Link
      href="/presentacion"
      // href="/orden-de-juego"
      className={`w-full px-4 mb-12 text-secondary hover:text-primary fade-in text-center ${className}`}
    >
      <h2 className="font-medium text-lg mb-1">
        <span className="hidden md:block text-primary">
          {formatDateRange(targetDate, true)} — {date.title}
        </span>

        <span className="md:hidden text-primary">
          {formatDateRange(targetDate, false)} — {date.title}
        </span>
      </h2>

      <div className="flex flex-wrap justify-center gap-4">
        <Item value={timeLeft.days} label="D" />
        <Item value={timeLeft.hours} label="H" />
        <Item value={timeLeft.minutes} label="M" />
        <Item value={timeLeft.seconds} label="S" />
      </div>
    </Link>
  );
}
