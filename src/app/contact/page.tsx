import { Phone, Mail, MapPin } from "lucide-react";

export const metadata = {
  title: "Contact | Niras Bankoc Cultural Hostel",
};

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#1a1a1a] py-16 px-4 text-center">
        <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-3">
          Get in Touch
        </p>
        <h1 className="font-['Playfair_Display'] text-white text-3xl md:text-4xl font-semibold">
          Contact Us
        </h1>
        <div className="w-12 h-px bg-[#c9a84c] mx-auto mt-4" />
      </section>

      {/* Contact Content */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: Info */}
          <div>
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#1a1a1a] mb-6">
              Niras Bankoc Cultural Hostel
            </h2>
            <div className="space-y-5">
              <div className="flex gap-3 text-sm text-[#555]">
                <MapPin size={18} className="text-[#c9a84c] mt-0.5 shrink-0" />
                <div>
                  <p>204–206 Mahachai Road, Sumranrat</p>
                  <p>Phra-Nakorn, Bangkok, Thailand 10200</p>
                </div>
              </div>
              <div className="flex gap-3 text-sm text-[#555]">
                <Phone size={18} className="text-[#c9a84c] mt-0.5 shrink-0" />
                <a href="tel:+6622214442" className="hover:text-[#c9a84c] transition-colors">
                  (+66) 2-221-4442
                </a>
              </div>
              <div className="flex gap-3 text-sm text-[#555]">
                <Mail size={18} className="text-[#c9a84c] mt-0.5 shrink-0" />
                <a href="mailto:Nirasbankoc@gmail.com" className="hover:text-[#c9a84c] transition-colors">
                  Nirasbankoc@gmail.com
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="mt-8">
              <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-3">
                Follow Us
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.facebook.com/petitpeyton"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#555] hover:text-[#c9a84c] transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com/explore/locations/1035529548/petit-peyton-traveloque-cafe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#555] hover:text-[#c9a84c] transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
                  Instagram
                </a>
                <a
                  href="https://wa.me/66850448932"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#555] hover:text-[#c9a84c] transition-colors"
                >
                  <span className="text-xs font-bold w-4 text-center">WA</span>
                  Whatsapp
                </a>
                <a
                  href="https://www.tiktok.com/@nirasbankoc_hostel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#555] hover:text-[#c9a84c] transition-colors"
                >
                  <span className="text-xs font-bold w-4 text-center">TT</span>
                  TikTok
                </a>
              </div>
            </div>
          </div>

          {/* Right: Map embed */}
          <div>
            <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-3">
              How to Find Us
            </p>
            <div className="aspect-[4/3] w-full overflow-hidden rounded border border-[#e5e0d8]">
              <iframe
                title="Niras Bankoc Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.356339577938!2d100.49718591483104!3d13.754396990348745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e298e1c7b90ea1%3A0xef91cbb65e50efe4!2sNiras%20Bankoc%20Cultural%20Hostel!5e0!3m2!1sen!2sth!4v1623456789012!5m2!1sen!2sth"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reservation section */}
      <section className="bg-[#f5f0e8] py-14 px-4 text-center">
        <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-2">
          Reservation
        </p>
        <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#1a1a1a] mb-4">
          Book Your Stay
        </h2>
        <p className="text-[#555] text-sm mb-6 max-w-sm mx-auto">
          Book directly or via our trusted OTA partners below.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://www.booking.com/hotel/th/niraasbaangk-kohsethl.th.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            Booking.com
          </a>
          <a
            href="https://www.hostelworld.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold"
          >
            Hostelworld
          </a>
        </div>
      </section>
    </>
  );
}
