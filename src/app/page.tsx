import { ArrowDown, ArrowRight, ArrowUpRight, Instagram, Menu, Search, ShoppingBag, Sparkles } from "lucide-react";

const collections = [
  {
    name: "The everyday edit",
    count: "01 / 04",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1100&q=85",
    className: "collection-card--large",
  },
  {
    name: "Modern heirlooms",
    count: "02 / 04",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
    className: "",
  },
  {
    name: "Golden hour",
    count: "03 / 04",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
    className: "",
  },
];

const products = [
  {
    name: "The Solitaire Pendant",
    category: "18K Yellow Gold · Diamond",
    price: "₹48,500",
    image:
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=900&q=85",
    tag: "BESTSELLER",
  },
  {
    name: "Aurelia Hoops",
    category: "18K Yellow Gold",
    price: "₹32,800",
    image:
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=85",
    tag: "NEW ARRIVAL",
  },
  {
    name: "The Heirloom Ring",
    category: "22K Yellow Gold",
    price: "₹56,200",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
    tag: "LIMITED",
  },
  {
    name: "Celeste Chain",
    category: "14K Yellow Gold",
    price: "₹26,400",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",
    tag: "SIGNATURE",
  },
];

const assurances = [
  ["01", "Hallmarked gold", "Purity you can trust, always."],
  ["02", "Thoughtful craft", "Considered details. Made to last."],
  ["03", "A personal touch", "Here for every question and occasion."],
];

export default function HomePage() {
  return (
    <main>
      <div className="announcement">
        <span>COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹25,000</span>
        <span className="announcement__right">A LITTLE SOMETHING, JUST FOR YOU <span aria-hidden="true">↗</span></span>
      </div>

      <header className="site-header">
        <button className="icon-button menu-button" aria-label="Open menu"><Menu size={20} strokeWidth={1.4} /></button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#collections">Collections</a>
          <a href="#bestsellers">Bestsellers</a>
          <a href="#story">Our story</a>
        </nav>
        <a className="wordmark" href="#" aria-label="BRJ Gold home">BRJ<span>GOLD</span></a>
        <div className="header-actions">
          <button className="icon-button search-button" aria-label="Search"><Search size={19} strokeWidth={1.4} /></button>
          <a className="header-link" href="#contact">Contact</a>
          <button className="icon-button bag-button" aria-label="Shopping bag"><ShoppingBag size={19} strokeWidth={1.4} /><span className="bag-count">0</span></button>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__image" />
        <div className="hero__veil" />
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow"><span /> JEWELLERY FOR YOUR EVERY MOMENT</p>
          <h1 id="hero-title">Gold that feels<br /><em>like you.</em></h1>
          <p className="hero__copy">Discover thoughtfully crafted pieces that make every day feel a little more extraordinary. Made to be worn, loved and remembered.</p>
          <div className="hero__actions">
            <a className="button button--light" href="#collections">EXPLORE COLLECTIONS <ArrowUpRight size={15} /></a>
            <a className="hero__secondary" href="#story">OUR STORY <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="hero-showcase" aria-label="Featured BRJ Gold jewellery">
          <div className="hero-showcase__main">
            <div className="hero-showcase__main-image" />
            <span className="hero-showcase__label">THE EVERYDAY EDIT</span>
            <span className="hero-showcase__caption">Pieces to keep close</span>
          </div>
          <div className="hero-showcase__floating hero-showcase__floating--top">
            <div className="hero-showcase__small-image hero-showcase__small-image--ring" />
            <span>THE HEIRLOOM RING</span>
          </div>
          <div className="hero-showcase__floating hero-showcase__floating--left">
            <div className="hero-showcase__small-image hero-showcase__small-image--pendant" />
            <span>GOLD, REIMAGINED</span>
          </div>
          <div className="hero-showcase__note">
            <span className="hero-showcase__note-icon">✦</span>
            <div><strong>Made to mean more</strong><small>Thoughtful details, timeless pieces</small></div>
          </div>
        </div>
        <div className="hero__index"><span>01</span><i /> 03</div>
        <a className="hero__scroll" href="#collections"><span>SCROLL TO DISCOVER</span><ArrowDown size={14} /></a>
        <div className="hero__caption">CRAFTED WITH INTENTION · WORN WITH LOVE</div>
      </section>

      <section className="intro section-pad">
        <p className="eyebrow">NOT JUST AN ORNAMENT</p>
        <h2>Some things are worn.<br /><em>Some things are remembered.</em></h2>
        <p className="intro__copy">A gift to mark a beginning. A keepsake from someone you love. A piece that feels unmistakably yours. At BRJ Gold, every detail has a reason to be treasured.</p>
        <span className="intro__ornament" aria-hidden="true">✳</span>
      </section>

      <section className="collections section-pad" id="collections">
        <div className="section-heading">
          <div><p className="eyebrow">FIND YOUR FOREVER</p><h2>Collections with <em>character.</em></h2></div>
          <a className="text-link" href="#bestsellers">DISCOVER ALL <ArrowUpRight size={15} /></a>
        </div>
        <div className="collection-grid">
          {collections.map((item) => (
            <a className={`collection-card ${item.className}`} href="#bestsellers" key={item.name}>
              <div className="collection-card__image" style={{ backgroundImage: `url("${item.image}")` }} />
              <div className="collection-card__shade" />
              <span className="collection-card__count">{item.count}</span>
              <div className="collection-card__bottom"><h3>{item.name}</h3><span><ArrowUpRight size={17} /></span></div>
            </a>
          ))}
        </div>
      </section>

      <section className="bestsellers section-pad" id="bestsellers">
        <div className="section-heading">
          <div><p className="eyebrow">THE PIECES YOU LOVE</p><h2>Considered <em>favourites.</em></h2></div>
          <a className="text-link" href="#contact">SHOP ALL PIECES <ArrowUpRight size={15} /></a>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <a href="#contact" className="product-card__visual" aria-label={`View ${product.name}`}>
                <div className="product-card__image" style={{ backgroundImage: `url("${product.image}")` }} />
                <span className="product-card__tag">{product.tag}</span>
                <span className="product-card__quick">DISCOVER <ArrowUpRight size={14} /></span>
              </a>
              <div className="product-card__meta"><div><h3>{product.name}</h3><p>{product.category}</p></div><strong>{product.price}</strong></div>
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="story">
        <div className="story__image" />
        <div className="story__content">
          <p className="eyebrow">THE BRJ PROMISE</p>
          <h2>Made with care.<br /><em>Meant for keeps.</em></h2>
          <p>We believe fine jewellery should feel as special as the story behind it. That means thoughtful design, honest materials and craftsmanship that gives every piece a life beyond the moment.</p>
          <a className="button button--outline" href="#contact">GET TO KNOW US <ArrowRight size={15} /></a>
          <span className="story__seal"><Sparkles size={20} strokeWidth={1} /><span>THE<br />BRJ<br />STANDARD</span></span>
        </div>
      </section>

      <section className="assurances section-pad">
        <div className="assurances__heading"><p className="eyebrow">THE DETAILS MATTER</p><h2>Good things,<br /><em>by design.</em></h2></div>
        <div className="assurance-list">
          {assurances.map(([number, title, description]) => (
            <div className="assurance" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={17} /></div>
          ))}
        </div>
      </section>

      <section className="quote-section">
        <span className="quote-mark">“</span>
        <p>Jewellery is not about being noticed.<br /><em>It is about being remembered.</em></p>
        <span className="quote-credit">THE BRJ GOLD PHILOSOPHY</span>
      </section>

      <section className="newsletter section-pad" id="contact">
        <div><p className="eyebrow">A NOTE FROM US</p><h2>Stay close to <em>beautiful things.</em></h2><p>New collections, thoughtful stories and a little inspiration, delivered occasionally.</p></div>
        <form className="newsletter__form"><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" placeholder="Your email address" /><button type="submit" aria-label="Subscribe"><ArrowRight size={18} /></button><span>By subscribing, you agree to receive updates from BRJ Gold.</span></form>
      </section>

      <footer className="footer">
        <div className="footer__top"><a className="wordmark wordmark--footer" href="#">BRJ<span>GOLD</span></a><p>For the moments that<br /><em>become your story.</em></p><a className="back-top" href="#">BACK TO TOP ↑</a></div>
        <div className="footer__bottom"><span>© {new Date().getFullYear()} BRJ GOLD. ALL RIGHTS RESERVED.</span><div><a href="#story">OUR STORY</a><a href="#collections">COLLECTIONS</a><a href="#contact">CONTACT</a></div><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={17} /></a></div>
      </footer>
    </main>
  );
}
