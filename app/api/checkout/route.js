import Stripe from "stripe";
import { NextResponse } from "next/server";

export async function POST(req) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "Stripe abhi connect nahi hua. Vercel mein STRIPE_SECRET_KEY lagani hai." },
      { status: 503 }
    );
  }
  const { title, price, image, fileUrl } = await req.json();
  const amount = Math.round(Number(price) * 100);
  if (!title || !amount || amount < 50) {
    return NextResponse.json({ error: "Product ki maloomat theek nahi." }, { status: 400 });
  }
  const origin = new URL(req.url).origin;
  const stripe = new Stripe(key);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: amount,
          product_data: {
            name: title,
            images: image && image.startsWith("http") ? [image] : undefined,
          },
        },
      },
    ],
    metadata: { title, fileUrl: fileUrl || "" },
    success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/#shop`,
  });
  return NextResponse.json({ url: session.url });
}
