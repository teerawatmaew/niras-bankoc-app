import ImageWithFallback from "@/components/ImageWithFallback";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#1a1a1a]">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/images/hero/hero-bg.jpg"
            alt="Niras Bankoc Hostel"
            fill
            className="object-cover opacity-50"
            priority
          />
        </div>

        {/* Decorative cultural icons */}
        <div className="absolute left-4 top-1/4 opacity-60 hidden lg:block">
          <ImageWithFallback
            src="/images/decorations/monkey.png"
            alt=""
            width={62}
            height={69}
          />
        </div>
        <div className="absolute right-4 top-1/3 opacity-60 hidden lg:block">
          <ImageWithFallback
            src="/images/decorations/kite.png"
            alt=""
            width={130}
            height={170}
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h1 className="font-['Playfair_Display'] text-white text-3xl md:text-5xl font-semibold tracking-wide leading-tight mb-4">
            NIRAS BANKOC<br />CULTURAL HOSTEL
          </h1>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-white/80 text-sm md:text-base tracking-widest uppercase font-light italic">
            Savour the past, hear the history and live with culture!
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rooms" className="btn-gold">
              Explore Rooms
            </Link>
            <Link href="/booking" className="btn-outline-gold text-white border-white hover:bg-white hover:text-black">
              Book Now
            </Link>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="bg-[#f5f0e8] py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[#c9a84c] text-5xl font-['Playfair_Display'] leading-none mb-2">&ldquo;</p>
          <p className="font-['Playfair_Display'] text-[#1a1a1a] text-lg md:text-xl italic leading-relaxed">
            Backpackers flock to the infamous charms of the Khao San Road in Bangkok, but this option is a little more refined.
          </p>
          <p className="mt-4 text-sm text-[#666] tracking-widest uppercase font-['Lato']">
            Tom Pucher &mdash; The Guardian Magazine UK
          </p>
        </div>
      </section>

      {/* Intro / About Strip */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-3">About the Hostel</p>
            <h2 className="section-title mb-4">Vintage Stay</h2>
            <div className="section-divider ml-0 mb-6" />
            <p className="text-[#444] text-sm leading-relaxed mb-4">
              Take yourself back in time. Every room has been designed individually with different,
              relaxed vintage themes and are named after local areas in Bangkok.
            </p>
            <ul className="text-[#444] text-sm space-y-2 mb-6">
              <li className="flex items-center gap-2">
                <span className="text-[#c9a84c]">–</span> No curfew / no lock out
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#c9a84c]">–</span> 24hrs reception and night security guard
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#c9a84c]">–</span> Located in Bangkok old town (Phra Nakorn)
              </li>
            </ul>
            <Link href="/rooms" className="btn-gold">
              View All Rooms
            </Link>
          </div>
          <div className="relative aspect-[4/3] rounded overflow-hidden bg-[#e5e0d8]">
            <ImageWithFallback
              src="/images/hero/about-photo.jpg"
              alt="Hostel Common Area"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Address Banner */}
      <section className="bg-[#1a1a1a] py-10 px-4 text-center">
        <p className="text-white/50 text-xs tracking-widest uppercase mb-2">Location</p>
        <p className="text-white text-sm md:text-base">
          Niras Bankoc Cultural Hostel &nbsp;|&nbsp; 204–206 Mahachai Road, Sumranrat, Phra-Nakorn, Bangkok, Thailand 10200
        </p>
        <Link href="/contact" className="mt-4 inline-block text-[#c9a84c] text-xs tracking-widest uppercase hover:underline">
          Contact Us →
        </Link>
      </section>
    </>
  );
}
