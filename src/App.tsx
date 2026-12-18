import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Heart,
  MapPin,
  Home as HomeIcon,
  ArrowUpRight,
  Info,
  Sparkles,
} from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/liznailsonly/";
const THREADS_URL = "https://www.threads.com/@liznailsonly";
const PHONE_DISPLAY = "832-561-6748";
const TEL_HREF = "tel:+18325616748";

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const ThreadsIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 12a7 7 0 1 0-7 7c2.4 0 4.3-1.1 5.1-2.6" />
    <path d="M15.5 12a3.5 3.5 0 1 0-3.5 3.5c1.8 0 3.5-1.1 3.5-2.8V9.8" />
  </svg>
);

type GalleryPhoto = {
  id: string;
  label: string;
  image: string;
  tall?: boolean;
};

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Nail Gallery", href: "#gallery" },
  { label: "About Liz", href: "#about" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g1",
    label: "Sample Inspiration · Glossy Rose Almond",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
    tall: true,
  },
  {
    id: "g2",
    label: "Sample Inspiration · Soft Nude Manicure",
    image:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "g3",
    label: "Sample Inspiration · French Detail",
    image:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85",
    tall: true,
  },
  {
    id: "g4",
    label: "Sample Inspiration · Chrome Shine",
    image:
      "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "g5",
    label: "Sample Inspiration · Blush Set",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "g6",
    label: "Sample Inspiration · Editorial Finish",
    image:
      "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85",
    tall: true,
  },
];

const SOCIAL_PLACEHOLDERS = [
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=700&q=80",
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || lightbox ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, lightbox]);

  return (
    <div className="min-h-screen bg-warmwhite text-charcoal font-sans">
      {/* 3. Sticky Navigation Bar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-warmwhite/95 backdrop-blur-md border-b border-blush shadow-sm"
            : "bg-palepink/90 backdrop-blur-sm border-b border-nude/50"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <span className="font-serif text-xl sm:text-2xl tracking-[0.14em] text-charcoal font-medium">
              LIZ NAILS ONLY
            </span>
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="text-rose inline-flex"
            >
              <Heart className="w-4 h-4 fill-rose text-rose" aria-hidden="true" />
            </motion.span>
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] text-charcoal/85 hover:text-rose transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Liz Nails Only on Instagram"
              className="p-2 rounded-full text-rose hover:bg-blush transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href="#booking"
              className="inline-flex items-center gap-2 bg-rose text-white text-xs uppercase tracking-[0.18em] px-5 py-3 rounded-full hover:bg-charcoal transition-colors shadow-sm"
            >
              BOOK AN APPOINTMENT
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 text-charcoal hover:text-rose transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Hamburger Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-palepink text-charcoal flex flex-col justify-between px-8 py-10"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl tracking-[0.14em]">LIZ NAILS ONLY</span>
                <Heart className="w-4 h-4 fill-rose text-rose" />
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-charcoal hover:text-rose"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-4xl hover:text-rose transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-nude pt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-rose font-medium">
                $20 non-refundable deposit required · Pasadena, TX 77506
              </p>
              <a
                href="#booking"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center bg-rose text-white py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium"
              >
                BOOK AN APPOINTMENT
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 4. Hero Section */}
        <section
          id="home"
          className="relative min-h-[86vh] flex items-center overflow-hidden bg-palepink"
        >
          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1800&q=85"
            alt="Close-up editorial manicure with glossy finish"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-palepink/95 via-palepink/80 to-blush/35" />

          {/* Gentle floating decorative hearts */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:flex absolute top-28 right-16 w-12 h-12 rounded-full bg-warmwhite/85 items-center justify-center text-rose shadow-md pointer-events-none"
          >
            <Heart className="w-5 h-5 fill-rose/30" />
          </motion.div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-20 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
              className="max-w-2xl space-y-6"
            >
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-rose font-semibold bg-warmwhite/85 px-4 py-1.5 rounded-full border border-nude">
                <MapPin className="w-3.5 h-3.5" />
                PASADENA, TEXAS
              </p>

              <p className="font-serif text-lg sm:text-xl tracking-[0.22em] uppercase text-charcoal/85">
                LIZ NAILS ONLY
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.03] text-charcoal font-normal">
                YOUR NAILS.
                <br />
                YOUR STYLE.
                <br />
                <span className="italic text-rose">YOUR MOMENT.</span>
              </h1>

              <p className="text-base sm:text-lg text-charcoal/85 max-w-lg leading-relaxed">
                Beautiful nails, creative details, and a little extra love in every set.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2 bg-rose text-white px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors shadow-sm"
                >
                  BOOK YOUR APPOINTMENT
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-2 bg-warmwhite text-charcoal border border-nude px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-blush transition-colors"
                >
                  EXPLORE NAIL GALLERY
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 5. Brand Introduction */}
        <section className="py-24 lg:py-32 bg-warmwhite">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6 overflow-hidden rounded-3xl aspect-[4/5] bg-palepink border border-nude shadow-sm"
            >
              <img
                src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1100&q=85"
                alt="Editorial manicure styling"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-rose text-xs uppercase tracking-[0.24em] font-medium">
                <Sparkles className="w-4 h-4" />
                Personal Nail Artistry
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl leading-[1.06] text-charcoal font-normal">
                MORE THAN JUST A <span className="italic text-rose">NAIL SET.</span>
              </h2>
              <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed">
                Welcome to Liz Nails Only, where creativity meets personal style. Explore nail
                looks, discover inspiration, and find a little something that makes your next set
                feel uniquely yours.
              </p>
              <div className="pt-2 flex items-center gap-3 text-rose">
                <Heart className="w-5 h-5 fill-blush" />
                <span className="font-serif italic text-xl">
                  Thoughtful details in Pasadena, TX 77506
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 6. Nail Gallery / Portfolio */}
        <section id="gallery" className="py-24 lg:py-32 bg-palepink/65 border-y border-blush">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.24em] text-rose font-semibold">
                  Find your next favorite set.
                </p>
                <h2 className="font-serif text-4xl sm:text-6xl text-charcoal font-normal">
                  THE NAIL GALLERY
                </h2>
                <p className="text-xs text-charcoal/65">
                  Sample inspiration placeholders until real portfolio photos are supplied.
                </p>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-rose text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors self-start md:self-auto shadow-sm"
              >
                <InstagramIcon className="w-4 h-4" />
                FOLLOW ON INSTAGRAM
              </a>
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {GALLERY_PHOTOS.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightbox(photo)}
                  className={`group relative block w-full overflow-hidden rounded-3xl bg-warmwhite border border-nude shadow-sm hover:shadow-xl transition-all ${
                    photo.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={photo.label}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-charcoal/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5 text-white">
                    <span className="text-xs tracking-wide font-medium">{photo.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 7. About Liz Section */}
        <section id="about" className="py-24 lg:py-32 bg-warmwhite">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative">
              <div className="absolute -inset-3 bg-blush rounded-[2.25rem] -rotate-2 -z-10" />
              <div className="overflow-hidden rounded-[2rem] aspect-[4/5] bg-palepink border border-nude shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85"
                  alt="Nail artist studio placeholder for Liz"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs uppercase tracking-[0.22em] text-rose font-semibold bg-palepink px-4 py-1.5 rounded-full border border-blush">
                  Licensed Nail Technician
                </span>
                <span className="text-xs uppercase tracking-[0.22em] text-charcoal/75 bg-nude/50 px-4 py-1.5 rounded-full">
                  Pasadena, TX
                </span>
              </div>

              <h2 className="font-serif text-4xl sm:text-6xl text-charcoal font-normal">
                MEET YOUR NAIL <span className="italic text-rose">ARTIST.</span>
              </h2>

              <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed">
                Hi, I&apos;m Liz! I&apos;m a licensed nail technician based in Pasadena, Texas.
                Liz Nails Only is all about celebrating personal style through beautiful nails and
                creative details. I look forward to helping you find a look you&apos;ll love.
              </p>

              <a
                href="#booking"
                className="inline-flex items-center gap-2 bg-rose text-white px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors"
              >
                Book With Liz 💘
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 8. Booking Section */}
        <section id="booking" className="py-24 bg-blush/55 border-y border-nude">
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-warmwhite rounded-[2.25rem] border border-nude p-8 sm:p-14 shadow-xl shadow-rose/10 text-center space-y-7">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.26em] text-rose font-semibold">
                  Direct Booking
                </p>
                <h2 className="font-serif text-4xl sm:text-6xl text-charcoal font-normal">
                  READY FOR YOUR NEXT SET?
                </h2>
                <p className="text-base sm:text-lg text-charcoal/80 max-w-xl mx-auto">
                  Let&apos;s get your next nail appointment on the calendar. Reach out directly to
                  book.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 text-left bg-palepink/70 rounded-2xl p-6 border border-blush">
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-rose font-semibold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Location
                  </p>
                  <p className="text-sm font-medium text-charcoal">Pasadena, TX 77506</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-rose font-semibold flex items-center gap-1.5">
                    <HomeIcon className="w-3.5 h-3.5" /> Studio
                  </p>
                  <p className="text-sm font-medium text-charcoal">Home-based</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-rose font-semibold flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5" /> Deposit
                  </p>
                  <p className="text-sm font-medium text-charcoal">
                    $20 non-refundable deposit required
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-rose text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors shadow-sm"
                >
                  <InstagramIcon className="w-4 h-4" />
                  BOOK VIA INSTAGRAM
                </a>
                <a
                  href={TEL_HREF}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-palepink text-charcoal border border-rose/40 px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-blush transition-colors"
                >
                  <Phone className="w-4 h-4 text-rose" />
                  CALL / TEXT {PHONE_DISPLAY}
                </a>
              </div>

              <p className="text-xs sm:text-sm text-rose font-medium">
                A $20 non-refundable deposit is required.
              </p>
            </div>
          </div>
        </section>

        {/* 9. Instagram & Social Section */}
        <section className="py-24 bg-warmwhite">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-rose text-sm font-medium">
                  <InstagramIcon className="w-4 h-4" />
                  <span>@liznailsonly</span>
                </div>
                <h2 className="font-serif text-4xl sm:text-5xl text-charcoal font-normal">
                  FOLLOW THE NAIL JOURNEY.
                </h2>
                <p className="text-charcoal/75 max-w-lg">
                  Explore nail inspiration, new looks, and updates from Liz Nails Only.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-rose text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  Follow on Instagram
                </a>
                <a
                  href={THREADS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-palepink text-charcoal border border-nude px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-blush transition-colors"
                >
                  <ThreadsIcon className="w-4 h-4" />
                  Threads (@liznailsonly)
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {SOCIAL_PLACEHOLDERS.map((src, idx) => (
                <a
                  key={idx}
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group aspect-square overflow-hidden rounded-2xl bg-palepink border border-nude"
                >
                  <img
                    src={src}
                    alt={`Instagram placeholder ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Minimal Contact Section */}
        <section id="contact" className="py-20 bg-palepink/70 border-t border-blush">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
            <h2 className="font-serif text-3xl sm:text-5xl text-charcoal font-normal">
              Liz Nails Only
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-charcoal/85">
              <span>Pasadena, TX 77506</span>
              <span>·</span>
              <a href={TEL_HREF} className="underline text-rose font-medium">
                {PHONE_DISPLAY}
              </a>
              <span>·</span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-rose"
              >
                Instagram: @liznailsonly
              </a>
              <span>·</span>
              <a
                href={THREADS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-rose"
              >
                Threads: @liznailsonly
              </a>
            </div>
            <a
              href="#booking"
              className="inline-flex items-center gap-2 bg-rose text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors"
            >
              Book Your Appointment
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="bg-rose text-warmwhite pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-3 gap-10 pb-12 border-b border-warmwhite/20">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl tracking-[0.14em] text-white">
                LIZ NAILS ONLY
              </span>
              <Heart className="w-4 h-4 fill-blush text-blush" />
            </div>
            <p className="font-serif italic text-blush text-lg">
              Beautiful nails. Personal style. All love.
            </p>
            <p className="text-sm text-warmwhite/85">Pasadena, Texas</p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-xs uppercase tracking-[0.22em] text-blush font-semibold mb-3">
              Navigation
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-blush transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <p className="text-xs uppercase tracking-[0.22em] text-blush font-semibold">
              Connect
            </p>
            <a href={TEL_HREF} className="block hover:text-blush">
              {PHONE_DISPLAY}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-blush"
            >
              <InstagramIcon className="w-4 h-4" />
              Instagram (@liznailsonly)
            </a>
            <a
              href={THREADS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-blush"
            >
              <ThreadsIcon className="w-4 h-4" />
              Threads (@liznailsonly)
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8 text-center text-xs text-warmwhite/80">
          © 2026 Liz Nails Only. All rights reserved.
        </div>
      </footer>

      {/* Gallery Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[70] bg-charcoal/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-warmwhite text-charcoal max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="aspect-[4/3] bg-palepink">
                <img
                  src={lightbox.image}
                  alt={lightbox.label}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-serif text-2xl">{lightbox.label}</p>
                <div className="flex items-center gap-3">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-rose text-white px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em]"
                  >
                    DM to Book
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label="Close lightbox"
                    className="p-2 text-charcoal/70 hover:text-charcoal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}