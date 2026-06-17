import ImageWithFallback from "@/components/ImageWithFallback";
import Link from "next/link";
import { Room } from "@/data/rooms";

interface RoomCardProps {
  room: Room;
  reverse?: boolean;
}

export default function RoomCard({ room, reverse = false }: RoomCardProps) {
  return (
    <div
      className={`flex flex-col ${
        reverse ? "md:flex-row-reverse" : "md:flex-row"
      } gap-0 bg-white border border-[#e5e0d8] overflow-hidden`}
    >
      {/* Image */}
      <div className="relative w-full md:w-2/5 aspect-[4/3] bg-[#e5e0d8] shrink-0">
        <ImageWithFallback
          src={room.image}
          alt={room.name}
          fill
          className="object-cover"
        />
        {/* Placeholder when no image */}
        <div className="absolute inset-0 flex items-center justify-center bg-[#d5cfc7]">
          <p className="text-[#999] text-xs tracking-widest uppercase">Photo</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
        <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-1">
          {room.category === "dorm" ? "Dormitory" : "Private Room"}
        </p>
        <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#1a1a1a] leading-snug">
          {room.name}
          {room.subtitle && (
            <>
              <br />
              <span className="text-base font-normal text-[#666]">
                {room.subtitle}
              </span>
            </>
          )}
        </h3>
        <div className="w-8 h-px bg-[#c9a84c] my-3" />
        <p className="text-sm text-[#555] leading-relaxed mb-6">
          {room.description}
        </p>
        <Link href="/booking" className="btn-gold self-start">
          Book Now
        </Link>
      </div>
    </div>
  );
}
