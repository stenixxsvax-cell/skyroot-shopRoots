export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { cartTotal } = req.body || {};

    if (!cartTotal || isNaN(Number(cartTotal)) || Number(cartTotal) <= 0) {
      return res.status(400).json({ error: "Invalid cart total" });
    }

    const auth = Buffer.from(
      process.env.PAYPAL_CLIENT_ID + ":" + process.env.PAYPAL_SECRET
    ).toString("base64");

    const paypalRes = await fetch("https://api-m.sandbox.paypal.com/v2/checkout/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic " + auth
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [{
          amount: {
            currency_code: "EUR",
            value: Number(cartTotal).toFixed(2)
          }
        }]
      })
    });

    const data = await paypalRes.json();
    return res.status(paypalRes.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}