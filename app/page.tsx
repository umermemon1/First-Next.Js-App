import {
  ArrowRight,
  CreditCard,
  HeadphonesIcon,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserRound,
} from "lucide-react";

const featuredItems = [
  { id: 1, name: "Noir Runner", type: "Sneakers", price: "$129" },
  { id: 2, name: "Midnight Shell", type: "Jacket", price: "$189" },
  { id: 3, name: "Stealth Chrono", type: "Watch", price: "$249" },
  { id: 4, name: "Carbon Tote", type: "Bag", price: "$159" },
];

const features = [
  { id: 1, icon: Truck, title: "Fast Delivery", desc: "Dispatch in 24 hours." },
  {
    id: 2,
    icon: ShieldCheck,
    title: "Secure Checkout",
    desc: "Encrypted payments.",
  },
  {
    id: 3,
    icon: CreditCard,
    title: "Flexible Pay",
    desc: "Card and wallet support.",
  },
  {
    id: 4,
    icon: HeadphonesIcon,
    title: "24/7 Support",
    desc: "Always available.",
  },
];

export default function Home() {
  return (
    <div className="store-page min-h-screen text-zinc-100">
      <div className="page-noise" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/65 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6">
          <a href="#" className="text-lg font-semibold tracking-[0.28em]">
            OBSIDIAN
          </a>

          <div className="hidden items-center gap-10 text-sm md:flex">
            <a href="#" className="nav-link">
              Home
            </a>
            <a href="#" className="nav-link">
              Shop
            </a>
            <a href="#" className="nav-link">
              Featured
            </a>
            <a href="#" className="nav-link">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button className="icon-btn" aria-label="Search">
              <Search size={18} />
            </button>
            <button className="icon-btn" aria-label="Account">
              <UserRound size={18} />
            </button>
            <button className="icon-btn relative" aria-label="Cart">
              <ShoppingBag size={18} />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-white" />
            </button>
            <button className="icon-btn md:hidden" aria-label="Menu">
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-6">
        <section className="grid min-h-[calc(100vh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1.15fr_1fr]">
          <div className="animate-in-up">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.34em] text-zinc-400">
              Dark Collection 2026
            </p>
            <h1 className="max-w-xl text-5xl font-semibold leading-tight md:text-7xl">
              Fully Black
              <span className="block text-zinc-400">Premium Essentials</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-300">
              Elevated everyday products with a sharp monochrome design
              language. Built for modern style, comfort, and performance.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="cta-primary">
                Shop Now
                <ArrowRight size={16} />
              </button>
              <button className="cta-secondary">Browse Collection</button>
            </div>
          </div>

          <div className="hero-panel animate-in-float">
            <div className="hero-tag">Top Pick</div>
            <h2 className="mt-4 text-2xl font-semibold">Noir Motion Jacket</h2>
            <p className="mt-2 text-sm text-zinc-300">
              Lightweight shell with weather resistance and clean black profile.
            </p>
            <div className="hero-media mt-8" />
            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm text-zinc-400">Limited Edition</span>
              <span className="text-xl text-pink-400 font-semibold">$189</span>
            </div>
          </div>
        </section>

        <section className="grid gap-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <article
              key={feature.id}
              className="feature-card animate-in-up"
              style={{ animationDelay: `${index * 110}ms` }}
            >
              <feature.icon size={20} />
              <h3 className="mt-4 text-lg font-medium">{feature.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{feature.desc}</p>
            </article>
          ))}
        </section>

        <section className="py-14">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                Store
              </p>
              <h2 className="mt-2 text-3xl font-semibold md:text-4xl">
                Featured Items
              </h2>
            </div>
            <a href="#" className="text-sm text-zinc-400 hover:text-white">
              View all
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredItems.map((item, index) => (
              <article
                key={item.id}
                className="product-card animate-in-up"
                style={{ animationDelay: `${index * 130}ms` }}
              >
                <div className="product-media" />
                <p className="mt-5 text-xs uppercase tracking-[0.25em] text-zinc-500">
                  {item.type}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{item.name}</h3>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-zinc-300">{item.price}</p>
                  <button className="mini-icon-btn" aria-label="Add to cart">
                    <ShoppingBag size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="subscribe-wrap my-14 animate-in-up rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-semibold md:text-4xl">
            Subscribe by Email
          </h2>
          <p className="mt-3 max-w-2xl text-zinc-300">
            Receive launch Alerts, Seasonal drops, and Members-only discounts.
          </p>
          <form className="mt-8 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="email-input"
              aria-label="Email address"
            />
            <button type="submit" className="cta-primary">
              Subscribe
              <ArrowRight size={16} />
            </button>
          </form>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
          <p>� 2026 OBSIDIAN. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <a href="#" className="hover:text-white">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
