# CryptoSage

An AI crypto market analysis agent paywalled with x402 on Stellar. Pay $0.01 USDC per request, get back real-time crypto analysis powered by CoinGecko data.

Built entirely on a mobile phone using Termux — no laptop required.

## How It Works

1. Client hits /analyze?coin=bitcoin
2. Server responds with 402 Payment Required
3. Client signs and pays $0.01 USDC on Stellar testnet
4. Server returns crypto market analysis
5. Payment settles on-chain via x402 facilitator

## Stack

- Node.js + Express (running in Termux on Android)
- x402 payment middleware (@x402/express)
- Stellar testnet (USDC)
- CoinGecko API (live price data)

## Setup

Install Termux from F-Droid, then:

pkg install nodejs
npm install

Create a .env file:

STELLAR_PRIVATE_KEY=YOUR_STELLAR_SECRET_KEY

Fund your wallet with testnet XLM and USDC:
- https://lab.stellar.org/account/fund
- https://faucet.circle.com

## Run

Terminal 1 - Start server:

node server.js

Terminal 2 - Start client:

node client.js

## Example Response

coin: bitcoin
price_usd: 66524
change_24h: -0.55%
sentiment: bearish
analysis: BITCOIN is trading at $66524, down 0.55% in the last 24h. Sentiment: bearish.

## Hackathon

Built for Stellar Hacks: Agents - x402 Agent-Native Challenge
