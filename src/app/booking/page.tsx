import Link from "next/link";

export const metadata = {
  title: "Booking | Niras Bankoc Cultural Hostel",
};

export default function BookingPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#1a1a1a] py-16 px-4 text-center">
        <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-3">
          Reserve Your Room
        </p>
        <h1 className="font-['Playfair_Display'] text-white text-3xl md:text-4xl font-semibold">
          Booking
        </h1>
        <div className="w-12 h-px bg-[#c9a84c] mx-auto mt-4" />
      </section>

      {/* OTA Booking Options */}
      <section className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-[#555] text-sm leading-relaxed mb-10 max-w-lg mx-auto">
          Book directly through our trusted online travel partners. Best rates guaranteed.
          For group bookings or special requests, please{" "}
          <Link href="/contact" className="text-[#c9a84c] hover:underline">
            contact us directly
          </Link>
          .
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg mx-auto">
          {/* Booking.com */}
          <a
            href="https://www.booking.com/hotel/th/niraasbaangk-kohsethl.th.html"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#e5e0d8] p-6 hover:border-[#c9a84c] transition-colors group text-left"
          >
            <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-2">Book via</p>
            <p className="font-['Playfair_Display'] text-lg font-semibold text-[#1a1a1a] group-hover:text-[#c9a84c] transition-colors">
              Booking.com
            </p>
            <p className="text-xs text-[#aaa] mt-2">→ Visit site</p>
          </a>

          {/* Hostelworld */}
          <a
            href="https://www.hostelworld.com"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#e5e0d8] p-6 hover:border-[#c9a84c] transition-colors group text-left"
          >
            <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-2">Book via</p>
            <p className="font-['Playfair_Display'] text-lg font-semibold text-[#1a1a1a] group-hover:text-[#c9a84c] transition-colors">
              Hostelworld
            </p>
            <p className="text-xs text-[#aaa] mt-2">→ Visit site</p>
          </a>
        </div>

        <div className="mt-12 border-t border-[#e5e0d8] pt-10">
          <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-3">
            Direct Contact
          </p>
          <p className="text-[#555] text-sm mb-4">
            For enquiries, group bookings, or long stays
          </p>
          <Link href="/contact" className="btn-gold">
            Contact Us
          </Link>
        </div>
      </section>

      {/* Room Preview */}
      <section className="bg-[#f5f0e8] py-14 px-4 text-center">
        <p className="text-[#555] text-sm mb-4">Not sure which room to pick?</p>
        <Link href="/rooms" className="btn-outline-gold">
          Browse All Rooms
        </Link>
      </section>
    </>
  );
}
