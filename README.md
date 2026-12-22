# AlifBay Studio Store — Next.js Website

Kids Islamic / Urdu digital products ki shop. Stripe payment, Firebase admin dashboard
(product upload), Vercel par free hosting (`*.vercel.app` address, domain ki zaroorat nahi).

## Kya kya hai
- **Shop page** — 8 products pehle se lage hain, category filter ke saath, saaf easy design
- **Stripe payment** — Buy Now dabane par Stripe ka secure checkout khulta hai,
  payment ke baad buyer ko PDF download milti hai
- **Admin dashboard** (`/admin`) — login karke naya product upload karein:
  naam, price, category, description, cover image aur PDF. Product foran shop mein live.
- **Firebase** — products Firestore mein, cover/PDF Storage mein, admin login Auth se

## Live karne ka tareeqa (ek dafa ka kaam)

### 1. Firebase setup
1. Firebase Console mein naya project banayein (ya purana use karein)
2. **Authentication** > Sign-in method > **Email/Password** on karein
3. **Firestore Database** banayein, phir `firestore.rules` ka code Rules tab mein paste karein
4. **Storage** on karein, phir `storage.rules` ka code Rules tab mein paste karein
5. Project Settings > Your apps > **Web app** add karein, wahan se config keys milengi

### 2. GitHub par code
Is folder ko ek nayi GitHub repository mein push karein.

### 3. Vercel par deploy
1. Vercel > Add New Project > GitHub repo select karein
2. **Environment Variables** mein ye sab lagayein (`.env.example` dekhein):
   - Firebase ki 6 `NEXT_PUBLIC_FIREBASE_*` keys
   - `STRIPE_SECRET_KEY` (Stripe Dashboard > Developers > API keys > Secret key)
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
3. Deploy dabayein — website `alifbay-....vercel.app` par live ho jayegi

**Zaroori:** Stripe secret key kabhi chat, GitHub ya kisi ko mat bhejein.
Sirf Vercel ke Environment Variables mein lagayein.

### 4. Pehla product
Website par `/admin` kholein, apna email/password likhein (pehli dafa account ban jayega),
phir product upload karein.

## Note
- Pehle 8 products ki PDF abhi website mein nahi lagi, is liye un par payment ke baad
  download ki jagah email wala message aayega. Dashboard se wohi products PDF ke saath
  dobara upload kar dein to download foran milne lagega.
- Stripe test karne ke liye pehle test keys (`sk_test_...`) lagayein aur card
  `4242 4242 4242 4242` se test payment karein. Sab theek ho to live keys laga dein.
