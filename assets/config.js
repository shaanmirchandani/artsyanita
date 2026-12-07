/* ===========================================================
   CARDS BY ANIATA: EDIT EVERYTHING HERE
   This is the only file you need to change for content.
   Anything in [brackets] or marked PLACEHOLDER must be
   confirmed with Aniata before launch.
   =========================================================== */
const CONFIG = {
  email: "hello@example.com",            // PLACEHOLDER: Aniata's email

  // Order + custom-request delivery. GitHub Pages can't send email itself, so:
  //   - Paste a free Formspree endpoint (https://formspree.io → New form) and orders arrive in her inbox, or
  //   - Leave empty and the buyer's own email app opens with the order filled in.
  formEndpoint: "",

  // CUSTOMER ACCOUNTS (Supabase). Leave both empty to hide sign-in completely.
  // Supabase → Project Settings → API: "Project URL" and the "anon public" key.
  // The anon key is meant to be public; supabase/setup.sql makes sure customers only see their own data.
  supabase: { url: "https://hzppqndfikjdilkcafxy.supabase.co/rest/v1/", anonKey: "sb_publishable_8DLUmJuvyE_xrSTIbAhZWg_mMQ8nXjY" },
  googleSignIn: true,                    // show "Continue with Google" (enable Google in Supabase first)

  // PAYMENT: pick ONE method.
  //   "paypal" -> handle = PayPal.me name (amount filled in automatically)
  //   "venmo"  -> handle = Venmo username (amount + order note filled in automatically)
  //   "link"   -> url = any payment page (Stripe Payment Link, Square, Ko-fi…). The buyer enters the amount there.
  payment: { method: "paypal", handle: "", url: "", label: "PayPal" },   // PLACEHOLDER

  delivery: ["Pickup", "Local drop-off", "Shipping"],                    // PLACEHOLDER: options she actually offers
  socials: [ /* { label: "Instagram", url: "https://instagram.com/..." } */ ],

  categories: ["Classic", "Whimsical", "Minimal", "Photo", "Bundles"],
  madeNote: "Made to order. [Allow X days before it ships or is ready for pickup.]",          // PLACEHOLDER
  cardDetails: ["[Size, e.g. 5×7 in, folded]", "[Paper / card stock]", "[Envelope included?]", "Blank inside, or add your own message"], // PLACEHOLDER

  // price = number in USD (PLACEHOLDER prices). featured: true = shown on the home page.
  products: [
    { name:"Evergreen Classic",  cat:"Classic",   price:6,  art:"tree",      featured:true, colors:["#9e2b25","#1f5a43","#e8c46a"], desc:"A layered evergreen with little gold ornaments. Warm, traditional and the one people ask for most." },
    { name:"Gold Star Night",    cat:"Classic",   price:6,  art:"star",      featured:true, colors:["#0f2a3f","#1b4161","#e8c46a"], desc:"A single bright star over a deep midnight sky. Quiet and timeless." },
    { name:"Little Ornament",    cat:"Whimsical", price:5,  art:"ornament",  featured:true, colors:["#f3e6d3","#b3312a","#d2a649"], desc:"A cheerful red bauble with a hand-drawn shine. Playful without being loud." },
    { name:"First Snow",         cat:"Minimal",   price:5,  art:"snowflake", colors:["#dfe9ee","#5d8aa0","#ffffff"], desc:"One soft blue snowflake on a pale winter background. Clean and calm." },
    { name:"Holly Wreath",       cat:"Classic",   price:6,  art:"wreath",    featured:true, colors:["#f7efe2","#2b6a4e","#b3312a"], desc:"A full green wreath with red berries and a little bow." },
    { name:"Wrapped With Love",  cat:"Whimsical", price:5,  art:"gift",      colors:["#1f5a43","#b3312a","#e8c46a"], desc:"A gift box tied up in gold ribbon, for people who love giving." },
    { name:"Midnight Flurry",    cat:"Minimal",   price:5,  art:"snowflake", colors:["#132b3b","#cfe3ee","#e8c46a"], desc:"A white snowflake on deep navy with a small gold center." },
    { name:"Family Photo Card",  cat:"Photo",     price:8,  art:"photo",     colors:["#b3312a","#2b6a4e","#e8c46a"], desc:"Your own photo, made into this year's family card. After you order, I'll email you about sending the photo." },
    { name:"Mixed Bundle of 10", cat:"Bundles",   price:45, art:"gift",      colors:["#e8c46a","#9e2b25","#1f5a43"], desc:"Ten cards with a mix of this year's designs, each with an envelope. Easy for a whole list of people." }
  ],

  reviews: [   // PLACEHOLDER: use real customer reviews only
    { text:"[Paste a real customer review here]", name:"[Customer name]" },
    { text:"[Paste a second real review here]",   name:"[Customer name]" },
    { text:"[Paste a third real review here]",    name:"[Customer name]" }
  ],

  faq: [       // PLACEHOLDER answers in [brackets]
    { q:"How far ahead should I order?",   a:"[Order deadline, e.g. order by December 15 to have them before Christmas.]" },
    { q:"How do I get my cards?",          a:"[Pickup location / local drop-off area / shipping cost and time.]" },
    { q:"How does payment work?",          a:"At checkout you'll go to a secure payment page to pay. I'll email you to confirm your order once it's in." },
    { q:"Do I need an account to order?",  a:"No. You can check out as a guest. With an account, your details are saved and you can see your past orders and their status." },
    { q:"Can I add a message inside?",     a:"Yes. On each card's page you can type a message, and I'll write it inside for you." },
    { q:"Can you make something custom?",  a:"Usually, yes. Use the custom card form and tell me your idea." },
    { q:"Is there a minimum order?",       a:"[Minimum order, if any.]" }
  ]
};
