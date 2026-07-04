# SAAR — House of Identity

A responsive, multi-page fragrance commerce frontend built with React, Vite, Tailwind CSS, React Router, Framer Motion, Zustand, and React Icons.

## Run

```bash
npm install
npm run dev
```

Use `npm run build` for a production build.

## Structure

Mock catalog data and collection copy live in `src/data/products.js`; quiz prompts live in `src/data/quizQuestions.js`. Cart, quiz, and member state are session-only Zustand stores in `src/store/stores.js`.

## Intentional stubs

Payment, fulfillment, authentication, account persistence, real product photography, voucher validation, and engraving image generation require backend integrations. Checkout currently ends in a static confirmation state; archive authentication is a local toggle; engraving is a CSS preview.
