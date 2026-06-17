import { rooms } from "@/data/rooms";
import RoomCard from "@/components/rooms/RoomCard";
import Link from "next/link";

export const metadata = {
  title: "Rooms | Niras Bankoc Cultural Hostel",
};

export default function RoomsPage() {
  const privateRooms = rooms.filter((r) => r.category === "private");
  const dormRooms = rooms.filter((r) => r.category === "dorm");

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#1a1a1a] py-16 px-4 text-center">
        <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-3">
          Accommodation
        </p>
        <h1 className="font-['Playfair_Display'] text-white text-3xl md:text-4xl font-semibold">
          Our Rooms
        </h1>
        <div className="w-12 h-px bg-[#c9a84c] mx-auto mt-4" />
      </section>

      {/* Intro text */}
      <section className="max-w-2xl mx-auto text-center px-4 py-10">
        <p className="text-[#555] text-sm leading-relaxed">
          A little bit stylish but a Baht saving stay. All inspiring rooms are spacious and well
          decorated with unique elements like locally made vintage furniture and tailor made décor.
          Safety cabinet provided for your valuable belongings.
        </p>
      </section>

      {/* Private Rooms */}
      <section className="max-w-5xl mx-auto px-4 pb-12">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#1a1a1a]">
            Private Rooms
          </h2>
          <div className="flex-1 h-px bg-[#e5e0d8]" />
          <Link href="/facilities" className="text-xs tracking-widest uppercase text-[#c9a84c] hover:underline">
            All free service →
          </Link>
        </div>
        <div className="flex flex-col gap-8">
          {privateRooms.map((room, i) => (
            <RoomCard key={room.id} room={room} reverse={i % 2 !== 0} />
          ))}
        </div>
      </section>

      {/* Dormitory */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#1a1a1a]">
            Dormitory
          </h2>
          <div className="flex-1 h-px bg-[#e5e0d8]" />
        </div>
        <div className="flex flex-col gap-8">
          {dormRooms.map((room, i) => (
            <RoomCard key={room.id} room={room} reverse={i % 2 !== 0} />
          ))}
        </div>
      </section>

      {/* Vintage Stay Banner */}
      <section className="bg-[#f5f0e8] py-14 px-4 text-center">
        <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#1a1a1a] mb-4">
          Vintage Stay
        </h2>
        <p className="text-[#555] text-sm leading-relaxed max-w-lg mx-auto mb-2">
          Take yourself back in time. Every room has been designed individually with different,
          relaxed vintage themes and are named after local areas in Bangkok.
        </p>
        <p className="text-[#555] text-sm leading-relaxed max-w-lg mx-auto mb-6">
          No curfew / no lock out &nbsp;·&nbsp; 24hrs reception and night security guard
        </p>
        <Link href="/booking" className="btn-gold">
          Book Your Stay
        </Link>
      </section>
    </>
  );
}
