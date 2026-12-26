import { Gift } from "lucide-react";

export default function GiftBanner() {
  return (
    <section
      className="relative bg-cover bg-center px-6 py-16 text-white"
      style={{ backgroundImage: "url('/src/assets/')" }}
    >
      {/* লেখা স্পষ্ট রাখার জন্য ডার্ক ওভারলে */}
      <div className="absolute inset-0 bg-black/35"></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <h2 className="font-serif text-3xl md:text-5xl font-bold leading-tight">
          Order with Love, <br /> For your Love!
        </h2>

        <p className="text-white/90 text-xs md:text-sm mt-4 max-w-xs md:max-w-md leading-relaxed">
          From crisp croissants dipped in matcha to soft, floral macarons, these are the bakes our guests can't stop ordering. Fresh from the oven, perfectly green, and made to pair with your favorite latte.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row gap-3.5 items-start">
          <button className="bg-olive text-white text-xs font-medium px-6 py-3 rounded-full inline-flex items-center gap-2">
            Send a Gift Box <Gift size={15} />
          </button>
          <button className="bg-softPink text-white text-xs font-medium px-6 py-3 rounded-full inline-flex items-center gap-2">
            Schedule a Delivery <Gift size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
