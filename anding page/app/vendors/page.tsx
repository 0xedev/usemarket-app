import type { Metadata } from "next";
import "../landing.css";
import Effects from "../Effects";

export const metadata: Metadata = {
  title: "Sell on usemarket",
  description:
    "Stay where you sell. Put your stall or shop in front of nearby customers in Ibadan, Akure, and Sango Ota while usemarket handles delivery.",
  alternates: {
    canonical: "/vendors",
  },
};

const STORE = "https://play.google.com/store/apps/details?id=";
const VENDOR_APP = "com.usemarket.usemarketvendor";

const ICONS: Record<string, React.ReactNode> = {
  list: <path d="M5 4h14v16H5zM9 9h6M9 12.500h6M9 16h3" />,
  bell: <path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15L6 16zM10 20.500h4" />,
  coins: <path d="M9 10.500c3.3 0 6-1 6-2.500S12.3 5.5 9 5.5 3 6.5 3 8s2.7 2.5 6 2.500zM3 8v4c0 1.5 2.7 2.5 6 2.500M15 8v2.500M21 14c0 1.5-2.7 2.5-6 2.500S9 15.5 9 14s2.7-2.5 6-2.5 6 1 6 2.500zM9 14v3c0 1.5 2.7 2.5 6 2.500s6-1 6-2.500v-3" />,
};

const VENDOR_POINTS = [
  { icon: "list", title: "Put your products up", body: "Add what you sell and keep your shop up to date from your phone." },
  { icon: "bell", title: "Orders come to you", body: "New orders land in the vendor app. Pack them and hand over to the rider." },
  { icon: "coins", title: "Watch your sales add up", body: "Follow your orders and fast, reliable payouts in one place." },
] as const;

export default function VendorsPage() {
  return (
    <div className="lp">
      <Effects />

      <header className="lp-nav lp-nav-static">
        <a className="lp-brand" href="/" aria-label="usemarket home">
          <img src="/usemarket-logo.png" alt="" width="44" height="44" />
          usemarket
        </a>
        <nav aria-label="Main navigation">
          <a href="/">For shoppers</a>
          <a href="/riders">For riders</a>
          <a href="/terms/vendors">Vendor terms</a>
        </nav>
        <a className="lp-btn lp-btn-dark" href={STORE + VENDOR_APP}>Get vendor app</a>
      </header>

      <main>
        <section className="lp-role lp-vendor lp-role-page" id="vendors">
          <div className="lp-wrap lp-role-grid">
            <div className="lp-stage" data-tilt="6" data-reveal>
              <img className="lp-stage-art" src="/market-vendor.webp" width="1536" height="1024" alt="A market stall stacked with fresh produce beside a phone showing the vendor app" />
              <p className="lp-chip lp-chip-a" aria-hidden="true"><i />New order just came in</p>
              <p className="lp-chip lp-chip-b" aria-hidden="true">Packed. Rider on the way</p>
            </div>
            <div className="lp-role-copy" data-reveal>
              <p className="lp-kicker">For vendors</p>
              <h1>Your stall, open to the whole city.</h1>
              <p className="lp-role-lede">
                Stay where you sell. usemarket puts your products in front of customers nearby in
                Ibadan, Akure, and Sango Ota and sends a rider to carry each order to their door.
              </p>
              <ul className="lp-points">
                {VENDOR_POINTS.map((p) => (
                  <li key={p.title}>
                    <span>
                      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {ICONS[p.icon]}
                      </svg>
                    </span>
                    <div><h3>{p.title}</h3><p>{p.body}</p></div>
                  </li>
                ))}
              </ul>
              <div className="lp-role-cta">
                <a className="lp-badge" href={STORE + VENDOR_APP} aria-label="Get the usemarket vendor app on Google Play">
                  <img src="/google-play-badge.png" alt="Get it on Google Play" width="646" height="250" />
                </a>
                <a className="lp-link" href="/terms/vendors">Read the vendor terms</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-wrap">
          <a className="lp-brand" href="/" aria-label="usemarket home">
            <img src="/usemarket-logo.png" alt="" width="44" height="44" />
            usemarket
          </a>
          <nav aria-label="Footer">
            <a href="/">Shop on usemarket</a>
            <a href="/riders">Deliver with us</a>
            <a href="/terms/vendors">Vendor terms</a>
            <a href="https://policy.usemarket.store">Privacy policy</a>
            <a href="mailto:support@usemarket.store">Contact support</a>
          </nav>
          <address>Area 1, Providence Estate, Eleyele, Ibadan, Oyo State, Nigeria.</address>
        </div>
      </footer>
    </div>
  );
}
