import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-cream relative overflow-hidden px-6 pt-8 pb-20 md:py-24">
      {/* ভাসমান চেরি ফুলের ছবি (আপনার assets থেকে বসান) */}
      <img
        src="/src/assets/blossomimg.png"
        alt=""
        className="w-16 absolute top-2 left-4 opacity-85 pointer-events-none"
      />
      <img
        src="/src/assets/cupoftea.png"
        alt=""
        className="w-100 absolute top-14 p-4 right-0 md:right-10 opacity-85 pointer-events-none"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <h1 className="font-serif text-4xl md:text-6xl font-bold text-olive leading-tight">
          A Quiet Bloom <br /> in Every Sip
        </h1>

        <p className="text-darkText/80 text-xs md:text-base mt-4 max-w-xs md:max-w-md leading-relaxed">
          We unite fine matcha with floral touches to create more than tea—a gentle pause in your day—calm, balanced, and quietly crafted, from first sip to last.
        </p>

        {/* বাটন গ্রুপ */}
        <div className="mt-7 flex flex-col sm:flex-row gap-3.5 items-start">
          <button className="bg-olive text-white text-sm font-medium px-7 py-3 rounded-full shadow-sm hover:opacity-90 transition">
            Order Online
          </button>
          <button className="bg-softPink text-white text-sm font-medium px-6 py-3 rounded-full shadow-sm flex items-center gap-2 hover:opacity-90 transition">
            Visit Bloom Bites <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
