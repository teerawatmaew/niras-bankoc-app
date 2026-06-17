"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111] text-white">
      {/* Awards Strip */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-center text-xs tracking-widest uppercase text-[#c9a84c] mb-4">
            Awards &amp; Recognition
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 opacity-70">
            <div className="relative w-16 h-16">
              <Image
                src="/images/awards/guardian.png"
                alt="The Guardian"
                fill
                className="object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <div className="relative w-28 h-10">
              <Image
                src="/images/awards/hoscar.jpg"
                alt="Hoscar Country Winner"
                fill
                className="object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <div className="relative w-16 h-16">
              <Image
                src="/images/awards/booking.jpg"
                alt="Booking.com Award"
                fill
                className="object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <div className="relative w-16 h-16">
              <Image
                src="/images/awards/hostelworld.jpg"
                alt="Hostelworld Award"
                fill
                className="object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <div className="relative w-16 h-16">
              <Image
                src="/images/awards/tripadvisor.png"
                alt="TripAdvisor Certificate of Excellence"
                fill
                className="object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-t border-white/10 py-10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-['Playfair_Display'] text-lg text-[#c9a84c] mb-2">
              Niras Bankoc Cultural Hostel
            </h3>
            <p className="text-white/50 text-xs italic leading-relaxed">
              Savour the past, hear the history and live with culture!
            </p>
          </div>

          {/* Address */}
          <div className="space-y-3">
            <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-3">
              Find Us
            </p>
            <div className="flex gap-2 text-white/70 text-sm">
              <MapPin size={14} className="mt-0.5 shrink-0 text-[#c9a84c]" />
              <span>
                204–206 Mahachai Road, Sumranrat, Phra-Nakorn,
                <br />
                Bangkok, Thailand 10200
              </span>
            </div>
            <div className="flex gap-2 text-white/70 text-sm">
              <Phone size={14} className="mt-0.5 shrink-0 text-[#c9a84c]" />
              <a href="tel:+6622214442" className="hover:text-[#c9a84c] transition-colors">
                (+66) 2-221-4442
              </a>
            </div>
            <div className="flex gap-2 text-white/70 text-sm">
              <Mail size={14} className="mt-0.5 shrink-0 text-[#c9a84c]" />
              <a href="mailto:Nirasbankoc@gmail.com" className="hover:text-[#c9a84c] transition-colors">
                Nirasbankoc@gmail.com
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-3">
              Follow Us
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="https://www.facebook.com/petitpeyton"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 text-sm hover:text-[#c9a84c] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                Facebook
              </a>
              <a
                href="https://www.instagram.com/explore/locations/1035529548/petit-peyton-traveloque-cafe/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 text-sm hover:text-[#c9a84c] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
                Instagram
              </a>
              <a
                href="https://wa.me/66850448932"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 text-sm hover:text-[#c9a84c] transition-colors"
              >
                <span className="text-xs font-bold">WA</span>
                Whatsapp
              </a>
              <a
                href="https://www.tiktok.com/@nirasbankoc_hostel"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 text-sm hover:text-[#c9a84c] transition-colors"
              >
                <span className="text-xs font-bold">TT</span>
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-4">
        <p className="text-center text-white/30 text-xs">
          © {new Date().getFullYear()} Niras Bankoc Cultural Hostel. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
