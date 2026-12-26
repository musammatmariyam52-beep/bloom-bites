import { Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-olive text-white px-6 py-10 text-center">
      <div className="w-12 h-12 mx-auto rounded-full border border-white/80 flex items-center justify-center font-serif font-bold text-xs leading-tight">
        Bloom<br />Bites
      </div>

      <div className="flex justify-center gap-6 text-xs mt-6 text-white/90">
        <a href="#shop" className="hover:underline">Shop</a>
        <a href="#categories" className="hover:underline">Categories</a>
        <a href="#about" className="hover:underline">About</a>
        <a href="#contact" className="hover:underline">Contact</a>
      </div>

      <div className="flex justify-center items-center gap-5 mt-6 text-white/90">
        <a href="tel:+1234567890" aria-label="Phone">
          <Phone size={16} />
        </a>

        {/* Facebook SVG */}
        <a href="#facebook" aria-label="Facebook">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
        </a>

        <a href="mailto:hello@bloombites.com" aria-label="Email">
          <Mail size={16} />
        </a>

        {/* Instagram SVG */}
        <a href="#instagram" aria-label="Instagram">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
        </a>
      </div>

      <p className="text-[10px] text-white/75 mt-6">
        © 2025 BloomBites LLC. All rights reserved.
      </p>
    </footer>
  );
}
