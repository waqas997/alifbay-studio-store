import Stripe from "stripe";
import { NextResponse } from "next/server";

// Payment ke baad download link sirf tab milta hai jab Stripe confirm kare ke paisay aa gaye.
export async function GET(req) {
  const key = process.env.STRIPE_SECRET_KEY;
  const sessionId = new URL(req.url).searchParams.get("session_id");
  if (!key || !sessionId) return NextResponse.json({ paid: false });
  try {
    const stripe = new Stripe(key);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const paid = session.payment_status === "paid";
    return NextResponse.json({
      paid,
      title: session.metadata?.title || "",
      fileUrl: paid ? session.metadata?.fileUrl || "" : "",
    });
  } catch {
    return NextResponse.json({ paid: false });
  }
}
