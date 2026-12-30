// Single source of truth for the visible FAQ section AND the FAQPage JSON-LD
// schema (Google requires both to match).
export const FAQS = [
  [
    "What is Vyom?",
    "Vyom is a Jarvis-style AI assistant with two bodies: a mobile app for Android and a desktop app for PC. Both share one brain — a Cloudflare Worker you deploy yourself — so your assistant is the same being on every device.",
  ],
  [
    "How do I control my PC from my Android phone?",
    "Install the mobile APK and the PC app, deploy the backend to your Cloudflare account, and enter the same secret code in both apps. From then on, anything you ask the mobile body — drafts, notes, commands — is relayed through the shared brain and lands on your PC instantly.",
  ],
  [
    "What do I need to deploy the Cloudflare backend?",
    "A free Cloudflare account and five commands: install Wrangler, log in, open the project folder, run wrangler deploy, then set your secret with wrangler secret put VYOM_SECRET_CODE. The full walkthrough is in the Deploy section above.",
  ],
  [
    "Is Vyom free?",
    "The apps are free downloads, and the backend comfortably fits Cloudflare's free Workers tier — for a personal two-device setup, you will likely pay nothing.",
  ],
  [
    "Which AI model powers Vyom?",
    "The brain is model-agnostic: point your deployed worker at any OpenAI-compatible endpoint — GLM, GPT, Claude, or a local gateway — and both bodies inherit it.",
  ],
  [
    "Does Vyom work offline?",
    "Wake word and on-device basics stay alive offline, but the shared brain needs a round-trip to your Worker — that's what keeps both bodies in sync.",
  ],
];
