import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { pastriesData } from "../data/matchaData";

export default function FeaturedBakes() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? pastriesData.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === pastriesData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-white relative overflow-hidden px-6 py-14">
      {/* ডানপাশের বড় চেরি ফুলের ব্যাকগ্রাউন্ড */}
      <img
        src="/src/assets/blossomimg.png"
        alt=""
        className="w-48 absolute right-[-40px] top-44 opacity-60 pointer-events-none"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <p className="text-darkText text-xs font-medium tracking-wide">
          Featured Matcha Bakes
        </p>
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-olive mt-1 leading-snug">
          Little Bites, Big Matcha <br /> Moments
        </h2>

        <p className="text-darkText/80 text-xs md:text-sm mt-3 max-w-xs md:max-w-md leading-relaxed">
          From crisp croissants dipped in matcha to soft, floral macarons, these are the bakes our guests can't stop ordering. Fresh from the oven, perfectly green, and made to pair with your favorite latte.
        </p>

        <button className="mt-6 bg-olive text-white text-sm font-medium px-6 py-2.5 rounded-full inline-flex items-center gap-1.5 hover:opacity-90 transition">
          View All Pastries <ChevronRight size={16} />
        </button>

        {/* মোবাইল স্লাইডার এবং ডেস্কটপ গ্রিড */}
        <div className="mt-10 relative flex items-center justify-center">
          <button
            onClick={prevSlide}
            className="md:hidden w-7 h-7 rounded-full bg-olive text-white flex items-center justify-center mr-3 shrink-0"
          >
            <ChevronLeft size={16} />
          </button>

          {/* মোবাইলে ১টি কার্ড, ডেস্কটপে সবগুলো কার্ড */}
          <div className="w-56 md:w-full grid grid-cols-1 md:grid-cols-3 gap-6">
            {pastriesData.map((item, index) => (
              <div
                key={item.id}
                className={`${index === currentIndex ? "block" : "hidden"} md:block`}
              >
                <div className="aspect-square rounded-2xl overflow-hidden bg-cream">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-darkText font-medium text-sm mt-3 leading-snug">
                  {item.name}
                </h3>
                <p className="text-darkText font-bold text-sm mt-1">
                  {item.price}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="md:hidden w-7 h-7 rounded-full bg-olive text-white flex items-center justify-center ml-3 shrink-0"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
