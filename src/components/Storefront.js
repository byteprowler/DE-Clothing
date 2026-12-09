import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { FiArrowDownRight, FiArrowRight, FiArrowUpRight, FiCheck, FiHeart, FiMenu, FiRepeat, FiSearch, FiShoppingBag, FiX } from "react-icons/fi";
import { useCart } from "@/context/cartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const categories = ["ALL", "OUTERWEAR", "TOPS & TEES", "BOTTOMS", "ESSENTIALS"];
const categoryMap = { "Outerwear": "OUTERWEAR", "Graphic Tees": "TOPS & TEES", "Denim & Cargo": "BOTTOMS", "Knitwear": "ESSENTIALS", "Accessories": "ESSENTIALS" };
const formatPrice = (price) => `$${Number(price).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

function SizeRow({ product, onAdd, compact = false }) {
  return <div className={`size-row ${compact ? "size-row-compact" : ""}`} role="group" aria-label={`Quick add ${product.title} in a size`}>
    {product.sizes.map((size) => <button key={size} type="button" onClick={(event) => { event.stopPropagation(); onAdd(product, size); }} aria-label={`Add ${product.title}, size ${size}`} title={`Add size ${size}`}>{size}</button>)}
  </div>;
}

function ProductCard({ product, onOpen, onAdd, isSaved, onSave }) {
  const [showAlternateView, setShowAlternateView] = useState(false);

  return <article className="product-card">
    <div className="product-image">
      <button type="button" className="product-image-open" onClick={() => onOpen(product)} aria-label={`View ${product.title}`}>
        <Image src={product.image} alt={product.alt || product.title} fill sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 25vw" className={`product-photo product-photo-primary ${showAlternateView ? "is-hidden" : ""}`} />
        {product.altImage && <Image src={product.altImage} alt="" fill sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 25vw" className={`product-photo product-photo-alt ${showAlternateView ? "is-visible" : ""}`} />}
      </button>
      {product.lowStock && <span className="product-flag">LOW STOCK</span>}
      {!product.lowStock && product.featured && <span className="product-flag">NEW DROP</span>}
      <button type="button" className="product-open" onClick={() => product.altImage ? setShowAlternateView((visible) => !visible) : onOpen(product)} aria-label={product.altImage ? `Show ${showAlternateView ? "front" : "alternate"} view of ${product.title}` : `View ${product.title}`} title={product.altImage ? "Toggle product view" : "View product"}>
        {product.altImage ? <FiRepeat aria-hidden="true" /> : <FiArrowUpRight aria-hidden="true" />}
      </button>
    </div>
    <div className="product-meta"><span>{product.sku}</span><span>{product.material}</span></div>
    <button type="button" className="product-title" onClick={() => onOpen(product)}>{product.title}</button>
    <div className="product-price-line"><span className="mono">{formatPrice(product.price)}</span><button type="button" className={`save-button ${isSaved ? "is-saved" : ""}`} aria-label={isSaved ? `Remove ${product.title} from saved items` : `Save ${product.title}`} onClick={() => onSave(product.id)}><FiHeart aria-hidden="true" /></button></div>
    <div className="product-bottom"><span className="product-sizes">{product.sizes.join(" / ")}</span><span className="product-quick"><span>QUICK ADD +</span><SizeRow product={product} onAdd={onAdd} compact /></span></div>
  </article>;
}

export default function Storefront({ products }) {
  const { cartItems, addToCart, removeFromCart, clearCart } = useCart();
  const [category, setCategory] = useState("ALL");
  const [sort, setSort] = useState("featured");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeModal, setActiveModal] = useState("");
  const [activeProduct, setActiveProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [saved, setSaved] = useState([]);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);
  const [authMode, setAuthMode] = useState("Sign In");
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const notify = (message) => { setToast(message); window.clearTimeout(toastTimer.current); toastTimer.current = window.setTimeout(() => setToast(""), 2600); };
  const addSizedItem = (product, size) => { addToCart({ ...product, selectedSize: size }); notify(`${product.title} / ${size} added to bag`); };
  const openProduct = (product) => { setActiveProduct(product); setSelectedSize(product.sizes[0] || ""); setSizeGuideOpen(false); setActiveModal("product"); };

  useEffect(() => {
    if (!activeModal) return undefined;
    const previousFocus = document.activeElement;
    const dialog = document.querySelector('.overlay [role="dialog"]');
    const focusable = dialog?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])');
    focusable?.[0]?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveModal("");
      if (event.key === "Tab" && focusable?.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [activeModal]);
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => category === "ALL" || product.category.toUpperCase() === category);
    if (query.trim()) result = result.filter((product) => `${product.title} ${product.description} ${product.category}`.toLowerCase().includes(query.toLowerCase()));
    if (sort === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "newest") result = [...result].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === "featured") result = [...result].sort((a, b) => Number(b.featured) - Number(a.featured) || b.createdAt.localeCompare(a.createdAt));
    return result;
  }, [products, category, query, sort]);
  const cartGroups = useMemo(() => cartItems.reduce((groups, item) => {
    const key = `${item.id}:${item.selectedSize}`;
    const existing = groups.find((group) => group.key === key);
    if (existing) existing.quantity += 1;
    else groups.push({ key, item, quantity: 1 });
    return groups;
  }, []), [cartItems]);
  const subtotal = cartItems.reduce((sum, item) => sum + Number(item.price), 0);
  const featured = products.filter((product) => product.featured).slice(0, 2);
  const firstSpot = featured[0] || products[0];
  const secondSpot = featured[1] || products[1];

  return <div className="storefront font-sans" id="top">
    <div className="utility-ticker"><span>DROP 001: DESERT TRANSIT</span><span className="ticker-divider">—</span><span>WORLDWIDE SHIPPING AVAILABLE</span><span className="ticker-divider">{'//'}</span><span>FREE RETURNS WITHIN 14 DAYS</span></div>
    <header className="store-header">
      <button type="button" className="mobile-menu icon-button" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>{mobileMenuOpen ? <FiX /> : <FiMenu />}</button>
      <nav className={`header-nav ${mobileMenuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
        <div className="nav-category"><button type="button" aria-expanded={categoryMenuOpen} aria-controls="category-menu" onClick={() => setCategoryMenuOpen((open) => !open)}>CATEGORIES <svg className="category-chevron" aria-hidden="true" viewBox="0 0 14 14" fill="none"><path d="m3.5 5.25 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg></button><div className={`nav-dropdown ${categoryMenuOpen ? "nav-dropdown-open" : ""}`} id="category-menu">{Object.entries(categoryMap).map(([item, target]) => <a key={item} href="#catalog" onClick={() => { setCategory(target); setCategoryMenuOpen(false); setMobileMenuOpen(false); }}>{item}</a>)}</div></div>
        <a href="#catalog" onClick={() => { setCategory("ALL"); setMobileMenuOpen(false); }}>SHOP ALL</a>
        <a href="#campaign" onClick={() => setMobileMenuOpen(false)}>LOOKBOOK</a>
        <button type="button" className="mobile-account-link" onClick={() => { setActiveModal("account"); setMobileMenuOpen(false); }}>ACCOUNT</button>
      </nav>
      <a className="wordmark" href="#top" aria-label="PRWLR Studio home">PRWLR <span>{'//'}</span> STUDIO</a>
      <div className="header-actions">
        <form className={`header-search ${searchOpen ? "search-active" : ""}`} onSubmit={(event) => { event.preventDefault(); document.querySelector("#catalog")?.scrollIntoView({ behavior: "smooth" }); }}>
          {searchOpen && <Input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search products" placeholder="SEARCH THE ARCHIVE" className="search-input" />}
          <button type="button" className="icon-button" aria-label={searchOpen ? "Close search" : "Search products"} onClick={() => { setSearchOpen(!searchOpen); if (searchOpen) setQuery(""); }}><FiSearch /></button>
        </form>
        <button type="button" className="account-button" onClick={() => setActiveModal("account")}>ACCOUNT</button>
        <button type="button" className="bag-button" onClick={() => setActiveModal("bag")}><FiShoppingBag aria-hidden="true" /><span>BAG</span><span className="bag-count">({cartItems.length})</span></button>
      </div>
    </header>

    <main>
      <section className="editorial-hero" id="campaign" aria-label="Desert Transit collection">
        <div className="campaign-panel">
          <Image src="/prwlr-campaign.png" alt="PRWLR campaign model in utility streetwear beneath monumental concrete architecture" fill priority sizes="(max-width: 900px) 100vw, 58vw" className="campaign-image" />
          <div className="campaign-shade" />
          <div className="campaign-index mono">[01] COLLECTION — DESERT TRANSIT</div>
          <div className="campaign-copy"><p className="eyebrow light-eyebrow">FUNCTIONAL FORM / ISSUE 001</p><h1>ENGINEERED<br />FOR THE<br /><span>CONCRETE</span><br />&amp; DUST</h1><Button asChild className="solid-button"><a href="#catalog">SHOP THE DROP <FiArrowRight aria-hidden="true" /></a></Button></div>
          <span className="hero-coordinate mono">34°03&apos;N&nbsp; 118°15&apos;W</span>
        </div>
        <div className="spotlight-column">
          {[firstSpot, secondSpot].filter(Boolean).map((product, index) => <article className="spotlight-card" key={product.id}>
            <button type="button" className="spotlight-image" onClick={() => openProduct(product)} aria-label={`View ${product.title}`}>
              <Image src={product.image} alt={product.alt || product.title} fill sizes="(max-width: 900px) 100vw, 42vw" />
              {product.altImage && <Image src={product.altImage} alt="" fill sizes="(max-width: 900px) 100vw, 42vw" className="spotlight-alt" />}
              <span className="spotlight-index mono">0{index + 2} / DROP OBJECT</span><span className="spotlight-arrow"><FiArrowUpRight /></span>
            </button>
            <div className="spotlight-info"><div><span className="eyebrow">{product.gsm ? `${product.gsm} GSM / ` : ""}{product.category}</span><button type="button" className="spotlight-title" onClick={() => openProduct(product)}>{product.title}</button><span className="mono">{formatPrice(product.price)}</span></div><SizeRow product={product} onAdd={addSizedItem} compact /></div>
          </article>)}
        </div>
      </section>

      <section className="catalog-section" id="catalog">
        <div className="catalog-heading"><div><p className="eyebrow">GARMENTS FOR THE IN-BETWEEN</p><h2>THE ARCHIVE<span> / 001</span></h2></div><p className="catalog-note">Built to take the long way.<br />Designed to stay in rotation.</p></div>
        <div className="filter-row"><div className="category-tabs" role="tablist" aria-label="Filter products by category">{categories.map((item) => <button key={item} type="button" role="tab" aria-selected={category === item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}{item === "ALL" ? <span> [{products.length}]</span> : null}</button>)}</div><label className="sort-control"><span>SORT</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products"><option value="featured">FEATURED</option><option value="price-low">PRICE: LOW TO HIGH</option><option value="newest">NEWEST</option></select></label></div>
        {filteredProducts.length ? <div className="product-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} onOpen={openProduct} onAdd={addSizedItem} isSaved={saved.includes(product.id)} onSave={(id) => setSaved((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])} />)}</div> : <div className="empty-results"><span className="mono">NO MATCHES FOUND</span><button type="button" onClick={() => { setQuery(""); setCategory("ALL"); }}>CLEAR FILTERS <FiArrowRight /></button></div>}
        <div className="catalog-end mono">END OF CURRENT ROTATION <FiArrowDownRight aria-hidden="true" /></div>
      </section>

      <section className="manifesto-strip"><span className="mono">PRWLR / FIELD NOTE 001</span><p>WE MAKE CLOTHES FOR <strong>WHERE YOU&apos;RE GOING,</strong><br className="desktop-break" /> NOT WHERE YOU&apos;VE BEEN.</p><a href="#footer">READ OUR APPROACH <FiArrowUpRight /></a></section>
    </main>

    <footer className="store-footer" id="footer">
      <div className="footer-grid"><div className="footer-brand"><a className="footer-mark" href="#top">PRWLR <span>{'//'}</span> STUDIO</a><p>Uniforms for the unpaved.<br />Designed in Los Angeles. Worn everywhere.</p><form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); setNewsletterDone(true); }}><label htmlFor="newsletter-email" aria-live="polite">{newsletterDone ? "THANKS — DEMO ONLY" : "JOIN THE ARCHIVE"}</label><div><Input id="newsletter-email" type="email" required placeholder="EMAIL ADDRESS" aria-label="Email address for archive newsletter" disabled={newsletterDone} /><Button type="submit" variant="ghost" size="icon" aria-label="Join the archive" disabled={newsletterDone} className="newsletter-submit">{newsletterDone ? <FiCheck aria-hidden="true" /> : <FiArrowRight aria-hidden="true" />}</Button></div></form><p className="newsletter-note">PREVIEW ONLY — SIGN-UPS ARE NOT STORED.</p></div>
        <div className="footer-links"><h3>SHOP</h3><a href="#catalog" onClick={() => setCategory("ALL")}>All garments</a><a href="#catalog" onClick={() => setCategory("OUTERWEAR")}>Outerwear</a><a href="#catalog" onClick={() => setCategory("TOPS & TEES")}>Tops &amp; tees</a><a href="#catalog" onClick={() => setCategory("BOTTOMS")}>Bottoms</a></div>
        <div className="footer-links"><h3>CLIENT SERVICE</h3><a href="mailto:service@prwlr.studio?subject=Order%20tracking">Track an order</a><a href="mailto:service@prwlr.studio?subject=Returns">Returns &amp; refunds</a><a href="mailto:service@prwlr.studio">Help center</a><button type="button" onClick={() => setActiveModal("support")}>Live chat</button></div>
        <div className="footer-links"><h3>FOLLOW / LEGAL</h3><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <FiArrowUpRight /></a><a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest <FiArrowUpRight /></a><a href="mailto:service@prwlr.studio?subject=Privacy%20policy">Privacy &amp; terms</a><a href="mailto:service@prwlr.studio?subject=Shipping%20policy">Shipping policy</a></div></div>
      <div className="footer-bottom"><span>© PRWLR STUDIO 2026</span><span>BUILT FOR THE LONG WAY</span><a href="#top">BACK TO TOP ↑</a></div>
    </footer>

    {activeModal && <div className={`overlay ${activeModal === "bag" ? "drawer-overlay" : ""}`} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveModal(""); }}>
      {activeModal === "bag" && <aside className="bag-drawer" role="dialog" aria-modal="true" aria-labelledby="bag-title"><div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2 id="bag-title">THE BAG <span className="mono">({cartItems.length})</span></h2></div><button type="button" className="icon-button" onClick={() => setActiveModal("")} aria-label="Close bag"><FiX /></button></div>
        <div className="bag-items">{cartGroups.length ? cartGroups.map(({ key, item, quantity }) => <article className="bag-item" key={key}><div className="bag-item-image"><Image src={item.image} alt={item.alt || item.title} fill sizes="96px" /></div><div className="bag-item-copy"><div><h3>{item.title}</h3><span className="mono">SIZE {item.selectedSize}</span></div><span className="mono">{formatPrice(item.price)}</span><div className="quantity-controls"><button type="button" onClick={() => removeFromCart(item)} aria-label={`Decrease quantity of ${item.title}`}>−</button><span className="mono">{quantity}</span><button type="button" onClick={() => addToCart(item)} aria-label={`Increase quantity of ${item.title}`}>+</button><button type="button" className="remove-item" onClick={() => { for (let count = 0; count < quantity; count += 1) removeFromCart(item); }}>REMOVE</button></div></div></article>) : <div className="bag-empty"><FiShoppingBag /><p>YOUR BAG IS CURRENTLY EMPTY.</p><Button type="button" className="solid-button" onClick={() => { setActiveModal(""); document.querySelector("#catalog")?.scrollIntoView({ behavior: "smooth" }); }}>EXPLORE THE ARCHIVE <FiArrowRight aria-hidden="true" /></Button></div>}</div>
        {cartItems.length > 0 && <div className="bag-summary"><div className="subtotal-line"><span>SUBTOTAL</span><span className="mono">{formatPrice(subtotal)}</span></div><p>Shipping and taxes calculated at checkout.</p><Button type="button" className="solid-button checkout-button" onClick={() => setActiveModal("checkout")}>PROCEED TO CHECKOUT <FiArrowRight aria-hidden="true" /></Button><button type="button" className="text-action" onClick={clearCart}>CLEAR BAG</button></div>}
      </aside>}
      {activeModal === "product" && activeProduct && <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-product-title"><button type="button" className="icon-button modal-close" onClick={() => setActiveModal("")} aria-label="Close product details"><FiX /></button><div className="modal-product-image"><Image src={activeProduct.image} alt={activeProduct.alt || activeProduct.title} fill sizes="(max-width: 700px) 100vw, 52vw" /></div><div className="modal-product-info"><p className="eyebrow">{activeProduct.sku} / {activeProduct.category}</p><h2 id="modal-product-title">{activeProduct.title}</h2><span className="modal-price mono">{formatPrice(activeProduct.price)}</span><p className="modal-description">{activeProduct.description}</p><div className="spec-line"><span>FABRIC / COMPOSITION</span><span>{activeProduct.composition || activeProduct.material}</span></div>{activeProduct.gsm && <div className="spec-line"><span>WEIGHT</span><span className="mono">{activeProduct.gsm} GSM</span></div>}<div className="size-select-label"><span>SELECT SIZE</span><button type="button" className="size-guide-toggle mono" aria-expanded={sizeGuideOpen} aria-controls="size-guide-panel" onClick={() => setSizeGuideOpen((open) => !open)}>SIZE GUIDE ↗</button></div>{sizeGuideOpen && <p className="size-guide-panel" id="size-guide-panel">UNISEX STANDARD SIZING. FOR A RELAXED FIT, TAKE YOUR USUAL SIZE.</p>}<div className="modal-sizes">{activeProduct.sizes.map((size) => <button key={size} type="button" aria-pressed={selectedSize === size} className={selectedSize === size ? "selected" : ""} onClick={() => setSelectedSize(size)}>{size}</button>)}</div><Button type="button" className="solid-button modal-add" disabled={!selectedSize} onClick={() => { addSizedItem(activeProduct, selectedSize); setActiveModal(""); }}>ADD TO BAG <FiShoppingBag aria-hidden="true" /></Button><p className="product-promise">WORLDWIDE SHIPPING / 14-DAY RETURNS</p></div></section>}
      {activeModal === "checkout" && <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title"><button type="button" className="icon-button modal-close" onClick={() => setActiveModal("bag")} aria-label="Return to bag"><FiX /></button><p className="eyebrow">CHECKOUT / PREVIEW</p><h2 id="checkout-title">PAYMENT ISN&apos;T CONNECTED.</h2><p className="support-message">This storefront is a design preview. No order or payment will be submitted, and your bag will stay as it is.</p><div className="checkout-line"><span>ITEMS IN BAG</span><span className="mono">{cartItems.length}</span></div><div className="checkout-line checkout-total"><span>SUBTOTAL</span><span className="mono">{formatPrice(subtotal)}</span></div><Button type="button" className="solid-button checkout-return" onClick={() => setActiveModal("bag")}>RETURN TO BAG <FiArrowRight aria-hidden="true" /></Button></section>}
      {activeModal === "support" && <section className="support-modal" role="dialog" aria-modal="true" aria-labelledby="support-title"><button type="button" className="icon-button modal-close" onClick={() => setActiveModal("")} aria-label="Close client service"><FiX /></button><p className="eyebrow">CLIENT SERVICE / PRWLR STUDIO</p><h2 id="support-title">WE&apos;RE HERE TO HELP.</h2><p className="support-message">Live chat is offline in this preview. Reach the studio by email and we&apos;ll help with orders, fit, or returns.</p><Button asChild className="solid-button"><a href="mailto:service@prwlr.studio">EMAIL CLIENT SERVICES <FiArrowRight aria-hidden="true" /></a></Button></section>}
      {activeModal === "account" && <section className="account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title"><button type="button" className="icon-button modal-close" onClick={() => setActiveModal("")} aria-label="Close account"><FiX /></button><p className="eyebrow">PRWLR STUDIO / ACCOUNT</p><h2 id="account-title">{authMode === "Sign In" ? "GOOD TO HAVE YOU BACK." : "JOIN THE ARCHIVE."}</h2><div className="auth-tabs"><button type="button" className={authMode === "Sign In" ? "selected" : ""} onClick={() => setAuthMode("Sign In")}>SIGN IN</button><button type="button" className={authMode === "Register" ? "selected" : ""} onClick={() => setAuthMode("Register")}>REGISTER</button></div><form className="auth-form" onSubmit={(event) => { event.preventDefault(); notify("Account access is not connected in this storefront demo."); }}><label htmlFor="account-email">EMAIL ADDRESS</label><Input id="account-email" type="email" autoComplete="email" required placeholder="you@example.com" /><label htmlFor="account-password">PASSWORD</label><Input id="account-password" type="password" autoComplete={authMode === "Sign In" ? "current-password" : "new-password"} minLength={8} required placeholder="8 characters minimum" />{authMode === "Register" && <><label htmlFor="account-name">FULL NAME</label><Input id="account-name" autoComplete="name" required placeholder="Your name" /></>}<Button type="submit" className="solid-button">{authMode.toUpperCase()} <FiArrowRight aria-hidden="true" /></Button></form><div className="auth-or"><span />OR CONTINUE WITH<span /></div><div className="social-auth"><button type="button" onClick={() => notify("Social sign-in is not connected in this storefront demo.")}>GOOGLE</button><button type="button" onClick={() => notify("Social sign-in is not connected in this storefront demo.")}>APPLE</button></div><p className="auth-note">Account access is a visual demo. No credentials are stored or sent.</p></section>}
    </div>}
    {toast && <div className="store-toast" role="status" aria-live="polite">{toast}<button type="button" onClick={() => setToast("")} aria-label="Dismiss message"><FiX /></button></div>}
  </div>;
}
