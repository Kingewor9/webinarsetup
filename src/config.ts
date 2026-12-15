// ✏️ EDIT EVERYTHING FOR THE PAGE HERE. You shouldn't need to touch App.tsx.

export const config = {
  headline: "Free 15-Minute Video Reveals How To Sell Out Your Digital Products On Telegram Using AI",

  // Paste a normal YouTube or Vimeo link (watch link, youtu.be link, or vimeo.com/123456789)
  videoUrl: "https://youtu.be/JD3byZwYAdc?si=VO60CmguLDh6v9hQ",

  // Where the buy buttons send people (your checkout page)
  checkoutUrl: "https://selar.com/77cv77d9t1",
  openCheckoutInNewTab: false,

  // Text on both buttons (you can give each its own text)
  ctaTop: "Yes, I want this done for me",
  ctaBottom: "Get my Telegram setup now",
  ctaNote: "Secure checkout on the next page",

  // Results & testimonials: drop images into /public/proofs and list them here.
  // Leave the list empty to show placeholder boxes.
  proofTitle: "What happens when the system runs",
  proofImages: [
    { src: "/proofs/results-1.jpg", alt: "Sales screenshot" },
    { src: "/proofs/results-2.jpg", alt: "Customer message" },
    { src: "/proofs/results-3.jpg" },
    { src: "/proofs/results-4.jpg" }
  ] as { src: string; alt: string }[],

  offerTitle: "Here's what we set up for you",
  offerItems: [
    "A brand-new Telegram channel, built from scratch to match your brand",
    "The right sales funnel for your brand and channel",
    "Your private Telegram DM account, set up and ready",
    "Automation for your private Telegram DM",
    "Automatic content creation for your new channel",
    "One month of content, created and scheduled",
    "A nurturing process that runs on its own, so you only focus on lead generation",
  ],
};
