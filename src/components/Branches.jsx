import { useState } from "react";
import { ChevronLeft, ChevronRight, Store } from "lucide-react";
import { branchesData } from "../data/matchaData";

export default function Branches() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? branchesData.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === branchesData.length - 1 ? 0 : c + 1));

  return (
    <section className="bg-cream px-6 py-14 text-center">
      <p className="text-darkText text-xs font-medium">Our Branches</p>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-olive mt-1">
        TOP BloomBites in NYC
      </h2>

      <div className="mt-10 max-w-5xl mx-auto flex items-center justify-center">
        <button
          onClick={prev}
          className="md:hidden w-7 h-7 rounded-full bg-olive text-white flex items-center justify-center mr-3 shrink-0"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {branchesData.map((branch, idx) => (
            <div
              key={branch.id}
              className={`${idx === current ? "block" : "hidden"} md:block border border-olive/60 rounded-t-full p-3 pb-4 w-60 mx-auto`}
            >
              <div className="h-60 rounded-t-full overflow-hidden">
                <img
                  src={branch.image}
                  alt={branch.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between mt-4 px-1">
                <span className="text-darkText font-medium text-sm">
                  {branch.name}
                </span>
                <button className="bg-olive text-white text-xs px-3 py-1 rounded-full inline-flex items-center gap-1">
                  Details <Store size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={next}
          className="md:hidden w-7 h-7 rounded-full bg-olive text-white flex items-center justify-center ml-3 shrink-0"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}
