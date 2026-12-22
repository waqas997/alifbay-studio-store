"use client";
import { useEffect, useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { auth, db, storage, firebaseReady } from "../../lib/firebase";

export default function Admin() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [products, setProducts] = useState([]);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ title: "", price: "", category: "urdu", description: "" });
  const [cover, setCover] = useState(null);
  const [pdf, setPdf] = useState(null);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, setUser);
  }, []);

  useEffect(() => {
    if (!db || !user) return;
    return onSnapshot(collection(db, "products"), (snap) =>
      setProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
  }, [user]);

  async function login(e) {
    e.preventDefault();
    setMsg("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch {
      // Pehli dafa account na ho to bana deta hai
      try {
        await createUserWithEmailAndPassword(auth, email, password);
        setMsg("Admin account ban gaya hai. Ab product upload kar sakte hain.");
      } catch (err) {
        setMsg("Login nahi hua: " + err.message);
      }
    }
  }

  async function uploadFile(file, folder) {
    if (!file) return "";
    const r = ref(storage, `${folder}/${Date.now()}-${file.name}`);
    await uploadBytes(r, file);
    return getDownloadURL(r);
  }

  async function addProduct(e) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      const image = await uploadFile(cover, "covers");
      const fileUrl = await uploadFile(pdf, "files");
      await addDoc(collection(db, "products"), {
        title: form.title,
        price: Number(form.price),
        category: form.category,
        description: form.description,
        image,
        fileUrl,
        createdAt: serverTimestamp(),
      });
      setForm({ title: "", price: "", category: "urdu", description: "" });
      setCover(null);
      setPdf(null);
      e.target.reset();
      setMsg("Product live ho gaya hai — shop mein nazar aa raha hoga. ✅");
    } catch (err) {
      setMsg("Product upload nahi hua: " + err.message);
    }
    setBusy(false);
  }

  if (!firebaseReady) {
    return (
      <main className="admin">
        <div className="panel">
          <h2>Admin Dashboard</h2>
          <p>
            Firebase abhi connect nahi hua. Vercel mein Firebase ki keys (Environment Variables)
            lagane ke baad ye dashboard khul jayega. Tareeqa README file mein likha hai.
          </p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="admin">
        <div className="panel">
          <h2>Admin Login</h2>
          <p>Sirf store owner ke liye. Pehli dafa apna email aur password likhein, account ban jayega.</p>
          <form onSubmit={login}>
            <label>Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
            <label>Password<input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></label>
            <button className="btn gold" type="submit">Login</button>
            {msg && <div className="msg">{msg}</div>}
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="admin">
      <div className="panel">
        <h2>Add New Product</h2>
        <p>Product bhar kar Upload dabayein — woh foran shop mein live ho jayega. Payment Stripe se hogi, PDF payment ke baad buyer ko milegi.</p>
        <form onSubmit={addProduct}>
          <label>Product name<input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Urdu Qaida Workbook" /></label>
          <div className="two">
            <label>Price (USD $)<input required type="number" step="0.01" min="0.5" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="9.99" /></label>
            <label>Category
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="urdu">Learn Urdu</option>
                <option value="islamic">Islamic</option>
                <option value="activity">Activities</option>
                <option value="planner">Planners</option>
              </select>
            </label>
          </div>
          <label>Description<textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="2-3 lines mein product ke baare mein likhein" /></label>
          <div className="two">
            <label>Cover image<input type="file" accept="image/*" onChange={(e) => setCover(e.target.files[0])} /></label>
            <label>Product PDF (buyer ko milegi)<input type="file" accept="application/pdf" onChange={(e) => setPdf(e.target.files[0])} /></label>
          </div>
          <button className="btn gold" type="submit" disabled={busy}>
            {busy ? "Upload ho raha hai…" : "Upload Product"}
          </button>
          {msg && <div className="msg">{msg}</div>}
        </form>
      </div>

      <div className="panel">
        <h2>Dashboard Products ({products.length})</h2>
        <p>Ye woh products hain jo aap ne dashboard se upload kiye. Shop ke pehle 8 products website mein pehle se lage hain.</p>
        {products.map((p) => (
          <div className="prod-row" key={p.id}>
            {p.image ? <img src={p.image} alt="" /> : <img alt="" />}
            <div>
              <b>{p.title}</b>
              <br />
              <small>${Number(p.price).toFixed(2)} • {p.category}</small>
            </div>
            <button className="del" onClick={() => deleteDoc(doc(db, "products", p.id))}>Delete</button>
          </div>
        ))}
        <form>
          <button className="btn" type="button" onClick={() => signOut(auth)}>Logout ({user.email})</button>
        </form>
      </div>
    </main>
  );
}
