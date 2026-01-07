import Stripe from "stripe"
import Order from "../model/order.js"

export const checkout = async (req, res) => {
    try {
        const { cartItems, email } = req.body;

        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || process.env.Stripe_Secretkey);

        const lineItems = cartItems.map((item) => ({
            price_data: {
                currency: "inr",
                product_data: {
                    name: item.title,
                },
                unit_amount: Math.round(item.price * 100),
            },
            quantity: item.quantity || 1,
        }));

        const totalAmount = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: lineItems,
            mode: "payment",
            success_url: `${process.env.CLIENT_URL}/success`,
            cancel_url: `${process.env.CLIENT_URL}/cancel`,
        });

        await Order.create({
            email,
            items: cartItems,
            totalAmount,
            paymentStatus: "pending",
            stripeSessionId: session.id,
        });

        res.status(200).json({ url: session.url });
    } catch (error) {
        res.status(500).json({ message: "checkout failed", error: error.message });
    }
};

