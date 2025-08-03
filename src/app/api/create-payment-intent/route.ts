// =============================================================================
// src/app/api/create-payment-intent/route.ts
// =============================================================================
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-07-30.basil",
});

export async function POST(request: NextRequest) {
  try {
    const { items, userId } = await request.json();

    // Calculate total amount
    const totalAmount = items.reduce((total: number, item: any) => {
      return total + item.quantity * 2900; // $29.00 in cents
    }, 0);

    // Add tax (10%)
    const finalAmount = Math.round(totalAmount * 1.1);

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: finalAmount,
      currency: "usd",
      metadata: {
        userId,
        items: JSON.stringify(items),
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error("Error creating payment intent:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
