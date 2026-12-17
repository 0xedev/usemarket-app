import type { Metadata } from "next";
import "../landing.css";
import Effects from "../Effects";

export const metadata: Metadata = {
  title: "Deliver with usemarket",
  description:
    "Turn your bike into steady runs across Ibadan, Akure, and Sango Ota. See pickup, drop-off, and estimated earnings before you accept.",
  alternates: {
    canonical: "/riders",
  },
};

const STORE = "https://play.google.com/store/apps/details?id=";
const RIDER_APP = "usemarket.rider";

const ICONS: Record<string, React.ReactNode> = {
  eye: <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 100-6 3 3 0 000 6z" />,
  route: <path d="M6 8.500a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM18 20.500a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM6 8.500V14a3 3 0 003 3h6.500M13 3.500h2a3 3 0 013 3v9" />,
  coins: <path d="M9 10.500c3.3 0 6-1 6-2.500S12.3 5.5 9 5.5 3 6.5 3 8s2.7 2.5 6 2.500zM3 8v4c0 1.5 2.7 2.5 6 2.500M15 8v2.500M21 14c0 1.5-2.7 2.5-6 2.500S9 15.5 9 14s2.7-2.5 6-2.5 6 1 6 2.500zM9 14v3c0 1.5 2.7 2.5 6 2.500s6-1 6-2.500v-3" />,
};

const RIDER_POINTS = [
  { icon: "eye", title: "See the job before you take it", body: "Pickup point, delivery area and estimated earnings are shown before you accept." },
  { icon: "route", title: "Pick up, drop off", body: "Collect the sealed order and hand it over at the customer's door." },
  { icon: "coins", title: "Know what you've made", body: "Delivery earnings and tips show up clearly in the rider app." },
] as const;

export default function RidersPage() {
  return (
    <div className="lp">
      <Effects />

      <header className="lp-nav lp-nav-static lp-nav-on-dark">
        <a className="lp-brand" href="/" aria-label="usemarket home">
          <img src="/usemarket-logo.png" alt="" width="44" height="44" />
          usemarket
        </a>
        <nav aria-label="Main navigation">
          <a href="/">For shoppers</a>
          <a href="/vendors">For vendors</a>
          <a href="/terms/riders">Rider terms</a>
        </nav>
        <a className="lp-btn lp-btn-web" href={STORE + RIDER_APP}>Get rider app</a>
      </header>

      <main>
        <section className="lp-role lp-rider lp-role-page" id="riders">
          <div className="lp-wrap lp-role-grid">
            <div className="lp-role-copy" data-reveal>
              <p className="lp-kicker">For riders</p>
              <h1>Ride. Deliver. Earn.</h1>
              <p className="lp-role-lede">
                Turn your bike into steady runs across Ibadan, Akure, and Sango Ota. The rider app
                sends you deliveries nearby and shows you what each one pays.
              </p>
              <ul className="lp-points">
                {RIDER_POINTS.map((p) => (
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
                <a className="lp-badge" href={STORE + RIDER_APP} aria-label="Get the usemarket rider app on Google Play">
                  <img src="/google-play-badge.png" alt="Get it on Google Play" width="646" height="250" />
                </a>
                <a className="lp-link" href="/terms/riders">Read the rider terms</a>
              </div>
            </div>
            <div className="lp-stage" data-tilt="6" data-reveal>
              <img className="lp-stage-art" src="/market-rider.webp" width="1536" height="1024" alt="A usemarket rider standing beside a green delivery scooter" />
              <p className="lp-chip lp-chip-a" aria-hidden="true"><i />New delivery nearby</p>
              <p className="lp-chip lp-chip-b" aria-hidden="true">Delivered. Earnings added</p>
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
            <a href="/vendors">Sell on usemarket</a>
            <a href="/terms/riders">Rider terms</a>
            <a href="https://policy.usemarket.store">Privacy policy</a>
            <a href="mailto:support@usemarket.store">Contact support</a>
          </nav>
          <address>Area 1, Providence Estate, Eleyele, Ibadan, Oyo State, Nigeria.</address>
        </div>
      </footer>
    </div>
  );
}
