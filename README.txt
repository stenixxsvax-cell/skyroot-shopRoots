SkyRootSMP Vercel Checkout Project

Upload/import this project to Vercel.

Files:
- index.html
- api/config.js
- api/create-order.js
- api/capture-order.js

Vercel environment variables needed:
- PAYPAL_CLIENT_ID
- PAYPAL_SECRET

This version uses PayPal SANDBOX endpoint.
For real money later, change in api files:
https://api-m.sandbox.paypal.com
to:
https://api-m.paypal.com

Checkout contains:
- Minecraft nick
- Email
- Notes
- PayPal button
- PayPal QR code