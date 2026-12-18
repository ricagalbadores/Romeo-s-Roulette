ROMEO'S ROULETTE — PHONE CONTROLLER UPDATE

Project files:
- index.html: TV screen (main site URL)
- controller.html: phone controller (QR opens this page)
- netlify/functions/room.mjs: shared Table 001 state endpoint
- package.json and netlify.toml: Netlify build/function setup

IMPORTANT DEPLOY NOTE:
This update includes a Netlify Function, so it must be deployed with a Netlify build (for example, by connecting a GitHub repository to the EXISTING Netlify site, or using Netlify CLI). A basic static drag-and-drop upload may publish the HTML but will not build/deploy the function, so phone-to-TV sync will not work.

After a successful build deployment, open the main site URL on the TV and scan the QR code with the phone. Both pages use Table 001. The phone sends demo game display state; the TV mirrors the balance, bet, latest result, and history text.

Prototype only: simulated credits, no payments, cash prizes, withdrawals, or real-money wagering.
