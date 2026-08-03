"use client";

import {
  CalendarDays,
  MapPin,
  Shirt,
  Gift,
} from "lucide-react";

import DetailCard from "./DetailCard";
import EventTimeline from "./EventTimeline";

export default function WeddingDetails() {
  return (
    <section
      id="details"
      className="bg-[#090909] py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-20 text-center">
          <p className="mb-4 uppercase tracking-[8px] text-amber-300">
            Wedding Details
          </p>

          <h2 className="text-5xl font-bold text-white">
            Everything You Need
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            We can't wait to celebrate with you.
            Here is everything you need for our special day.
          </p>
        </div>

        <div className="mb-16 grid gap-8 md:grid-cols-2">

          <DetailCard
            icon={<CalendarDays size={34} />}
            title="Date & Time"
          >
            <p>Saturday, June 12, 2027</p>
            <p>5:00 PM</p>
          </DetailCard>

          <DetailCard
            icon={<MapPin size={34} />}
            title="Venue"
          >
            <p>Royal Palace Hall</p>

            <p>Tunis, Tunisia</p>

            <a
              href="https://maps.google.com"
              target="_blank"
              className="text-amber-300 underline"
            >
              Open in Google Maps
            </a>
          </DetailCard>

          <DetailCard
            icon={<Shirt size={34} />}
            title="Dress Code"
          >
            <p>Formal / Elegant</p>

            <p>
              Gentlemen: Suit
            </p>

            <p>
              Ladies: Evening Dress
            </p>
          </DetailCard>

          <DetailCard
            icon={<Gift size={34} />}
            title="Gifts"
          >
            <p>
              Your presence is the greatest gift.
            </p>

            <p>
              If you wish to honor us further,
              a contribution to our future
              together would be sincerely appreciated.
            </p>
          </DetailCard>

        </div>

        <EventTimeline />

      </div>
    </section>
  );
}