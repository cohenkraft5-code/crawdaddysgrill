"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Clock3,
  ExternalLink,
  Camera,
  MapPin,
  Menu as MenuIcon,
  Phone,
  Search,
  Star,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { menuGroups } from "./menu-data";

const photos = [
  { src: "/images/scallops.jpg", alt: "Pan-seared scallops with greens and grilled bread", label: "Pan-seared scallops" },
  { src: "/images/stuffed.jpg", alt: "Crawdaddy's stuffed entree with garden salad", label: "A house original" },
  { src: "/images/lamb.jpg", alt: "Royal Street rack of lamb with broccoli", label: "Royal St. rack of lamb" },
  { src: "/images/oysters.jpg", alt: "Fresh oysters on the half shell", label: "Gulf oysters" },
  { src: "/images/bar.jpg", alt: "Crawdaddy's full bar in downtown Cookeville", label: "The full bar" },
  { src: "/images/portobello.jpg", alt: "Stuffed portobello mushrooms", label: "Stuffed portobello" },
];

const reviews = [
  { quote: "Very cool atmosphere and quality food. The flavors were on point with Cajun style and everyone in the party enjoyed their meals.", name: "Charlie Matthews", detail: "Local Guide" },
  { quote: "The shrimp dip was amazing, and the shrimp po boy was loaded with delicious Gulf shrimp. True Cajun food in downtown Cookeville.", name: "Henry Burns", detail: "Local Guide" },
  { quote: "Food was delicious. Still our favorite place in town.", name: "Jason Der", detail: "Local Guide" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("dinner");
  const [query, setQuery] = useState("");
  const activeGroup = menuGroups.find((group) => group.id === activeMenu) ?? menuGroups[0];

  const filteredSections = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return activeGroup.sections;
    return activeGroup.sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          `${item.name} ${item.description ?? ""}`.toLowerCase().includes(needle),
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [activeGroup, query]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Crawdaddy's home" onClick={closeMenu}>
          <span>Crawdaddy&apos;s</span>
          <small>Cookeville, Tennessee</small>
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <a href="#story" onClick={closeMenu}>Our story</a>
          <a href="#menu" onClick={closeMenu}>Menu</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#visit" onClick={closeMenu}>Visit</a>
          <a className="nav-call" href="tel:+19315264660"><Phone size={16} /> Call us</a>
        </nav>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <MenuIcon />}
        </button>
      </header>

      <section className="hero" id="top">
        <img className="hero-image" src="/images/hero-feast.jpg" alt="A table filled with Crawdaddy's seafood, steaks and New Orleans-inspired dishes" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="kicker">Downtown Cookeville, Tennessee</p>
          <h1>Big flavor.<br /><em>Bayou soul.</em></h1>
          <p className="hero-lede">New Orleans-inspired cooking, hand-cut steaks, Gulf seafood, and a full bar in the heart of the WestSide.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#menu">Explore the menu <ArrowRight size={18} /></a>
            <a className="button button-ghost" href="https://www.google.com/maps/dir/?api=1&destination=Crawdaddy%27s&destination_place_id=ChIJKTwJ5xAiZ4gRfYCdVOVJiOc" target="_blank" rel="noreferrer">Get directions <MapPin size={18} /></a>
          </div>
        </div>
        <div className="hero-status">
          <span className="status-dot" />
          <div><strong>Open daily</strong><small>Bar open later</small></div>
          <span className="status-rule" />
          <div className="rating"><Star size={16} fill="currentColor" /><strong>4.5</strong><small>3,048 reviews</small></div>
        </div>
        <a className="scroll-cue" href="#story" aria-label="Scroll to our story"><ChevronDown /></a>
      </section>

      <section className="marquee" aria-label="Crawdaddy's highlights">
        <div className="marquee-track">
          <span>Gulf seafood</span><i /> <span>Hand-cut steaks</span><i /> <span>Sunday brunch</span><i /> <span>Two outdoor levels</span><i /> <span>Full bar</span><i />
          <span aria-hidden="true">Gulf seafood</span><i aria-hidden="true" /> <span aria-hidden="true">Hand-cut steaks</span><i aria-hidden="true" /> <span aria-hidden="true">Sunday brunch</span><i aria-hidden="true" />
        </div>
      </section>

      <section className="story section" id="story">
        <div className="story-copy">
          <p className="kicker dark">New Orleans, by way of Tennessee</p>
          <h2>Come hungry.<br />Stay awhile.</h2>
          <p className="dropcap">Crawdaddy&apos;s is Cookeville&apos;s laid-back home for Cajun-inspired food and good nights out. Settle into our historic downtown space, grab a table across two levels of outdoor seating, and let the kitchen bring the heat.</p>
          <p>From gator bites and Gulf oysters to ribeye Diablo and bread pudding, every visit can taste a little different. The welcome never does.</p>
          <a className="text-link" href="#visit">Plan your visit <ArrowRight size={17} /></a>
        </div>
        <div className="story-visual">
          <img src="/images/bar.jpg" alt="The full bar at Crawdaddy's" />
          <div className="story-stamp"><strong>2</strong><span>levels of<br />outdoor seating</span></div>
          <div className="story-caption"><span>53 West Broad Street</span><span>Cookeville, TN</span></div>
        </div>
      </section>

      <section className="favorites section">
        <div className="section-heading">
          <div><p className="kicker dark">House favorites</p><h2>The plates people<br />come back for.</h2></div>
          <a className="text-link" href="#menu">See the full menu <ArrowRight size={17} /></a>
        </div>
        <div className="favorite-grid">
          <article className="favorite-card favorite-wide">
            <img src="/images/oysters.jpg" alt="Oysters on the half shell" />
            <div className="favorite-overlay"><span>01</span><div><h3>Gulf Oysters</h3><p>Fresh, cold, and served with all the trimmings.</p></div></div>
          </article>
          <article className="favorite-card">
            <img src="/images/stuffed.jpg" alt="A Crawdaddy's signature entree" />
            <div className="favorite-overlay"><span>02</span><div><h3>Bayou originals</h3><p>Bold Southern flavor, Crawdaddy&apos;s style.</p></div></div>
          </article>
          <article className="favorite-card">
            <img src="/images/scallops.jpg" alt="Pan-seared scallops" />
            <div className="favorite-overlay"><span>03</span><div><h3>Pan-Seared Scallops</h3><p>Jumbo sea scallops with our special seasoning.</p></div></div>
          </article>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="menu-intro section">
          <p className="kicker">The whole spread</p>
          <h2>Pick your pleasure.</h2>
          <p>From quick lunches to long Sunday brunches, it&apos;s all here.</p>
        </div>
        <div className="menu-shell section">
          <div className="menu-tabs" role="tablist" aria-label="Menu selection">
            {menuGroups.map((group) => (
              <button key={group.id} type="button" role="tab" aria-selected={activeMenu === group.id} className={activeMenu === group.id ? "active" : ""} onClick={() => { setActiveMenu(group.id); setQuery(""); }}>
                {group.label}
              </button>
            ))}
          </div>
          <div className="menu-toolbar">
            <div><span>{activeGroup.eyebrow}</span><p>{activeGroup.intro}</p></div>
            <label className="menu-search"><Search size={18} /><span className="sr-only">Search menu</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search dishes" /></label>
          </div>
          <div className="menu-list" role="tabpanel">
            {filteredSections.length ? filteredSections.map((section) => (
              <section className="menu-category" key={section.name}>
                <div className="category-heading"><h3>{section.name}</h3>{section.note && <p>{section.note}</p>}</div>
                <div className="menu-items">
                  {section.items.map((item) => (
                    <article className={item.featured ? "menu-item featured" : "menu-item"} key={`${section.name}-${item.name}`}>
                      <div className="item-line"><h4>{item.name}</h4><span className="dots" /><strong>{item.price}</strong></div>
                      {item.description && <p>{item.description}</p>}
                      {item.featured && <span className="popular">House favorite</span>}
                    </article>
                  ))}
                </div>
              </section>
            )) : <div className="empty-menu"><UtensilsCrossed /><h3>No dishes found</h3><p>Try a different search, or switch menus.</p></div>}
          </div>
          <p className="menu-disclaimer">Prices and availability may change. Please ask your server about today&apos;s specials and dietary needs.</p>
        </div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="section-heading">
          <div><p className="kicker dark">A look around</p><h2>Good food.<br />Good times.</h2></div>
          <a className="text-link" href="https://www.instagram.com/crawdaddyscookeville" target="_blank" rel="noreferrer"><Camera size={18} /> Follow on Instagram</a>
        </div>
        <div className="gallery-grid">
          {photos.map((photo, index) => <figure key={photo.src} className={`gallery-${index + 1}`}><img src={photo.src} alt={photo.alt} /><figcaption>{photo.label}</figcaption></figure>)}
        </div>
      </section>

      <section className="reviews-section">
        <div className="section reviews-inner">
          <div className="reviews-score">
            <p className="kicker">Cookeville&apos;s favorite table</p>
            <div><strong>4.5</strong><span><span className="stars">★★★★★</span><small>3,048 Google reviews</small></span></div>
          </div>
          <div className="reviews-grid">
            {reviews.map((review) => <blockquote key={review.name}><span className="quote-mark">“</span><p>{review.quote}</p><footer><strong>{review.name}</strong><span>{review.detail}</span></footer></blockquote>)}
          </div>
        </div>
      </section>

      <section className="visit" id="visit">
        <div className="visit-image"><img src="/images/bar-wide.jpg" alt="The bar and dining room at Crawdaddy's" /></div>
        <div className="visit-content">
          <p className="kicker">Meet us downtown</p>
          <h2>Your table&apos;s<br />waiting.</h2>
          <div className="visit-details">
            <div><MapPin /><span><strong>53 West Broad Street</strong><small>Cookeville, TN 38501</small></span></div>
            <div><Clock3 /><span><strong>Mon-Sat: 11 AM-10 PM</strong><small>Sunday: 10:30 AM-10 PM · Bar open later</small></span></div>
            <div><Phone /><span><a href="tel:+19315264660"><strong>(931) 526-4660</strong></a><small>info@crawdaddyscookeville.com</small></span></div>
          </div>
          <div className="visit-actions">
            <a className="button button-primary" href="https://www.google.com/maps/dir/?api=1&destination=Crawdaddy%27s&destination_place_id=ChIJKTwJ5xAiZ4gRfYCdVOVJiOc" target="_blank" rel="noreferrer">Get directions <ExternalLink size={17} /></a>
            <a className="button button-ghost" href="tel:+19315264660">Call now <Phone size={17} /></a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a className="wordmark footer-mark" href="#top"><span>Crawdaddy&apos;s</span><small>New Orleans inspired</small></a>
          <div className="footer-links"><a href="#menu">Menu</a><a href="#gallery">Gallery</a><a href="#visit">Location & hours</a><a href="mailto:info@crawdaddyscookeville.com">Contact</a></div>
          <div className="footer-social"><a href="https://www.instagram.com/crawdaddyscookeville" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/270897783097639" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.yelp.com/biz/crawdaddys-west-side-grill-cookeville?rr=5" target="_blank" rel="noreferrer">Yelp</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Crawdaddy&apos;s. All rights reserved.</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
