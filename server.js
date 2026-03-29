import express from "express";
import { paymentMiddleware, x402ResourceServer } from "@x402/express";
import { HTTPFacilitatorClient } from "@x402/core/server";
import { ExactStellarScheme } from "@x402/stellar/exact/server";

const PORT = 3001;
const NETWORK = "stellar:testnet";
const FACILITATOR_URL = "https://www.x402.org/facilitator";
const PAY_TO = "GCS54JMIAPED4FKOP2DHNEO2KFCH24DBIFUF5JQ76OZM7XTVJFULWKNP";

const app = express();

const facilitatorClient = new HTTPFacilitatorClient({ url: FACILITATOR_URL });
const resourceServer = new x402ResourceServer(facilitatorClient)
  .register(NETWORK, new ExactStellarScheme());

app.get("/", (_, res) =>
  res.json({ service: "CryptoSage", route: "/analyze", price: "$0.01", network: NETWORK })
);

app.use(
  paymentMiddleware(
    {
      "GET /analyze": {
        accepts: {
          scheme: "exact",
          price: "$0.01",
          network: NETWORK,
          payTo: PAY_TO,
        },
        description: "AI crypto market analysis",
      },
    },
    resourceServer,
  )
);

app.get("/analyze", async (req, res) => {
  const coin = req.query.coin || "bitcoin";
  try {
    const priceRes = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=usd&include_24hr_change=true`
    );
    const priceData = await priceRes.json();
    const coinData = priceData[coin];
    if (!coinData) return res.json({ error: "Coin not found" });
    const price = coinData.usd;
    const change = coinData.usd_24h_change?.toFixed(2);
    const sentiment = change > 0 ? "bullish" : "bearish";
    res.json({
      coin,
      price_usd: price,
      change_24h: `${change}%`,
      sentiment,
      analysis: `${coin.toUpperCase()} is trading at $${price}, ${change > 0 ? "up" : "down"} ${Math.abs(change)}% in the last 24h. Sentiment: ${sentiment}.`,
    });
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(PORT, () => {
  console.log(`CryptoSage running on http://localhost:${PORT}`);
});
