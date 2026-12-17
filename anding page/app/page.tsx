import "./landing.css";
import Effects from "./Effects";
import MarketScene from "./scene/MarketScene";

const STORE = "https://play.google.com/store/apps/details?id=";
const WEB_APP = "https://app.usemarket.store";
const WHATSAPP = "https://wa.me/message/JQ5GZ2TAK6JFA1";
const CUSTOMER_APP = "usemarket.store";

function DownloadCustomer() {
  return (
    <a className="lp-badge" href={STORE + CUSTOMER_APP} aria-label="Get the usemarket app on Google Play">
      <img src="/google-play-badge.png" alt="Get it on Google Play" width="646" height="250" />
    </a>
  );
}

function Brand() {
  return (
    <a className="lp-brand" href="/" aria-label="usemarket home">
      <img src="/usemarket-logo.png" alt="" width="44" height="44" />
      usemarket
    </a>
  );
}

function WhatsAppLink({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <a className={className} href={WHATSAPP}>
      <img src="/whatsapp-mark.svg" alt="" width="22" height="22" />
      {children}
    </a>
  );
}

const ICONS: Record<string, React.ReactNode> = {
  list: <path d="M5 4h14v16H5zM9 9h6M9 12.500h6M9 16h3" />,
  camera: <path d="M4 8h3l2-3h6l2 3h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1zM12 17a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" />,
  bike: <path d="M5.5 19a3 3 0 100-6 3 3 0 000 6zM18.5 19a3 3 0 100-6 3 3 0 000 6zM8.5 16h6l2-7h-3M16.5 9l2 7M5.5 16l3-5h5M7 8h4" />,
  shield: <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3zM9 12l2 2 4-4" />,
  coins: <path d="M9 10.500c3.3 0 6-1 6-2.500S12.3 5.5 9 5.5 3 6.5 3 8s2.7 2.5 6 2.500zM3 8v4c0 1.5 2.7 2.5 6 2.500M15 8v2.500M21 14c0 1.5-2.7 2.5-6 2.500S9 15.5 9 14s2.7-2.5 6-2.5 6 1 6 2.500zM9 14v3c0 1.5 2.7 2.5 6 2.500s6-1 6-2.500v-3" />,
  leaf: <path d="M5 19C5 10 10 5 20 4.5 19.5 14.5 14.5 19 5 19zM5 19l8.5-8.5" />,
};

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

const TICKER = [
  "Fresh pepper",
  "Tomatoes",
  "Yam",
  "Plantain",
  "Garri",
  "Rice & beans",
  "Eggs",
  "Palm oil",
  "Provisions",
  "Bread",
];

const STEPS = [
  {
    icon: "list",
    title: "Send your list like a normal human",
    body: "₦3,000 fresh pepper, 2 tubers of yam, 1 crate of eggs. Tap in the app or type it on WhatsApp the way you’d tell your market woman.",
  },
  {
    icon: "camera",
    title: "Picked fresh—never guessed",
    body: "Our market shoppers inspect every tomato, yam, and bunch of plantain by hand and snap a photo of your basket before it leaves the market.",
  },
  {
    icon: "bike",
    title: "At your door before the stew pot heats up",
    body: "Fair local market prices, sealed bags, and a rider at your gate—without you stepping into the sun once.",
  },
] as const;

const GUARANTEES = [
  {
    icon: "leaf",
    title: "Hand-picked from trusted stalls",
    body: "We source directly from vetted anchor traders across Bodija, Oja Oba, and neighborhood markets—never leftover stock.",
  },
  {
    icon: "camera",
    title: "Photo proof before dispatch",
    body: "See your fresh produce basket before the bag is sealed and handed to the rider.",
  },
  {
    icon: "shield",
    title: "Fair prices & instant replacement",
    body: "No sneaky app markups. If anything arrives bruised or wrong, we refund or replace it with zero argument.",
  },
] as const;

export default function Home() {
  return (
    <div className="lp">
      <link rel="preload" href="/fonts/bricolage.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/fonts/dm-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/market-poster.webp" as="image" media="(min-width: 861px)" />
      <link rel="preload" href="/market-poster-mobile.webp" as="image" media="(max-width: 860px)" />
      <Effects />

      <header className="lp-nav">
        <Brand />
        <nav aria-label="Main navigation">
          <a href="#whatsapp">Order on WhatsApp</a>
          <a href="#how">How it works</a>
          <a href="#trust">Freshness Guarantee</a>
        </nav>
        <a className="lp-btn lp-btn-dark" href={WEB_APP}>Order now</a>
      </header>

      <main>
        <section className="lp-hero">
          <MarketScene />
          <div className="lp-hero-copy">
            <p className="lp-pill"><i />Delivering in Ibadan, Akure &amp; Sango Ota</p>
            <h1>
              Market without{" "}
              <span className="lp-strike">
                stress
                <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M4 26C40 8 62 34 98 18s52 14 88 2 62 12 110-4" /></svg>
              </span>
              <b>.</b>
            </h1>
            <p className="lp-lede">
              Your Saturday wasn’t meant for fighting traffic, dragging heavy bags, and haggling under
              the sun. Send your market list—we pick it fresh from trusted stalls and bring it
              straight to your kitchen.
            </p>
            <div className="lp-actions">
              <WhatsAppLink className="lp-btn lp-btn-wa">Order on WhatsApp</WhatsAppLink>
              <a className="lp-btn lp-btn-web" href={WEB_APP}>Shop on Web</a>
              <DownloadCustomer />
            </div>
          </div>
          <p className="lp-live" aria-hidden="true"><i />The market is open. Move your mouse to look around</p>
        </section>

        <div className="lp-ticker" aria-label="Fresh market staples you can order">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {TICKER.map((item) => <li key={item}>{item}</li>)}
            </ul>
          ))}
        </div>

        <section className="lp-wa-section" id="whatsapp">
          <div className="lp-wrap">
            <div className="lp-wa lp-wa-hero" data-reveal>
              <div className="lp-wa-copy">
                <p className="lp-kicker">No app? No wahala.</p>
                <h2>Type it the way you’d tell your market woman.</h2>
                <p>
                  Send your list on WhatsApp in one message. Ayo confirms your exact basket and
                  locked market price in seconds—then sends one link to pay and track your rider live.
                </p>
                <div className="lp-wa-actions">
                  <WhatsAppLink className="lp-btn lp-btn-wa">Order on WhatsApp</WhatsAppLink>
                  <a className="lp-btn lp-btn-web" href={WEB_APP}>Open Web App</a>
                </div>
              </div>

              <div className="lp-wa-demo">
                <div className="lp-chat" aria-label="Example WhatsApp market order">
                  <p className="lp-chat-user">
                    “₦3,000 fresh pepper, 2 tubers of yam, 1 crate of eggs, and 2 bunches ripe plantain”
                  </p>
                  <div className="lp-chat-ayo">
                    <strong>Ayo · usemarket</strong>
                    <p>
                      Got it! Picked fresh from trusted market stalls — <b>₦18,400</b> locked total.
                    </p>
                    <a className="lp-chat-link" href={WEB_APP}>Pay &amp; track live on web →</a>
                  </div>
                </div>
                <figure>
                  <img src="/whatsapp-order.svg" width="144" height="144" alt="QR code that opens a WhatsApp chat with usemarket" loading="lazy" />
                  <figcaption>Scan to chat</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="lp-how" id="how">
          <div className="lp-wrap">
            <header className="lp-head" data-reveal>
              <p className="lp-kicker">How it works</p>
              <h2>Keep your weekend. We’ll do the market run.</h2>
            </header>
            <ol className="lp-steps">
              {STEPS.map((s, i) => (
                <li key={s.title} data-reveal data-tilt="5" style={{ transitionDelay: i * 90 + "ms" }}>
                  <span className="lp-step-no">{i + 1}</span>
                  <span className="lp-step-icon"><Icon name={s.icon} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lp-role lp-trust" id="trust">
          <div className="lp-wrap lp-role-grid">
            <div className="lp-stage" data-tilt="6" data-reveal>
              <img className="lp-stage-art" src="/market-vendor.webp" width="1536" height="1024" alt="Fresh market produce inspected and packed for delivery" loading="lazy" />
              <p className="lp-chip lp-chip-a" aria-hidden="true"><i />Basket photo verified</p>
              <p className="lp-chip lp-chip-b" aria-hidden="true">Sealed &amp; rider on the way</p>
            </div>
            <div className="lp-role-copy" data-reveal>
              <p className="lp-kicker">Why usemarket exists</p>
              <h2>For the people who keep the house running.</h2>
              <p className="lp-role-lede">
                Every week, millions of Nigerians lose half a Saturday to sun, gridlock, and hauling
                heavy bags from Bodija, Oja Oba, or Sango Ota. Your time is worth more than market
                stress—and your parents shouldn’t have to carry heavy foodstuff in the heat just to
                eat fresh. We’re building the market you trust enough to send in your place.
              </p>
              <ul className="lp-points">
                {GUARANTEES.map((g) => (
                  <li key={g.title}>
                    <span><Icon name={g.icon} /></span>
                    <div>
                      <h3>{g.title}</h3>
                      <p>{g.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="lp-cities" aria-label="Where usemarket delivers">
          <p className="lp-kicker" data-reveal>Now delivering in</p>
          <ul data-reveal>
            <li>Ibadan</li>
            <li>Akure</li>
            <li>Sango Ota</li>
          </ul>
        </section>

        <section className="lp-apps" id="order">
          <div className="lp-wrap">
            <div className="lp-apps-panel" data-reveal>
              <img className="lp-apps-art" src="/market-hero.webp" width="1536" height="1024" alt="" loading="lazy" />
              <div className="lp-apps-copy">
                <h2>Oya, skip the market run.</h2>
                <p>Fresh foodstuff, fair market prices, zero wahala. Order in 60 seconds—on WhatsApp, the web, or Android.</p>
              </div>
              <div className="lp-close-actions">
                <WhatsAppLink className="lp-btn lp-btn-wa">Order on WhatsApp</WhatsAppLink>
                <a className="lp-btn lp-btn-web" href={WEB_APP}>Open Web App</a>
                <DownloadCustomer />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-wrap">
          <Brand />
          <nav aria-label="Footer">
            <a href="/vendors">Sell on usemarket</a>
            <a href="/riders">Deliver with us</a>
            <a href="/terms">Terms</a>
            <a href="https://policy.usemarket.store">Privacy policy</a>
            <a href="mailto:support@usemarket.store">Contact support</a>
          </nav>
          <address>Area 1, Providence Estate, Eleyele, Ibadan, Oyo State, Nigeria.</address>
        </div>
      </footer>
    </div>
  );
}
