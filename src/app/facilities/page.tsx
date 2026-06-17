import ImageWithFallback from "@/components/ImageWithFallback";

export const metadata = {
  title: "Facilities | Niras Bankoc Cultural Hostel",
};

const freeServices = [
  "24H Air Conditioning",
  "Free Wi-Fi",
  "24H Hot Shower",
  "Shampoo & Body Soap",
  "Hair Dryer",
  "Communal Fridge",
  "Microwave",
  "Library Space",
  "Towel",
  "Electronic Socket",
  "Fresh Towel",
  "Electronic Key Card Security",
  "Free 3-Day Luggage Storage",
];

const extraServices = [
  "Reasonably-priced Laundry Service (washing and drying)",
  "Lazy Lounge / Common Room",
];

export default function FacilitiesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#1a1a1a] py-16 px-4 text-center">
        <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-3">
          What&apos;s Included
        </p>
        <h1 className="font-['Playfair_Display'] text-white text-3xl md:text-4xl font-semibold">
          Facilities
        </h1>
        <div className="w-12 h-px bg-[#c9a84c] mx-auto mt-4" />
      </section>

      {/* All Free Service */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-2">Complimentary</p>
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#1a1a1a] mb-4">
              All Free Service
            </h2>
            <div className="w-8 h-px bg-[#c9a84c] mb-6" />
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {freeServices.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#555]">
                  <span className="text-[#c9a84c] mt-0.5">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] bg-[#e5e0d8] rounded overflow-hidden">
            <ImageWithFallback
              src="/images/facilities/common-area.jpg"
              alt="Common Area"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Extra Facilities */}
      <section className="bg-[#f5f0e8] py-14 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-2">
              Additional
            </p>
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#1a1a1a] mb-4">
              Extra Facilities
            </h2>
            <div className="w-8 h-px bg-[#c9a84c] mb-2" />
            <p className="text-[#888] text-sm italic mb-6">&quot;we do it all for you&quot;</p>
            <ul className="space-y-3">
              {extraServices.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#555]">
                  <span className="text-[#c9a84c] mt-0.5">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-square bg-[#e5e0d8] rounded overflow-hidden">
            <ImageWithFallback
              src="/images/facilities/luggage.jpg"
              alt="Luggage Storage"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Lazy Lounge */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-2">
            Chill Out Space
          </p>
          <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#1a1a1a] mb-3">
            Lazy Lounge – Common Room
          </h2>
          <div className="w-12 h-px bg-[#c9a84c] mx-auto mb-6" />
          <p className="text-[#555] text-sm leading-relaxed max-w-xl mx-auto">
            A great laid back place and common area to relax, chill and rest, it&apos;s exclusive area
            for all guests away from the hustle and bustle of Bangkok.
          </p>
          <p className="text-[#555] text-sm leading-relaxed max-w-xl mx-auto mt-3">
            Occasionally, it becomes a versatile event space for Thai food party, meditation practice,
            anti-jetlag Yoga or boardgame party. (please check the schedule on arrival)
          </p>
        </div>
        <div className="relative aspect-[16/7] bg-[#e5e0d8] rounded overflow-hidden">
          <ImageWithFallback
            src="/images/facilities/lazy-lounge.jpg"
            alt="Lazy Lounge"
            fill
            className="object-cover"
          />
        </div>
      </section>
    </>
  );
}
