import ImageWithFallback from "@/components/ImageWithFallback";

export const metadata = {
  title: "Gallery | Niras Bankoc Cultural Hostel",
};

// Placeholder gallery items – replace src with your actual images
const galleryImages = [
  { src: "/images/gallery/gallery-01.jpg", alt: "Hostel Entrance" },
  { src: "/images/gallery/gallery-02.jpg", alt: "Common Room" },
  { src: "/images/gallery/gallery-03.jpg", alt: "Dorm Room" },
  { src: "/images/gallery/gallery-04.jpg", alt: "Private Room" },
  { src: "/images/gallery/gallery-05.jpg", alt: "Bathroom" },
  { src: "/images/gallery/gallery-06.jpg", alt: "Rooftop Area" },
  { src: "/images/gallery/gallery-07.jpg", alt: "Corridor" },
  { src: "/images/gallery/gallery-08.jpg", alt: "Library Corner" },
  { src: "/images/gallery/gallery-09.jpg", alt: "Lounge Area" },
  { src: "/images/gallery/gallery-10.jpg", alt: "Neighbourhood" },
  { src: "/images/gallery/gallery-11.jpg", alt: "Reception" },
  { src: "/images/gallery/gallery-12.jpg", alt: "Room Detail" },
];

export default function GalleryPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#1a1a1a] py-16 px-4 text-center">
        <p className="text-xs tracking-widest uppercase text-[#c9a84c] mb-3">
          Visual Tour
        </p>
        <h1 className="font-['Playfair_Display'] text-white text-3xl md:text-4xl font-semibold">
          Gallery
        </h1>
        <div className="w-12 h-px bg-[#c9a84c] mx-auto mt-4" />
      </section>

      {/* Gallery Grid */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`relative bg-[#d5cfc7] overflow-hidden ${
                i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
              }`}
            >
              <ImageWithFallback
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
              {/* Placeholder overlay */}
              <div className="absolute inset-0 flex items-end p-2">
                <span className="text-white/0 hover:text-white/80 text-xs bg-black/40 px-2 py-0.5 transition-all">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-[#aaa] text-xs mt-8 tracking-widest uppercase">
          Add your photos to{" "}
          <code className="text-[#c9a84c]">public/images/gallery/</code>
        </p>
      </section>
    </>
  );
}
