"use client";
import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db, firebaseReady } from "../lib/firebase";
import { seedProducts, categories } from "../lib/products";
import { urduBundle, littleMuslim, ramadan } from "../lib/covers";

export default function Home() {
  const [products, setProducts] = useState(seedProducts);
  const [filter, setFilter] = useState("all");
  const [busy, setBusy] = useState("");

  useEffect(() => {
    if (!firebaseReady || !db) return;
    const unsub = onSnapshot(collection(db, "products"), (snap) => {
      const live = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      // Dashboard wale products seed products ke saath mil jate hain,
      // same id ho to dashboard wala version jeet-ta hai.
      const map = new Map(seedProducts.map((p) => [p.id, p]));
      live.forEach((p) => map.set(p.id, p));
      setProducts([...map.values()]);
    });
    return unsub;
  }, []);

  async function buy(product) {
    setBusy(product.id);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: product.title,
          price: Number(product.price),
          image: product.image || "",
          fileUrl: product.fileUrl || "",
        }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else alert(data.error || "Payment abhi setup nahi hua. Stripe keys Vercel mein lagani hain.");
    } catch {
      alert("Payment page nahi khula, dobara try karein.");
    }
    setBusy("");
  }

  const shown = products.filter((p) => filter === "all" || p.category === filter);

  return (
    <main>
      <div className="hero">
        <div className="hero-in">
          <div>
            <div className="eyebrow">Kids Islamic • Urdu • Activity Printables</div>
            <h1>Where every little learner <em>begins.</em></h1>
            <p className="lead">
              Printable activity books, Urdu Alif Bay workbooks, Arabic flashcards and Ramadan fun —
              helping children learn their deen and their language, one joyful page at a time.
            </p>
            <div className="pills">
              <span>✓ Instant PDF download</span>
              <span>✓ Secure Stripe payment</span>
              <span>✓ Print at home</span>
            </div>
            <a className="btn gold" href="#shop">Browse the Bookshelf</a>
          </div>
          <div className="covers">
            <img src={urduBundle} alt="Urdu Alif Bay Bilingual Bundle" />
            <img src={littleMuslim} alt="Little Muslim Activity Book" />
            <img src={ramadan} alt="Ramadan Activity Book" />
          </div>
        </div>
      </div>

      <section id="shop">
        <div className="sec-head">
          <div className="eyebrow">Curated Bookshelf</div>
          <h2>Shop Your Next Book</h2>
          <p>Every title is a digital PDF. Pay securely with Stripe, download instantly, print at home.</p>
        </div>
        <div className="filters">
          {categories.map((c) => (
            <button key={c.id} className={filter === c.id ? "active" : ""} onClick={() => setFilter(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="grid">
          {shown.map((p) => (
            <article className="card" key={p.id}>
              <img src={p.image} alt={p.title} loading="lazy" />
              <div className="card-body">
                <span className="tag">{p.category}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="row">
                  <span className="price">${Number(p.price).toFixed(2)}</span>
                  <button className="buy" disabled={busy === p.id} onClick={() => buy(p)}>
                    {busy === p.id ? "Opening…" : "Buy Now"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="band" id="how">
        <div className="band-in">
          <div>
            <div className="eyebrow" style={{ color: "var(--gold)" }}>How It Works</div>
            <h2>From our shelf to your home in minutes.</h2>
            <p>No delivery wait, no shipping fees. Pay with card through Stripe and your PDF is ready right away.</p>
          </div>
          <div className="steps">
            <div className="step"><b>1. Choose a book</b><p>Pick the activity book or workbook your child will love.</p></div>
            <div className="step"><b>2. Pay securely</b><p>Checkout happens on Stripe — card details never touch this website.</p></div>
            <div className="step"><b>3. Download &amp; print</b><p>Your PDF download appears right after payment. Print it again and again.</p></div>
          </div>
        </div>
      </div>
    </main>
  );
}
