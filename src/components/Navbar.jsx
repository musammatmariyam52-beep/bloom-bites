import { Menu, Search } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-cream px-5 py-4 flex items-center justify-between sticky top-0 z-50">
      {/* মোবাইল মেনু বাটন */}
      <button className="text-olive md:hidden">
        <Menu size={24} />
      </button>

      {/* ডেস্কটপ মেনু লিংক */}
      <div className="hidden md:flex gap-6 text-sm text-darkText font-medium">
        <a href="#shop" className="hover:text-olive">Shop</a>
        <a href="#categories" className="hover:text-olive">Categories</a>
      </div>

      {/* মাঝের লোগো */}
      <div className="w-10 h-10 rounded-full border border-olive flex items-center justify-center text-olive font-serif font-bold text-xs text-center leading-tight">
        Bloom<br />Bites
      </div>

      {/* ডানপাশের সার্চ ও লিংক */}
      <div className="flex items-center gap-6">
        <div className="hidden md:flex gap-6 text-sm text-darkText font-medium">
          <a href="#about" className="hover:text-olive">About</a>
          <a href="#contact" className="hover:text-olive">Contact</a>
        </div>
        <button className="text-olive">
          <Search size={20} />
        </button>
      </div>
    </nav>
  );
}
