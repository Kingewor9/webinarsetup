// ✏️ EDIT EVERYTHING FOR THE PAGE HERE. You shouldn't need to touch App.tsx.

export const config = {
  headline: "Free 15-Minute Video Reveals How To Sell Out Your Digital Products On Telegram Using AI",

  // Paste a normal YouTube or Vimeo link (watch link, youtu.be link, or vimeo.com/123456789)
  videoUrl: "https://youtu.be/JD3byZwYAdc?si=VO60CmguLDh6v9hQ",

  // Where the buy buttons send people (your checkout page)
  checkoutUrl: "https://paystack.shop/pay/-g663e3hjk",
  openCheckoutInNewTab: false,

  // Text on the checkout buttons (you can give each its own text)
  ctaTop: "Yes, I want this done for me",
  ctaBottom: "Get my Telegram setup now",
  ctaFinal: "Yes, I'm ready — set up my Telegram now",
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

  // "Who Am I" section: drop your photo into /public (e.g. /public/king-ewor.jpg) and set src: "/king-ewor.jpg".
  // Leave src empty ("") to show a placeholder box.
  aboutTitle: "Who Am I",
  aboutName: "Ewor Chinonye Success (King Ewor)",
  aboutRole: "Telegram Marketing Expert • 3+ Years Experience",
  aboutPhoto: {
    src: "/king-ewor.jpg",
    alt: "Ewor Chinonye Success, popularly known as King Ewor",
  },
  aboutParagraphs: [
    "My name is Ewor Chinonye Success, popularly known as King Ewor, and I'm a Telegram Marketing Expert with over 3 years of experience helping course creators and coaches sell out their offers and services online using Telegram.",
    "Some of the creators and specialists I've worked with include Benson Taofeek (TikTok Ads Specialist), Kenny Nwokoye, Victory Markson, Fortune Nnamdi, Osheku Tech, and more.",
  ],

  // Testimonials section: drop 5 photos into /public/testimonials and list them in testimonialPhotos.
  // Leave testimonialPhotos empty to show 5 placeholder boxes.
  // For video testimonials, paste a YouTube/Vimeo link OR a local video path (e.g. "/testimonials/video-1.mp4").
  testimonialsTitle: "See What People Are Saying About Me",
  testimonialPhotos: [
    { src: "/testimonials/testimonial1.jpg" },
    { src: "/testimonials/testimonial2.jpg" },
    { src: "/testimonials/testimonial3.jpg" },
    { src: "/testimonials/testimonial4.jpg" },
    { src: "/testimonials/testimonial5.jpg" },
  ] as { src: string; alt?: string }[],
  testimonialVideos: [
    { src: "https://youtu.be/CH4PIhyr9Zw?si=-S5qPNnfbiEYUWhI", title: "Victory Markson Testimonial" },
    { src: "https://youtube.com/shorts/OIV1QutbgYc?si=xlfKxu_hOqPTElop", title: "Osheku Tech Testimonial" },
  ] as { src: string; title: string }[],
};
