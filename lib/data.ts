// Central catalogue. Add a product to `products` and it appears automatically on its category page,
// the catalogue, the sitemap and gets its own page with ingredients, benefits and how-to-use.

export type Category = {
  slug: string;
  name: string;
  intro: string;
  enquiryNoun: string; // used in WhatsApp message: "your <noun>"
  order: number;
  published: boolean;
  tone: "coral" | "olive" | "beige" | "pink";
};

export type Ingredient = { name: string; role: string };

export type Product = {
  slug: string;
  name: string;
  categorySlug: string;
  description: string;       // one-line teaser used on cards
  story: string;             // a few warm sentences on the product page
  mrp: number;               // original price in rupees (shown struck through)
  price: number;             // selling price after the discount, in rupees (set from MRP in the price table below)
  kind: "art" | "photo";     // art = hand-drawn scene (components/ProductArt.tsx, keyed by slug), photo = product photo (5:6) in `image`
  image?: string;            // photo products only: /images/products/<slug>.webp
  bestSeller?: boolean;      // shows the gold "Best Seller" seal on the card and product page
  tint?: string;             // backdrop colour for bottle shelves
  ingredients: Ingredient[];
  benefits: string[];
  usage?: string[];
  goodFor?: string;          // who / which skin or hair type
  caution?: string;
};

export const categories: Category[] = [
  { slug: "soaps", name: "Handmade Soaps", enquiryNoun: "soaps", order: 1, published: true, tone: "olive",
    intro: "Small-batch herbal soaps poured by hand into butterfly, sunflower, oval and even little vehicle moulds. Neem, rice, avocado, fitkari, mulethi and more." },
  { slug: "hair-care", name: "Hair Care", enquiryNoun: "hair care products", order: 2, published: true, tone: "olive",
    intro: "Seven herbal shampoos, each named for the ingredient it is built around, plus a keratin hair mask and a herbal hair colour." },
  { slug: "oils", name: "Herbal Oils", enquiryNoun: "herbal oils", order: 3, published: true, tone: "beige",
    intro: "Pure coconut oil, a 32-herb hair oil, an eyebrow oil and face roll-ons for glow, anti-ageing and pigmentation. Small bottles that do a lot." },
  { slug: "face-washes", name: "Face Washes", enquiryNoun: "face washes", order: 4, published: true, tone: "coral",
    intro: "Herbal face washes for everyday cleansing: mulethi, rice, Moroccan whitening and a salicylic acid wash for acne-prone skin." },
  { slug: "face-packs", name: "Face Packs & Scrubs", enquiryNoun: "face packs and scrubs", order: 5, published: true, tone: "beige",
    intro: "Powder face packs you mix fresh at home (ubtan, coffee, rice and acne) and a coffee scrub, for a quiet self-care moment." },
  { slug: "facial-kits", name: "Facial Kits", enquiryNoun: "facial kits", order: 6, published: true, tone: "pink",
    intro: "Facial kits that take you step by step, from five-jar facials to day-and-night kits for acne, pigmentation and ageing skin." },
  { slug: "creams", name: "Creams & Bleach", enquiryNoun: "creams", order: 7, published: true, tone: "pink",
    intro: "Herbal creams and a facial bleach, made in small batches in our home kitchen." },
  { slug: "sun-care", name: "Sun Care", enquiryNoun: "sun care products", order: 8, published: true, tone: "coral",
    intro: "A lavender SPF 50 sunscreen and a peach SPF moisturiser, for skin that spends time outdoors." },
  { slug: "beauty-essentials", name: "Beauty Essentials", enquiryNoun: "beauty essentials", order: 9, published: true, tone: "coral",
    intro: "Rose water, neem toner, an under-eye kit and a painless wax powder. The small things that finish a routine." },
  { slug: "face-gels", name: "Face Gels", enquiryNoun: "face gels", order: 10, published: true, tone: "beige",
    intro: "Light, glowing herbal gels in little jars: kumkumadi, golden glow, cloves and a pink pigmentation gel." },
  { slug: "serums", name: "Serums", enquiryNoun: "serums", order: 11, published: true, tone: "pink",
    intro: "Small bottles of serum for brightness, dark spots and soft lips: rice niacinamide, vitamin C, mulethi majishtha and rose lip serum." },
  { slug: "body-care", name: "Body Care", enquiryNoun: "body care products", order: 12, published: true, tone: "olive",
    intro: "Herbal body washes in avocado, vitamin C and whitening, plus a foot balm for dry, cracked heels." },
];

export const DISCOUNT = 0.5; // 50% off every product. Change this one number to change the sale.
export const formatPrice = (n: number) => `Rs. ${n.toLocaleString("en-IN")}`;
export const discountPercent = Math.round(DISCOUNT * 100);

type Raw = Omit<Product, "mrp" | "price">;
const P = (p: Omit<Raw, "kind"> & { kind?: Product["kind"] }): Raw => ({
  kind: "art", ...p,
});

const shampoo = (slug: string, name: string, tint: string, description: string, story: string,
  ingredients: Ingredient[], benefits: string[], bestSeller = false): Raw => ({
  slug, name, bestSeller, categorySlug: "hair-care", kind: "photo", tint, description, story,
  image: `/images/products/${slug}.webp`, ingredients, benefits,
  usage: ["Wet your hair and scalp well.", "Pump a small amount into your palm and massage into the scalp.", "Work the lather down the lengths.", "Rinse thoroughly with water."],
  goodFor: "All hair types",
});

const rawProducts: Raw[] = [
  /* ------------------------------ SOAPS ------------------------------ */
  P({ slug: "neem-soap", name: "Antiseptic Neem Soap", categorySlug: "soaps", kind: "photo", image: "/images/products/neem-soap.webp",
    description: "Forest-green butterflies for days when you want to feel clear and fresh.",
    story: "Neem has grown in Punjabi courtyards for longer than anyone can remember, and this bar is our thank-you to it. We pour it by hand into butterfly, sunflower and oval moulds, and it lathers up cool, green and herby. It is the one to reach for after a long, dusty, sticky day.",
    ingredients: [
      { name: "Neem extract", role: "Natural antiseptic, antibacterial and purifying" },
      { name: "Glycerine soap base", role: "Gentle, moisturising cleansing base" },
      { name: "Neem leaf", role: "Gives the bar its deep green colour" },
    ],
    benefits: ["Helps fight acne and pimples", "Helps reduce rashes and skin irritation", "Deep cleanses and detoxifies", "Soothes itching and inflammation", "Supports body-odour control and summer care"],
    usage: ["Wet skin with water.", "Rub the soap gently on skin and lather.", "Rinse thoroughly and pat dry."],
    goodFor: "Oily, dry, sensitive and acne-prone skin. Gentle enough for the whole family." }),
  P({ slug: "rice-soap", name: "Rice Soap", categorySlug: "soaps", kind: "photo", image: "/images/products/rice-soap.webp",
    description: "A cream-white bar that feels like a spoonful of rice milk on your skin.",
    story: "Rice is the quiet hero of every Indian kitchen, so we gave it a bar of its own. It is soft, creamy and gentle, the kind of soap you can use every single day without thinking twice. We make it in small butterfly-shaped batches and let it set slowly.",
    ingredients: [
      { name: "Rice extract", role: "Brightening, nourishing and gently cleansing" },
      { name: "Glycerine soap base", role: "Gentle, moisturising cleansing base" },
    ],
    benefits: ["Brightens and evens skin tone", "Cleanses gently without dryness", "Soothes and moisturises sensitive skin", "Helps reduce tan and dark spots", "Leaves skin soft, smooth and glowing"],
    usage: ["Wet skin with water.", "Rub the soap gently on skin and lather.", "Rinse thoroughly and pat dry."],
    goodFor: "Normal, dry, sensitive, oily and combination skin. Safe for daily use." }),
  P({ slug: "avocado-soap", name: "Avocado Soap", categorySlug: "soaps", kind: "photo", image: "/images/products/avocado-soap.webp",
    description: "Soft green butterflies, rich and creamy, like a face mask you can wash with.",
    story: "This is our softest, most pampering bar. Avocado goes in for richness, a pinch of herbal powder gives it its tiny green flecks, and the glycerine base keeps it kind to your skin. It is a good one for tired, thirsty skin.",
    ingredients: [
      { name: "Avocado", role: "Rich, nourishing and moisturising" },
      { name: "Herbal powder", role: "Gives the bar its flecks and a mild herbal scrub" },
      { name: "Glycerine soap base", role: "Gentle, moisturising cleansing base" },
    ],
    benefits: ["Moisturises and nourishes skin", "Soothes irritated skin", "Enhances skin elasticity"],
    usage: ["Wet skin with water.", "Rub the soap gently on skin and lather.", "Rinse thoroughly and pat dry."],
    goodFor: "Dry and tired skin" }),
  P({ slug: "pigmentation-soap", name: "Pigmentation Soap", categorySlug: "soaps", kind: "photo", image: "/images/products/pigmentation-soap.webp",
    description: "A deep-brown sunflower bar with turmeric, aloe and a squeeze of lemon.",
    story: "Turmeric has been part of Indian skin care for generations, so it was an easy choice for this bar. Aloe cools it down and lemon keeps it fresh. Pressed into a little brown sunflower, it asks for patience: use it daily and give it time.",
    ingredients: [
      { name: "Turmeric (haldi)", role: "Traditional brightening herb" },
      { name: "Aloe vera", role: "Cooling and soothing" },
      { name: "Lemon", role: "Helps brighten and freshen" },
      { name: "Glycerine soap base", role: "Gentle, moisturising cleansing base" },
    ],
    benefits: ["Helps fade dark spots", "Helps even out skin tone", "Helps reduce pigmentation"],
    usage: ["Wet skin with water.", "Rub the soap gently over the area and lather.", "Rinse thoroughly and pat dry. Use daily for steady results."],
    goodFor: "Uneven skin tone and dark spots" }),
  P({ slug: "fitkari-soap", name: "Fitkari (Alum) Soap", categorySlug: "soaps", kind: "photo", image: "/images/products/fitkari-soap.webp",
    description: "Oval bars with fitkari, the old-fashioned way to feel fresh and clean.",
    story: "Fitkari (alum) was in every grandmother's bathroom for a reason. We set it into glycerine with a few herbal powders, so you get that crisp, tight, just-washed feeling without the harshness. Great for the face, great for the body, and especially good in summer.",
    ingredients: [
      { name: "Fitkari (alum)", role: "Natural astringent that tightens pores" },
      { name: "Herbal powders", role: "Soothe skin and give the bar its flecks" },
      { name: "Glycerine soap base", role: "Gentle, moisturising cleansing base" },
    ],
    benefits: ["Tightens pores", "Helps control excess oil and sweat", "Effective odour control", "Helps with acne and pimples", "Soothes skin itching and irritation", "Improves skin texture"],
    usage: ["Wet face or body with water.", "Rub the soap gently on skin and lather.", "Rinse thoroughly and pat dry."],
    goodFor: "Face and body cleansing, suitable for all skin types" }),
  P({ slug: "manicure-pedicure-scrub-soap", name: "Manicure Pedicure Scrub Soap", categorySlug: "soaps", kind: "photo", image: "/images/products/manicure-pedicure-scrub-soap.webp",
    description: "A scalloped scrub bar that turns bath time into a little spa visit for hands and feet.",
    story: "Hands and feet do the most work and get the least care. This bar is made with a natural herbal scrub and aloe, so one scrub in the bath leaves elbows, knees, hands and heels feeling softer and looking fresher. Keep it near the sink and use it often.",
    ingredients: [
      { name: "Natural herbal scrub", role: "Exfoliates dead skin and helps lift tan" },
      { name: "Aloe vera", role: "Soothes and softens" },
      { name: "Glycerine soap base", role: "Gentle, moisturising cleansing base" },
    ],
    benefits: ["Removes dead skin", "Deep cleansing", "Smooth and soft hands and feet", "Helps with tan removal"],
    usage: ["Wet hands or feet.", "Scrub gently with the bar in circular motions.", "Rinse well and moisturise."],
    goodFor: "Hands, feet, elbows and knees" }),
  P({ slug: "moroccan-whitening-soap", name: "Moroccan Whitening Soap", categorySlug: "soaps", kind: "photo", image: "/images/products/moroccan-whitening-soap.webp",
    description: "A bright blue butterfly bar that brings a little Marrakech into your bathroom.",
    story: "You will spot this one on the shelf straight away, with its bright blue wings. It is a gentle everyday cleanser for the neck, elbows and everywhere else that tends to look a little dull, and it is safe for kids too.",
    ingredients: [
      { name: "Skin-brightening herbal extracts", role: "Help brighten and even out skin tone" },
      { name: "Moisturising botanicals", role: "Keep skin soft and nourished" },
      { name: "Glycerine soap base", role: "Gentle, moisturising cleansing base" },
    ],
    benefits: ["Deep cleansing", "Skin brightening", "Helps reduce blackness and dark spots on neck and elbows", "Moisturises and nourishes"],
    usage: ["Wet skin with water.", "Gently rub the soap on skin.", "Rinse thoroughly and pat dry."],
    goodFor: "All skin types. Kids and adults." }),

  P({ slug: "kids-special-soap", name: "Skin Whitening Kid's Special Soap", categorySlug: "soaps", kind: "photo", image: "/images/products/kids-special-soap.webp",
    description: "Fun blue vehicle soaps with aloe vera and milk protein for soft, bright, healthy skin.",
    story: "A bath-time favourite: a smiling train, a car, a bus and a jeep, all in bright blue soaps made for little skin. Enriched with aloe vera and milk protein, they cleanse gently, moisturise and brighten skin naturally, leaving it soft, smooth and healthy. They are safe and mild for kids, perfect for daily use and dermatologist tested.",
    ingredients: [
      { name: "Aloe vera", role: "Soothes and moisturises the skin" },
      { name: "Milk protein", role: "Nourishes and softens the skin" },
      { name: "Natural ingredients", role: "Gentle on kids' skin" },
    ],
    benefits: ["Skin whitening, brightens naturally", "Gentle cleansing", "Moisturising care", "Soft and smooth skin", "Bright and healthy glow", "Safe and mild for kids"],
    usage: ["Wet skin with water.", "Rub the soap gently on skin and lather.", "Rinse thoroughly and pat dry."],
    goodFor: "Kids. Perfect for daily use. Dermatologist tested." }),
  P({ slug: "korean-whitening-soap", name: "Korean Whitening Soap", categorySlug: "soaps", kind: "photo", image: "/images/products/korean-whitening-soap.webp",
    description: "A pearly white sunflower soap that brightens skin, fades dark spots and improves texture.",
    story: "Shaped like a pearly white sunflower, this Korean-style whitening soap is made from 100% natural herbal ingredients. Used regularly, it brightens your skin, helps fade dark spots and improves skin texture.",
    ingredients: [
      { name: "Natural herbal ingredients", role: "Brighten skin, fade dark spots and improve skin texture" },
    ],
    benefits: ["Brightens skin", "Fades dark spots", "Improves skin texture", "100% natural herbal"],
    usage: ["Wet skin with water.", "Rub the soap gently on skin and lather.", "Rinse thoroughly and pat dry."],
    goodFor: "Face and body. Daily use." }),
  P({ slug: "d-tan-soap", name: "Ghar Magic De-Tan Soap", categorySlug: "soaps", kind: "photo", image: "/images/products/d-tan-soap.webp",
    description: "A handmade two-tone De-Tan soap that removes tan, deep cleanses and brings out a natural glow.",
    story: "Ghar Magic De-Tan Soap is a pure, natural, herbal, handmade bar, with a creamy white base topped with a golden herbal layer. It gently cleanses, removes tan, evens out skin tone and leaves skin hydrated with a natural glow. It is mild enough for kids too, with a tear-free, non-irritating formula that is safe for sensitive skin and daily use.",
    ingredients: [
      { name: "Turmeric", role: "Traditional herb that brightens and evens out skin tone" },
      { name: "Sandalwood (chandan)", role: "Soothes skin and adds a natural glow" },
      { name: "Aloe vera", role: "Hydrates and soothes the skin" },
    ],
    benefits: ["Removes tan", "Gives a natural glow", "Deep cleansing", "Evens skin tone", "Hydrating", "Mild, non-irritating and safe for kids and sensitive skin"],
    usage: ["Rub the soap on wet skin to create lather.", "Gently massage on face and body.", "Rinse thoroughly and pat dry."],
    goodFor: "Everyone, kids too. Daily use. 100% natural, handmade, free of harmful chemicals and cruelty free." }),

  /* ------------------------------ FACE WASH ------------------------------ */
  P({ slug: "mulethi-majesta-face-wash", name: "Mulethi Majesta Face Wash", categorySlug: "face-washes", kind: "photo", image: "/images/products/mulethi-majesta-face-wash.webp",
    description: "A copper-red face wash built around mulethi, the root our grandmothers swore by.",
    story: "Mulethi (liquorice root) has been a quiet favourite in home remedies for ages. We pair it with gentle herbal extracts in a soft-lathering wash that cleans without that tight, squeaky feeling. It is the one that goes next to your sink for morning and night.",
    ingredients: [
      { name: "Mulethi (liquorice root)", role: "Brightens and calms the skin" },
      { name: "Herbal extracts", role: "Cleanse without stripping" },
      { name: "Gentle cleansing base", role: "Lathers softly for daily use" },
    ],
    benefits: ["Brightens and evens skin tone", "Soothes and calms irritated skin", "Helps fight acne and reduce blemishes", "Deep cleanses without drying", "Leaves skin fresh, soft and glowing"],
    usage: ["Wet your face.", "Take a small amount.", "Massage gently in circular motion.", "Rinse with water and pat dry."],
    goodFor: "All skin types, daily use" }),

  P({ slug: "rice-face-pack", name: "Rice Face Pack", categorySlug: "face-packs", kind: "photo", image: "/images/products/rice-face-pack.webp",
    description: "A 100% natural rice pack for detan and a natural glow. Kids can use it too.",
    story: "Made with 100% natural rice, this face pack is for detan and a natural glow. Mix it fresh with rose water or milk, spread it on, and let it tighten, lighten and deeply cleanse your skin. It is chemical free, safe and gentle with no side effects, and suits all skin types, kids included.",
    ingredients: [
      { name: "Natural rice", role: "100% natural rice powder that tightens skin, lifts tan and removes blackheads and whiteheads" },
      { name: "Rose water or milk", role: "Mixed in by you, to make a smooth paste" },
    ],
    benefits: ["Skin tightening", "Removes blackheads and whiteheads", "Skin lightening and detan", "Gives a natural glow", "Deep cleansing and deep nourishment", "Reduces tan and brightens skin", "Improves skin texture", "No side effects, suitable for all skin types, kids can also use"],
    usage: ["Take the required amount of rice face pack.", "Mix with rose water or milk into a smooth paste.", "Apply evenly on face and neck.", "Leave it for 15 to 20 minutes.", "Rinse with normal water. Use 2 to 3 times a week for best results."],
    goodFor: "All skin types, kids too. Chemical free." }),
  P({ slug: "coffee-scrub", name: "Coffee Scrub", categorySlug: "face-packs", kind: "photo", image: "/images/products/coffee-scrub.webp",
    description: "A natural coffee scrub for face and body that removes tan and dirt. 100 g.",
    story: "Pure coffee and herbal goodness in one jar. Use it as a face scrub, a body exfoliator, a pre-makeup scrub or a weekly skincare treat: it removes tan and dirt, exfoliates dead skin cells, unclogs pores and leaves skin with a natural, healthy glow. It is 100% natural, paraben free, sulfate free and cruelty free. It comes in a 100 g jar.",
    ingredients: [
      { name: "Pure coffee", role: "Natural exfoliant that lifts tan, dirt and dead skin cells" },
      { name: "Herbal ingredients", role: "Herbal goodness for a gentle, radiant finish" },
    ],
    benefits: ["Removes tanning and dirt", "Exfoliates dead skin cells", "Unclogs pores and clears skin", "Improves blood circulation", "Gives a natural, healthy glow"],
    usage: ["Take a small amount on damp skin.", "Massage gently in circular motions for a minute or two.", "Rinse well with water and pat dry. Use once a week."],
    goodFor: "Face and body. Use as a face scrub, body exfoliator, pre-makeup scrub or weekly skincare. 100 g jar. Paraben free, sulfate free, cruelty free.",
    caution: "Keep away from the eyes and do not scrub hard on sensitive skin." }),

  /* ---------------------------- FACIAL KITS ---------------------------- */
  P({ slug: "vitamin-c-facial-kit", name: "Vitamin C Facial Kit", categorySlug: "facial-kits", kind: "photo", image: "/images/products/vitamin-c-facial-kit.webp",
    description: "Five jars in sunny orange tones, a whole salon facial for your own bathroom.",
    story: "Cleanser, scrub, cream, gel and mask: the five steps of a proper facial, lined up in order so you never have to guess. The kit is built around vitamin C from orange and is all about leaving your skin looking fresh and bright. Put on your favourite song and take your time.",
    ingredients: [
      { name: "Vitamin C (orange)", role: "Brightening, antioxidant protection" },
      { name: "Natural extracts", role: "Nourish and hydrate through all five steps" },
    ],
    benefits: ["Brightens skin tone", "Hydrates and nourishes", "Reduces dullness and dark spots", "Improves skin texture", "Gives a healthy, radiant glow"],
    usage: ["Step 1, Cleanser: deep cleanses and removes impurities.", "Step 2, Scrub: exfoliates dead skin and unclogs pores.", "Step 3, Cream: moisturises and brightens.", "Step 4, Gel: hydrates and soothes.", "Step 5, Mask: nourishes and revitalises."],
    goodFor: "All skin types" }),

  P({ slug: "green-tea-facial-kit", name: "Organic Green Tea Facial Kit", categorySlug: "facial-kits", kind: "photo", image: "/images/products/green-tea-facial-kit.webp",
    description: "Five calm green jars that fight acne and soothe redness.",
    story: "Cleanser, scrub, cream, gel and mask, all in the fresh greens of green tea. This organic kit fights acne and pimples, calms and soothes the skin, reduces redness and irritation, and is rich in antioxidants for youthful-looking skin.",
    ingredients: [
      { name: "Green tea", role: "Rich in antioxidants, calms skin and helps fight acne and pimples" },
    ],
    benefits: ["Fights acne and pimples", "Calms and soothes the skin", "Reduces redness and irritation", "Rich in antioxidants for youthful skin"],
    usage: ["Step 1, Cleanser: deep cleanses and removes impurities.", "Step 2, Scrub: exfoliates dead skin and unclogs pores.", "Step 3, Cream: moisturises and nourishes.", "Step 4, Gel: hydrates and soothes.", "Step 5, Mask: nourishes and revitalises."],
    goodFor: "All skin types, especially acne-prone or irritated skin" }),
  P({ slug: "red-wine-anti-aging-facial-kit", name: "Organic Red Wine Anti-Ageing Facial Kit", categorySlug: "facial-kits", kind: "photo", image: "/images/products/red-wine-anti-aging-facial-kit.webp",
    description: "Five jars in grape and wine tones to firm skin and soften fine lines.",
    story: "Cleanser, scrub, cream, gel and mask in the colours of red grapes and a glass of red wine. This organic anti-ageing kit reduces fine lines and wrinkles, firms and tightens the skin, improves skin elasticity and revitalises and nourishes tired skin.",
    ingredients: [
      { name: "Red wine", role: "Antioxidant-rich ingredient that helps firm skin and soften fine lines" },
      { name: "Grapes", role: "Revitalise and nourish the skin" },
    ],
    benefits: ["Reduces fine lines and wrinkles", "Firms and tightens the skin", "Improves skin elasticity", "Revitalises and nourishes"],
    usage: ["Step 1, Cleanser: deep cleanses and removes impurities.", "Step 2, Scrub: exfoliates dead skin and unclogs pores.", "Step 3, Cream: moisturises and nourishes.", "Step 4, Gel: hydrates and soothes.", "Step 5, Mask: nourishes and revitalises."],
    goodFor: "All skin types, especially mature or tired-looking skin" }),
  P({ slug: "glow-booster-facial-kit", name: "Organic Glow Booster Facial Kit", categorySlug: "facial-kits", kind: "photo", image: "/images/products/glow-booster-facial-kit.webp",
    description: "Five jars of honey and turmeric goodness to brighten and revitalise skin.",
    story: "Cleanser, scrub, cream, gel and mask in warm, golden tones, inspired by honey and turmeric. This organic glow kit brightens and revitalises, evens out skin tone, boosts radiance and hydrates and nourishes for youthful-looking skin.",
    ingredients: [
      { name: "Honey", role: "Hydrates and nourishes the skin" },
      { name: "Turmeric", role: "Brightens and helps even out skin tone" },
    ],
    benefits: ["Brightens and revitalises the skin", "Evens out skin tone", "Boosts skin radiance", "Hydrates and nourishes for youthful skin"],
    usage: ["Step 1, Cleanser: deep cleanses and removes impurities.", "Step 2, Scrub: exfoliates dead skin and unclogs pores.", "Step 3, Cream: moisturises and nourishes.", "Step 4, Gel: hydrates and soothes.", "Step 5, Mask: nourishes and revitalises."],
    goodFor: "All skin types" }),
  P({ slug: "pearl-whitening-facial-kit", name: "Pearl Whitening Facial Kit", categorySlug: "facial-kits", kind: "photo", image: "/images/products/pearl-whitening-facial-kit.webp",
    description: "A 100% handmade organic kit with pearl extract and herbs for a natural glow.",
    story: "Natural glow with pearl and herbal care. This 100% handmade organic kit has five jars in cool blues, mint and white, made with aloe vera, neem, mint, green tea and pearl extract. It brightens and evens skin tone, removes tan and dullness, deeply nourishes and gives an instant glow.",
    ingredients: [
      { name: "Aloe vera", role: "Hydrates and soothes skin" },
      { name: "Neem", role: "Fights acne and purifies skin" },
      { name: "Mint", role: "Refreshes and brightens skin" },
      { name: "Green tea", role: "Protects and improves glow" },
      { name: "Pearl extract", role: "Brightens and evens skin tone" },
    ],
    benefits: ["Brightens and evens skin tone", "Removes tan and dullness", "Deeply nourishes skin", "Gives instant glow", "Suitable for all skin types"],
    usage: ["Step 1, Cleanser: deep cleanses and removes impurities.", "Step 2, Scrub: exfoliates dead skin and unclogs pores.", "Step 3, Cream: moisturises and nourishes.", "Step 4, Gel: hydrates and soothes.", "Step 5, Mask: nourishes and revitalises."],
    goodFor: "All skin types. 100% handmade and organic." }),

  /* --------------------------- CREAMS & BLEACH --------------------------- */
  P({ slug: "anti-aging-cream", name: "Anti-Aging Cream with Herbal Cloves Oil", categorySlug: "creams", kind: "photo", image: "/images/products/anti-aging-cream.webp",
    description: "A herbal day-and-night cream with cloves oil for youthful, radiant skin. 50 g.",
    story: "Made with a herbal infusion and cloves oil, this cream is for youthful, radiant skin. Use it in the morning to protect and revitalise your skin all day long, and at night to repair and nourish it for a firmer, younger-looking look. It suits all skin types and comes in a 50 g jar.",
    ingredients: [
      { name: "Herbal cloves oil", role: "Herbal oil that helps reduce the signs of aging" },
      { name: "Herbal infusion", role: "Nourishes and revitalises the skin" },
    ],
    benefits: ["Reduces the signs of aging", "Protects and revitalises your skin all day long (morning use)", "Repairs and nourishes for firmer, younger-looking skin (night use)", "Suitable for all skin types"],
    usage: ["Morning: apply on clean face and neck to protect and revitalise your skin all day.", "Night: apply on clean face and neck to repair and nourish while you sleep."],
    goodFor: "All skin types. Use day and night. 50 g jar.",
    caution: "Do a small patch test first and keep away from the eyes." }),
  P({ slug: "skin-whitening-day-cream", name: "Skin Whitening Fairness Day Cream", categorySlug: "creams", kind: "photo", image: "/images/products/skin-whitening-day-cream.webp",
    description: "A herbal day cream with hyaluronic acid and licorice for brighter, even-toned, glowing skin.",
    story: "Brighter skin, even tone and a natural glow are what this day cream is made for. Hyaluronic acid keeps skin hydrated and plump, salicylic acid clears pores and helps keep breakouts away, and botanical extracts such as licorice, niacinamide, aloe vera, green tea and chamomile work on dark spots and dullness. It is paraben free, cruelty free and suits all skin types, with visible results on regular use.",
    ingredients: [
      { name: "Hyaluronic acid", role: "Deep hydration, improves skin elasticity and keeps skin plump and youthful" },
      { name: "Salicylic acid", role: "Unclogs pores, fights acne and blackheads and smooths skin texture" },
      { name: "Licorice and niacinamide", role: "Help brighten the complexion and fade dark spots and pigmentation" },
      { name: "Aloe vera, green tea and chamomile", role: "Soothe, protect and hydrate the skin" },
    ],
    benefits: ["Brightens complexion", "Reduces dark spots and pigmentation", "Hydrates and moisturises skin", "Controls acne and prevents new breakouts", "Makes skin soft, smooth and glowing"],
    usage: ["Cleanse your face.", "Take a small amount of cream.", "Apply evenly on face and neck in the morning."],
    goodFor: "All skin types. Paraben free, cruelty free and free of harmful chemicals.",
    caution: "Do a small patch test first if you have very sensitive skin." }),
  P({ slug: "organic-bleach", name: "Homemade Organic Bleach", categorySlug: "creams", kind: "photo", image: "/images/products/organic-bleach.webp",
    description: "A homemade cream-and-powder set that gets your skin ready for its glow.",
    story: "Mix the cream with the little blue sachet of activator and you have a homemade bleach to use before a facial. It lifts tan and leaves skin feeling clean and bright. It is made for monthly use, so it is a treat rather than an everyday product.",
    ingredients: [
      { name: "Bleach cream", role: "The creamy base, in the white tub" },
      { name: "Activator powder", role: "The blue sachet, mixed in before applying" },
    ],
    benefits: ["Lightens skin tone", "Removes tan, dirt and impurities", "Gives an instant glow and brightness", "Soft, smooth, radiant skin"],
    usage: ["Use before a facial for deep cleansing.", "Helps remove dead skin cells.", "Prepares skin for better absorption of facial products.", "Use monthly for best results."],
    goodFor: "Use once a month",
    caution: "Do a patch test on a small area first and keep away from the eyes." }),

  P({ slug: "peach-spf-moisturizer-lotion", name: "Peach SPF Moisturizer Plus Body Lotion", categorySlug: "sun-care", kind: "photo", image: "/images/products/peach-spf-moisturizer-lotion.webp",
    description: "A herbal handmade peach moisturiser and body lotion with SPF 25. A winter special.",
    story: "A soft peach-coloured moisturiser that doubles as a body lotion, handmade with natural ingredients. It hydrates and nurtures dry skin and gives SPF 25 sun protection when you step out, which makes it our winter special.",
    ingredients: [
      { name: "Peach", role: "Softens and nourishes the skin" },
      { name: "SPF 25 sun protection", role: "Helps protect skin from the sun's UV rays" },
      { name: "Natural ingredients", role: "Hydrate and nurture the skin" },
    ],
    benefits: ["Hydrating and nurturing", "SPF 25 sun protection", "Works as a face moisturiser and a body lotion", "Made with natural ingredients"],
    usage: ["Take a small amount of lotion.", "Apply evenly on face, neck and body.", "Reapply if you stay out in the sun for long."],
    goodFor: "Face and body. Daily use, especially in winter." }),

  /* ------------------------ OILS, TONERS & ESSENTIALS ------------------------ */
  P({ slug: "pure-coconut-oil", name: "Pure Coconut Oil", categorySlug: "oils", kind: "photo", image: "/images/products/pure-coconut-oil.webp",
    description: "Cold-pressed, unrefined coconut oil in a 100 g jar, for hair, skin and the kitchen.",
    story: "Extracted from fresh coconuts, cold-pressed and unrefined, this is 100% pure coconut oil with nothing added. It is a multi-purpose oil for the whole family: it strengthens and conditions hair, moisturises skin and can be used for cooking. It is chemical free, gentle and safe for all ages. It comes in a 100 g jar.",
    ingredients: [
      { name: "Coconut oil", role: "100% pure, cold-pressed and unrefined, extracted from fresh coconuts" },
    ],
    benefits: ["Strengthens hair roots", "Helps reduce hair fall and prevent dandruff", "Adds natural shine and deeply conditions scalp and hair", "Deeply moisturises and soothes dry skin", "Works as a natural makeup remover and is safe for sensitive skin", "Can be used for cooking, with a high smoke point and natural flavour"],
    usage: ["For hair: warm a little oil between your palms and massage into scalp and hair, then wash off after an hour or overnight.", "For skin: smooth a little onto dry skin, or use it to remove makeup.", "For cooking: use it like any cooking oil."],
    goodFor: "The whole family, all ages. Hair, skin and food. 100 g jar. Chemical free." }),
  P({ slug: "32-herbs-hair-oil", name: "32 Herbs Hair Oil", categorySlug: "oils", kind: "photo", image: "/images/products/32-herbs-hair-oil.webp",
    description: "A hair oil made with 32 herbs, for a nourished scalp and stronger roots.",
    story: "Thirty-two herbs in a single bottle, the way hair oil used to be made at home. Warm a little between your palms, massage it into your scalp and let it soak in. Regular oiling is the old-fashioned secret to strong, shiny, healthy-looking hair.",
    ingredients: [
      { name: "32-herb infusion", role: "A blend of traditional herbs for scalp and hair care" },
    ],
    benefits: ["Nourishes the scalp", "Helps strengthen hair from the roots", "Helps reduce hair fall and breakage", "Adds shine and softness"],
    usage: ["Warm a little oil between your palms.", "Massage gently into the scalp and along the hair.", "Leave on for at least an hour, or overnight, then wash with shampoo."],
    goodFor: "All hair types" }),
  P({ slug: "kumkumadi-face-roll-on", name: "Kumkumadi Roll-On", categorySlug: "oils", kind: "photo", image: "/images/products/kumkumadi-face-roll-on.webp",
    description: "An Ayurvedic glow elixir in a 10 ml roll-on, with saffron, manjistha and sandalwood.",
    story: "Kumkumadi Roll-On is an ancient Ayurvedic glow elixir for brighter skin and natural radiance, handcrafted with care and enriched with potent herbs. Roll it on, massage it in, and watch skin tone and texture improve over time. It is natural, toxin free, chemical free, cruelty free and suits all skin types. It comes in a 10 ml bottle.",
    ingredients: [
      { name: "Kumkum (saffron)", role: "Brightens and adds glow" },
      { name: "Manjistha", role: "Purifies and improves skin tone" },
      { name: "Chandan (sandalwood)", role: "Soothes and calms skin" },
      { name: "Tagar", role: "Nourishes and revitalises" },
      { name: "Anantmool", role: "Promotes healthy, clear skin" },
    ],
    benefits: ["Enhances natural glow and radiance", "Helps reduce dark spots, pigmentation and blemishes", "Deeply nourishes and hydrates", "Improves skin tone and texture", "Boosts skin brightness and youthful appearance"],
    usage: ["Cleanse your face.", "Roll a thin line on your face and neck.", "Massage gently until absorbed."],
    goodFor: "All skin types: normal, dry, oily, sensitive and combination. 10 ml. Ayurvedic formula.",
    caution: "Do a small patch test first, as natural oils can suit people differently." }),
  P({ slug: "eyebrow-thicker-oil", name: "Herbal Eyebrow Thicker Oil", categorySlug: "oils", kind: "photo", image: "/images/products/eyebrow-thicker-oil.webp",
    description: "A roll-on oil blend that gives your brows a little daily love.",
    story: "Castor, coconut and almond oil, vitamin E and amla extract roll on in one smooth line. Think of it as a bedtime ritual for your brows: roll, massage, sleep. Consistency matters most here, so make it a habit. It is for men and women both.",
    ingredients: [
      { name: "Castor oil", role: "Classic conditioning oil for brows and lashes" },
      { name: "Coconut oil", role: "Nourishes and softens" },
      { name: "Almond oil", role: "Light, rich in vitamin E" },
      { name: "Vitamin E", role: "Conditions and protects" },
      { name: "Amla extract", role: "Strengthens hair" },
    ],
    benefits: ["Promotes eyebrow hair growth", "Makes eyebrows look thicker and fuller", "Nourishes and strengthens hair follicles", "Reduces hair fall and breakage"],
    usage: ["Roll a thin line over clean, dry brows.", "Massage in gently.", "Use regularly, ideally at night."],
    goodFor: "Men and women" }),
  P({ slug: "organic-rose-water", name: "Organic Rose Water", categorySlug: "beauty-essentials", kind: "photo", image: "/images/products/organic-rose-water.webp",
    description: "Pure rose water in a fine mist, ready for a pick-me-up whenever you need one.",
    story: "Nothing fancy, just rose water in a spray bottle that you can use all day long. Mist it as a toner after cleansing, spritz it over your makeup, or use it as a hair mist. It is alcohol-free, gentle, and a lovely way to freshen up on a hot afternoon.",
    ingredients: [
      { name: "Rose water", role: "Pure, alcohol-free floral water" },
    ],
    benefits: ["Hydrates and refreshes skin", "Soothes and tones skin", "Natural antioxidant", "Strengthens hair roots", "Relieves stress and uplifts mood"],
    usage: ["Face toner: mist after cleansing.", "Makeup setting spray.", "Hair mist.", "Refresh skin anytime."],
    goodFor: "The whole family. Alcohol-free and gentle." }),
  P({ slug: "painless-wax-powder", name: "Painless Wax Powder", categorySlug: "beauty-essentials", kind: "photo", image: "/images/products/painless-wax-powder.webp",
    description: "A chocolate-and-rose scented wax powder that you mix with water.",
    story: "No melting pots, no strips. Mix the powder with water into a paste, apply, wait ten minutes, and wipe it off with a wet cloth or sponge. It smells of chocolate and roses, which makes the whole job a lot more pleasant.",
    ingredients: [
      { name: "Herbal wax powder", role: "Removes hair from the root" },
      { name: "Cocoa", role: "The chocolate note in the blend" },
      { name: "Rose", role: "The rose note in the blend" },
    ],
    benefits: ["Removes hair from the root", "Reduces hair growth over time", "Gentle on skin", "Leaves skin soft and smooth"],
    usage: ["Mix the powder with normal water.", "Apply for 10 minutes.", "Remove with a wet cloth or sponge.", "Remove silver ornaments before applying."],
    goodFor: "All skin types",
    caution: "Do not apply on any kind of rash or broken skin." }),
  P({ slug: "lavender-spf-50-sunscreen", name: "Lavender SPF 50 Sunscreen with Niacinamide", categorySlug: "sun-care", kind: "photo", image: "/images/products/lavender-spf-50-sunscreen.webp",
    description: "A light, non-greasy daily sunscreen with calming lavender and brightening niacinamide.",
    story: "Sunscreen is the step that protects everything else in your routine, so we made one you will actually enjoy wearing. It is lightweight and non-greasy, with lavender to calm the skin and niacinamide to brighten it. SPF 50 PA+++ gives broad-spectrum protection from UVA and UVB rays. It comes in a 100 ml pump bottle.",
    ingredients: [
      { name: "Sunscreen filters (SPF 50, PA+++)", role: "Broad-spectrum UVA and UVB protection" },
      { name: "Lavender extract", role: "Soothes irritation, reduces redness and gives antioxidant protection" },
      { name: "Niacinamide", role: "Brightens skin, improves texture, minimises pores and strengthens the skin barrier" },
    ],
    benefits: ["Broad-spectrum protection that shields from sun damage and premature aging", "Calms and soothes redness and irritation", "Helps fade dark spots, evens skin tone and boosts natural radiance", "Keeps skin moisturised and soft without a greasy feel"],
    usage: ["Apply evenly on face and neck before sun exposure.", "Use daily as the last step of your skincare routine.", "Reapply every 2 to 3 hours for maximum protection."],
    goodFor: "All skin types. Paraben free, sulfate free and dermatologically tested. 100 ml." }),
  P({ slug: "under-eye-dark-circles-kit", name: "Under Eye Dark Circles Kit", categorySlug: "beauty-essentials", kind: "photo", image: "/images/products/under-eye-dark-circles-kit.webp",
    description: "A herbal gel for the day and a roll-on for the night, for bright, rested-looking eyes.",
    story: "Two small bottles, two jobs. Smooth the gel on in the morning to hydrate and refresh, and roll the oil on at night to repair and nourish while you sleep. Used daily, the pair is made to ease dark circles and puffiness, soften fine lines and leave the skin around your eyes looking brighter.",
    ingredients: [
      { name: "Under Eye Gel", role: "Daytime step: hydrates and refreshes" },
      { name: "Under Eye Roll-On", role: "Night-time step: repairs and nourishes" },
    ],
    benefits: ["Reduces dark circles", "De-puffs and soothes", "Hydrates and nourishes", "Reduces fine lines", "Brightens and refreshes", "Safe and gentle for daily use"],
    usage: ["Clean your face gently.", "Apply a small amount gently around the eyes.", "Day time: use the gel to hydrate and refresh.", "Night time: use the roll-on to repair and nourish.", "Use daily for best results."],
    goodFor: "All skin types. 100% natural, paraben free, chemical free and cruelty free." }),
  P({ slug: "neem-toner", name: "Antiseptic Neem Toner", categorySlug: "beauty-essentials", kind: "photo", image: "/images/products/neem-toner.webp",
    description: "A light green neem mist for clean, clear and healthy skin, gentle enough for kids.",
    story: "Neem is the herb we reach for first when skin needs cleaning up, so it was only a matter of time before it got its own mist. This 100 ml toner is enriched with neem extract and made for clean, clear, healthy-looking skin. It is gentle enough for the whole family, kids included, and has no paraben, sulphate or alcohol.",
    ingredients: [
      { name: "Neem extract", role: "Natural antiseptic and antibacterial, helps keep skin clean and clear" },
    ],
    benefits: ["Antibacterial, helps fight germs and prevent acne", "Soothes skin and reduces irritation, redness and rashes", "Balances skin, controls oil and tightens pores", "Refreshes and revitalises for a natural glow", "100% herbal, with no harsh chemicals", "Helps protect kids from mosquito bites", "Keeps skin clean and fresh"],
    usage: ["Mist onto clean skin.", "Use for daily face and skin care."],
    goodFor: "All skin types. Safe for kids' daily face and skin care. Paraben free, sulphate free and alcohol free." }),

  /* ------------------------------ HAIR CARE ------------------------------ */
  P({ slug: "hair-colour", name: "Herbal Henna Hair Colour", categorySlug: "hair-care", kind: "photo", image: "/images/products/hair-colour.webp",
    description: "Henna-based herbal hair colour in Natural Black and Natural Brown, 100 g each, with no ammonia and no PPD.",
    story: "GP Herbal Hair Colour is made with pure henna and natural herbs, so you can colour your hair and look after it at the same time. It covers grey naturally with long-lasting, vibrant colour, and has no ammonia and no PPD. Choose Natural Black for a rich, deep black with natural shine, or Natural Brown for a warm, soft look. Each pouch is 100 g, for men and women.",
    ingredients: [
      { name: "Pure henna", role: "Natural colouring herb that covers grey and conditions hair" },
      { name: "Natural herbs", role: "Nourish and strengthen hair and help keep the scalp healthy" },
    ],
    benefits: ["100% herbal and natural", "Covers grey naturally with long-lasting, vibrant colour", "Nourishes and strengthens hair for healthy, shiny hair", "No ammonia and no PPD, safe and gentle for all hair types", "Improves scalp health and helps reduce dandruff and itching", "Two shades: Natural Black and Natural Brown"],
    usage: ["Mix the powder with warm water to make a smooth paste.", "Apply evenly on clean, dry hair.", "Leave on for 30 to 35 minutes.", "Rinse thoroughly with warm water and use a mild shampoo."],
    goodFor: "Men and women, all hair types. Safe for regular use. 100 g pouch. Cruelty free and eco-friendly.",
    caution: "Do a patch test on a small area before use and keep away from the eyes." }),
  shampoo("7-in-1-herbal-shampoo", "7-in-1 Herbal Shampoo", "#F4DDB0", "Our all-rounder, seven herbs in one amber bottle.",
    "Amla, shikakai, bhringraj, hibiscus, fenugreek, neem and aloe vera all in a single bottle. If you only want to try one of our shampoos, start here. It is warm amber in colour and very much the \"everything\" shampoo.",
    [{ name: "Amla", role: "Adds shine" }, { name: "Shikakai", role: "Gently cleanses the scalp" }, { name: "Bhringraj", role: "Strengthens hair" }, { name: "Hibiscus", role: "Conditions" }, { name: "Fenugreek", role: "Nourishes" }, { name: "Neem", role: "Keeps the scalp fresh" }, { name: "Aloe vera", role: "Soothes and hydrates" }],
    ["Cleanses gently", "Nourishes hair and scalp", "Adds shine and softness"]),
  shampoo("aloe-vera-neem-shampoo", "Aloe Vera Neem Shampoo", "#DCEBB0", "Cool and green, aloe vera and neem for a fresh scalp.",
    "This is our \"deep breath\" shampoo. Aloe soothes and hydrates, neem keeps the scalp fresh, and together they turn wash day into something cooling and calm.",
    [{ name: "Aloe vera", role: "Soothes and hydrates the scalp" }, { name: "Neem", role: "Keeps the scalp clean and fresh" }],
    ["Soothes an itchy scalp", "Keeps the scalp clean", "Leaves hair soft"]),
  shampoo("onion-hibiscus-shampoo", "Onion Hibiscus Shampoo", "#F6D3CC", "Rosy-red, onion and hibiscus for strong roots.",
    "Onion is an old home remedy for strong hair, and hibiscus has been used to condition and add body for just as long. We blend the two into a rosy shampoo that is all about roots.",
    [{ name: "Onion extract", role: "Traditional remedy for strong roots" }, { name: "Hibiscus", role: "Conditions and promotes thicker-looking hair" }],
    ["Helps reduce hair fall", "Conditions and adds body", "Nourishes the scalp"]),
  shampoo("flaxseed-shampoo", "Flaxseed Shampoo", "#E9E0CF", "Speckled with flaxseed, for soft, smooth, well-behaved hair.",
    "You can actually see the flaxseeds in this bottle. They are known for smoothing and defining, so this is a good pick if your hair loves to frizz.",
    [{ name: "Flaxseed", role: "Smooths and defines, rich in nourishing oils" }],
    ["Smooths frizz", "Adds softness and shine", "Nourishes hair"]),
  shampoo("keratin-shampoo", "Keratin Shampoo", "#F2E9DB", "A creamy white shampoo from our keratin range.",
    "Smooth, white and creamy. Keratin is the protein that gives hair its strength and sleekness, and this shampoo is made for that polished, softer-looking finish.",
    [{ name: "Keratin protein", role: "Helps strengthen and smooth hair" }],
    ["Helps strengthen hair", "Smooths and softens", "Reduces the look of frizz"]),
  shampoo("kalonji-shampoo", "Kalonji Shampoo", "#D9DFDA", "Dark and rich, kalonji (nigella seeds) in a bottle.",
    "Kalonji has a long history in Indian homes as a hair-strengthening seed. The dark colour in the bottle is the real thing, and it leaves hair feeling soft and nourished.",
    [{ name: "Kalonji (nigella seeds)", role: "Traditional hair-strengthening seed" }],
    ["Nourishes the scalp", "Helps strengthen hair", "Leaves hair soft"]),
  shampoo("rice-shampoo", "Rice Shampoo", "#F3ECD6", "A soft, creamy shampoo built around rice.",
    "Rice water has been a hair-wash secret for ages, and this is our gentle everyday version of it. Soft, creamy and kind to hair, it is the one for regular use.",
    [{ name: "Rice extract", role: "Softens and adds shine" }],
    ["Softens hair", "Adds shine", "Gentle for regular use"]),
  /* ------------------------------ NEW: SOAPS ------------------------------ */
  P({ slug: "mulethi-majishta-soap", name: "Mulethi Majishtha Soap", categorySlug: "soaps", kind: "photo", image: "/images/products/mulethi-majishta-soap.webp",
    description: "A rosy, herb-flecked oval bar with mulethi and majishtha for clear, even-toned skin.",
    story: "Mulethi (liquorice) and majishtha (Rubia cordifolia) are two old Ayurvedic favourites for a clearer-looking complexion, so we set them together in one handmade bar. You can see the herbs and little pink flecks right through the wrap. It is gentle enough for daily use on the face and body.",
    ingredients: [
      { name: "Mulethi (liquorice)", role: "Traditional herb that brightens and calms" },
      { name: "Majishtha (Rubia cordifolia)", role: "Traditional herb for a clearer, even complexion" },
      { name: "Natural herbs and essential oils", role: "Give the bar its flecks and a light herbal scent" },
      { name: "Glycerine soap base", role: "Gentle, moisturising cleansing base" },
    ],
    benefits: ["Brightens and evens skin tone", "Deep cleansing and detoxifying", "Helps reduce acne and blemishes", "Soothes irritation and redness", "Gives smooth, soft and radiant skin"],
    usage: ["Wet face or body with water.", "Rub the soap gently on skin and lather.", "Rinse thoroughly and pat dry. Use daily."],
    goodFor: "All skin types, face and body. Especially good for acne-prone, dull and sensitive skin." }),

  /* ------------------------------ NEW: HAIR CARE ------------------------------ */
  P({ slug: "keratin-hair-mask", name: "Keratin Hair Mask", categorySlug: "hair-care", kind: "photo", image: "/images/products/keratin-hair-mask.webp",
    description: "A thick, creamy white mask for smooth, silky, stronger-looking hair.",
    story: "Our handmade keratin hair mask is for hair that has seen too much heat, sun and brushing. It is thick and creamy, melts into damp hair, and leaves it feeling smoother, silkier and stronger once you wash it out. Think of it as a little spa time for your hair.",
    ingredients: [
      { name: "Keratin protein", role: "Helps strengthen, smooth and repair hair" },
    ],
    benefits: ["Makes hair smooth and silky", "Helps repair damaged hair", "Helps make hair stronger"],
    usage: ["Wash your hair and keep it damp.", "Apply the mask along the lengths of your hair.", "Leave it on for 30 to 35 minutes.", "Massage gently, then wash off well."],
    goodFor: "Dry, rough and damaged hair" }),

  /* ------------------------------ NEW: OILS ------------------------------ */
  P({ slug: "anti-aging-oil-roll-on", name: "Anti-Aging Skin Tightening Oil Roll-On", categorySlug: "oils", kind: "photo", image: "/images/products/anti-aging-oil-roll-on.webp",
    description: "A light herbal night oil in a roll-on bottle, for firmer, fresher-looking skin.",
    story: "A little roll-on to keep beside your pillow. Apply it after cleansing at night and it works while you sleep, helping skin look tighter, smoother and less dull by morning. It is the night-time step of our Anti-Aging Kit, and it also works well on its own.",
    ingredients: [
      { name: "Herbal skin oils", role: "Nourish and soften skin overnight" },
      { name: "Natural herbal extracts", role: "Help skin look firmer and fresher" },
    ],
    benefits: ["Helps reduce the look of fine lines and wrinkles", "Helps tighten and firm skin", "Refreshes dull skin overnight", "Nourishes and softens"],
    usage: ["Cleanse your face and pat dry.", "Roll a thin line on your face and neck at night.", "Massage gently until absorbed."],
    goodFor: "Night-time care for skin that shows early signs of ageing",
    caution: "Do a small patch test first and keep away from the eyes." }),
  P({ slug: "hyper-pigmentation-oil-roll-on", name: "Hyper Pigmentation Oil Roll-On", categorySlug: "oils", kind: "photo", image: "/images/products/hyper-pigmentation-oil-roll-on.webp",
    description: "A night-time herbal roll-on for dark spots and uneven patches.",
    story: "Roll it on dark spots and patchy areas before bed and let it work overnight. It is made to target blemishes and pigmentation while soothing and repairing the skin. Like all good skin care it likes patience, so use it regularly. It is also the night-time step of our Pigmentation Care Kit.",
    ingredients: [
      { name: "Herbal skin oils", role: "Nourish and repair skin overnight" },
      { name: "Natural herbal extracts", role: "Help soften the look of dark spots and even out tone" },
    ],
    benefits: ["Targets dark spots and blemishes", "Helps reduce pigmentation", "Soothes and repairs skin", "Works overnight while you sleep"],
    usage: ["Cleanse your face and pat dry.", "Roll on dark spots and patchy areas at night.", "Massage gently until absorbed."],
    goodFor: "Dark spots, blemishes and uneven skin tone. Night use.",
    caution: "Do a small patch test first and keep away from the eyes." }),

  /* ------------------------------ NEW: FACE WASHES ------------------------------ */
  P({ slug: "rice-d-tan-face-wash", name: "Rice D-Tan Face Wash", categorySlug: "face-washes", kind: "photo", image: "/images/products/rice-d-tan-face-wash.webp",
    description: "A creamy rice face wash that lifts tan and dullness, gentle enough for kids too.",
    story: "Rice is the quiet hero of every Indian kitchen, and it makes a lovely face wash. This one is soft and milky, cleans gently, helps lift tan and dullness, and leaves skin feeling fresh and bright. It suits all skin types and is gentle enough for kids.",
    ingredients: [
      { name: "Rice extract", role: "Brightening, nourishing and gently cleansing" },
      { name: "Gentle cleansing base", role: "Lathers softly for daily use" },
    ],
    benefits: ["Gently cleanses and brightens skin", "Helps remove tan and dullness", "Hydrates and soothes skin", "Promotes clear, glowing skin", "Suitable for all skin types", "Kids safe and gentle"],
    usage: ["Wet your face.", "Take a small amount and massage gently in circles.", "Rinse with water and pat dry. Use daily, or before makeup as a cleanser."],
    goodFor: "All skin types, daily use. Kids can use it too. Paraben free, sulfate free and chemical free." }),
  P({ slug: "moroccan-whitening-face-wash", name: "Moroccan Whitening Face Wash", categorySlug: "face-washes", kind: "photo", image: "/images/products/moroccan-whitening-face-wash.webp",
    description: "A bright blue, lightly foamy wash for brighter, even-toned skin.",
    story: "Bright blue, fresh and lightly foamy. This wash clears away impurities and excess oil, and with regular use helps your skin look brighter and more even. It is the face-wash sister of our Moroccan Whitening Soap.",
    ingredients: [
      { name: "Skin-brightening herbal extracts", role: "Help brighten and even out skin tone" },
      { name: "Gentle cleansing base", role: "Lathers softly for daily use" },
    ],
    benefits: ["Brightens and evens skin tone", "Removes impurities and excess oil", "Promotes radiant, fair-looking skin"],
    usage: ["Wet your face.", "Massage a small amount gently in circular motions.", "Rinse with water and pat dry."],
    goodFor: "All skin types, daily use" }),
  P({ slug: "salicylic-acid-face-wash", name: "Salicylic Acid Face Wash with Hyaluronic Acid & Kojic Acid", categorySlug: "face-washes", kind: "photo", image: "/images/products/salicylic-acid-face-wash.webp",
    description: "A clear gel wash with salicylic, hyaluronic and kojic acid. 100 ml.",
    story: "Three active ingredients in one pump bottle: salicylic acid to clear pores, hyaluronic acid to keep moisture in, and kojic acid to brighten. It suits acne-prone and uneven-toned skin, and leaves your face clean without feeling stripped. It comes in a 100 ml bottle.",
    ingredients: [
      { name: "Salicylic acid", role: "Unclogs pores and helps fight acne" },
      { name: "Hyaluronic acid", role: "Hydrates and locks in moisture" },
      { name: "Kojic acid", role: "Helps reduce hyperpigmentation and brighten skin" },
    ],
    benefits: ["Fights acne and unclogs pores", "Deeply hydrates and locks in moisture", "Reduces hyperpigmentation and brightens", "Exfoliates and evens skin tone"],
    usage: ["Wet your face.", "Massage a small amount gently in circular motions.", "Rinse with water and pat dry. Use once or twice a day."],
    goodFor: "Acne-prone, oily and uneven-toned skin. 100 ml.",
    caution: "Salicylic acid can feel a little drying at first, so start with once a day and use sunscreen in the daytime. Keep away from the eyes." }),

  /* ------------------------------ NEW: FACE PACKS ------------------------------ */
  P({ slug: "ubtan-face-pack", name: "Ubtan Face Pack", categorySlug: "face-packs", kind: "photo", image: "/images/products/ubtan-face-pack.webp",
    description: "A golden turmeric ubtan powder you mix fresh, for tan removal and a natural glow.",
    story: "Ubtan is the old-fashioned glow routine, and this is our version of it. Mix the golden powder with water, rose water or curd, spread it on, and rinse it off for fresher, brighter skin. Kids can use it too.",
    ingredients: [
      { name: "Turmeric (haldi)", role: "Traditional brightening herb" },
      { name: "Ubtan herbal powders", role: "Help lift tan and polish the skin" },
    ],
    benefits: ["Brightens skin", "Helps remove tan", "Gives a natural glow"],
    usage: ["Take 1 to 2 teaspoons of the powder.", "Mix with water, rose water or curd into a smooth paste.", "Apply evenly on face and neck.", "Leave for 10 to 15 minutes, then rinse with normal water."],
    goodFor: "All skin types, kids too. Chemical free." }),
  P({ slug: "coffee-face-pack", name: "Coffee Face Pack", categorySlug: "face-packs", kind: "photo", image: "/images/products/coffee-face-pack.webp",
    description: "A coffee powder pack that exfoliates dead skin and leaves skin soft.",
    story: "Coffee powder, ground fine and packed for the face. Mix it fresh, spread it on, and let it lift away dead skin and dullness. Your skin comes out softer, smoother and fresher-looking. Kids can use it too.",
    ingredients: [
      { name: "Coffee powder", role: "Natural exfoliant that lifts dead skin and helps fade dark spots" },
    ],
    benefits: ["Exfoliates dead skin", "Helps reduce dark spots", "Makes skin soft"],
    usage: ["Take 1 to 2 teaspoons of the powder.", "Mix with water, rose water or curd into a smooth paste.", "Apply on face and neck and leave for 10 to 15 minutes.", "Rinse with normal water, massaging gently."],
    goodFor: "All skin types, kids too. Chemical free.",
    caution: "Keep away from the eyes and do not scrub hard on sensitive skin." }),
  P({ slug: "acne-face-pack", name: "Acne Face Pack", categorySlug: "face-packs", kind: "photo", image: "/images/products/acne-face-pack.webp",
    description: "A soothing green herbal pack for acne and pimple-prone skin.",
    story: "A soft green powder made with neem, mulethi and majishtha, three herbs that Indian homes have trusted for clearer-looking skin. Mix it fresh and use it as a weekly pack to help calm pimples and keep pores clean. Kids can use it too.",
    ingredients: [
      { name: "Neem", role: "Traditional herb that keeps skin clean and fresh" },
      { name: "Mulethi (liquorice)", role: "Calms and brightens skin" },
      { name: "Majishtha (Rubia cordifolia)", role: "Traditional herb for a clearer complexion" },
    ],
    benefits: ["Helps fight acne", "Helps reduce pimples", "Soothes skin"],
    usage: ["Take 1 to 2 teaspoons of the powder.", "Mix with water or rose water into a smooth paste.", "Apply on face and leave for 10 to 15 minutes.", "Rinse with normal water. Use 2 to 3 times a week."],
    goodFor: "Acne and pimple-prone skin, kids too. Chemical free." }),

  /* ------------------------------ NEW: FACIAL KITS ------------------------------ */
  P({ slug: "acne-pimples-kit", name: "Acne & Pimples Kit", categorySlug: "facial-kits", kind: "photo", image: "/images/products/acne-pimples-kit.webp",
    description: "Toner, serum, soap and face pack in one kit for acne-prone skin.",
    story: "Four products that work together as one routine for clearer, calmer skin: a gentle soap, a toner, a spot serum and a deep-cleansing pack. The kit is built around mulethi, majishtha and neem, with natural herbs and essential oils. It is a complete plan for acne-free, healthy-looking skin.",
    ingredients: [
      { name: "Mulethi (liquorice)", role: "Calms and brightens skin" },
      { name: "Majishtha (Rubia cordifolia)", role: "Traditional herb for a clearer complexion" },
      { name: "Neem", role: "Keeps skin clean and fresh" },
      { name: "Natural herbs and essential oils", role: "Soothe and support skin healing" },
    ],
    benefits: ["Fights acne and pimples", "Helps reduce redness and inflammation", "Controls excess oil and shine", "Deep cleansing and detoxifying", "Helps skin heal and repair", "Promotes clear, smooth and healthy skin"],
    usage: ["Soap: use twice daily, morning and night, for gentle cleansing.", "Toner: apply with a cotton pad twice daily to tone and refresh.", "Acne serum: apply 2 to 3 drops on affected areas, morning and night.", "Acne pack: use 2 to 3 times a week for deep cleansing and pore care."],
    goodFor: "Acne and pimple-prone skin. Kit of soap, toner, serum and face pack." }),
  P({ slug: "anti-aging-kit", name: "Anti-Aging Skin Tightening Cream Kit", categorySlug: "facial-kits", kind: "photo", image: "/images/products/anti-aging-kit.webp",
    description: "Soap, day cream and night roll-on for a simple day and night anti-ageing routine.",
    story: "Three products, two routines. The soap is for morning and night, the cream is your daytime step, and the roll-on is what you reach for at bedtime. It is simple, and made for skin that wants to look younger, firmer and fresher.",
    ingredients: [
      { name: "Herbal extracts", role: "Nourish and refresh skin" },
      { name: "Herbal oils", role: "Help skin look firmer and more youthful overnight" },
    ],
    benefits: ["Gently cleanses and refreshes skin", "Nourishes deeply and helps reduce fine lines", "Helps improve skin elasticity", "Helps reduce wrinkles and tighten skin overnight", "Refreshes dull skin"],
    usage: ["Soap, day and night: gently cleanses and removes impurities.", "Cream, day only: nourishes deeply and helps reduce fine lines.", "Roll-on, night only: helps tighten skin and refresh dull skin overnight."],
    goodFor: "Skin showing early signs of ageing. All skin types. Kit of soap, cream and roll-on." }),
  P({ slug: "clean-up-kit", name: "Clean Up Kit", categorySlug: "facial-kits", kind: "photo", image: "/images/products/clean-up-kit.webp",
    description: "Cleansing milk, coffee scrub and Fuller's earth pack: a summer clean-up at home.",
    story: "Our summer special. Three steps for clean, fresh skin: cleansing milk to start, a coffee scrub to lift dirt and tan, and a Fuller's earth (multani mitti) pack to finish. It is made with pure herbal ingredients and is safe for kids and adults.",
    ingredients: [
      { name: "Cleansing milk", role: "Removes dirt and oil and refreshes skin" },
      { name: "Coffee", role: "Natural scrub that lifts tan and dead skin" },
      { name: "Fuller's earth (multani mitti)", role: "Deep cleans pores and cools skin" },
    ],
    benefits: ["Removes dirt, oil and tan", "Keeps skin clean and refreshed", "Helps reduce tan and dullness", "Gives a natural, healthy glow", "Soothes and refreshes in summer"],
    usage: ["Step 1, cleansing milk: massage on face and neck, then wipe off.", "Step 2, coffee scrub: massage gently in circles, then rinse.", "Step 3, Fuller's earth pack: mix with water or rose water, apply, and rinse when it starts to dry."],
    goodFor: "All skin types, kids and adults. Summer clean-up." }),
  P({ slug: "pigmentation-care-kit", name: "Pigmentation Care Kit", categorySlug: "facial-kits", kind: "photo", image: "/images/products/pigmentation-care-kit.webp",
    description: "Soap, day cream and night roll-on to fade dark spots and even out skin tone.",
    story: "A day and night kit for dark spots and uneven tone. Cleanse with the soap, protect and brighten with the cream in the day, and use the roll-on at night to work on spots while you sleep. Pigmentation takes patience, so use it daily for a brighter, more even look.",
    ingredients: [
      { name: "Herbal extracts", role: "Help brighten and even out skin tone" },
      { name: "Turmeric (haldi)", role: "Traditional brightening herb" },
      { name: "Herbal oils", role: "Nourish and repair skin overnight" },
    ],
    benefits: ["Helps fade pigmentation and dark spots", "Helps even out skin tone", "Hydrates and nourishes", "Protects and brightens skin", "Soothes and repairs skin overnight"],
    usage: ["Soap, day and night: deeply cleanses and removes dirt and impurities.", "Cream, day time: apply on clean face to fade dark spots and even out tone.", "Roll-on, night use: apply on dark spots and let it work overnight."],
    goodFor: "Dark spots, pigmentation and uneven skin tone. All skin types." }),

  /* ------------------------------ NEW: CREAMS ------------------------------ */
  P({ slug: "herbal-pigmentation-cream", name: "Herbal Pigmentation Cream with Kojic Acid", categorySlug: "creams", kind: "photo", image: "/images/products/herbal-pigmentation-cream.webp",
    description: "A soft white day-and-night cream with herbal kojic acid for brighter, even-toned skin. 50 g.",
    story: "A light, creamy jar for dark spots and uneven tone. Use it in the morning to protect skin and help reduce pigmentation, and at night to repair and nourish for a brighter, more even look. It suits all skin types and comes in a 50 g jar.",
    ingredients: [
      { name: "Herbal kojic acid", role: "Helps reduce pigmentation and brighten skin" },
      { name: "Herbal blend", role: "Nourishes and soothes the skin" },
    ],
    benefits: ["Helps reduce pigmentation and dark spots", "Helps even out skin tone", "Protects skin in the morning", "Repairs and nourishes at night"],
    usage: ["Morning: apply on clean face and neck to protect skin and help reduce pigmentation.", "Night: apply on clean face and neck to repair and nourish for brighter, even-toned skin."],
    goodFor: "All skin types. Use day and night. 50 g jar.",
    caution: "Do a small patch test first and keep away from the eyes." }),

  /* ------------------------------ NEW: FACE GELS ------------------------------ */
  P({ slug: "kumkumadi-face-gel", name: "Kumkumadi Face Gel", categorySlug: "face-gels", kind: "photo", image: "/images/products/kumkumadi-face-gel.webp",
    description: "A glowing orange gel with kumkumadi tailam, saffron and herbs.",
    story: "A luxurious blend of kumkumadi tailam and herbal ingredients that nourishes your skin and brings out a natural glow. It is a light, deep-orange gel, lovely as a daily moisturiser, a glowing base before makeup, or a night gel for tired skin.",
    ingredients: [
      { name: "Saffron", role: "Brightens skin" },
      { name: "Lotus", role: "Soothes and calms" },
      { name: "Sandalwood", role: "Helps reduce blemishes" },
      { name: "Turmeric (haldi)", role: "Heals and protects" },
      { name: "Aloe vera", role: "Hydrates and softens" },
      { name: "Manjishtha", role: "Improves complexion" },
    ],
    benefits: ["Enhances natural radiance and gives a youthful glow", "Deeply hydrates and locks in moisture", "Helps repair and nourish skin", "Helps reduce fine lines and wrinkles", "Helps reduce dark spots and brighten skin tone"],
    usage: ["Cleanse your face.", "Take a small amount of gel and apply on face and neck.", "Massage gently until absorbed. Use as a daily moisturiser, a glowing base before makeup, or a night gel."],
    goodFor: "All skin types",
    caution: "Do a small patch test first and keep away from the eyes." }),
  P({ slug: "golden-glow-face-gel", name: "Golden Glow Face Gel", categorySlug: "face-gels", kind: "photo", image: "/images/products/golden-glow-face-gel.webp",
    description: "A golden, shimmery gel with turmeric, aloe and cucumber for a brighter look.",
    story: "A glossy golden gel that sits light on the skin. Turmeric and aloe go in for glow and softness, and it helps your skin feel hydrated, soothed and fresher. Smooth it on after cleansing for a brighter, healthier look.",
    ingredients: [
      { name: "Turmeric (haldi)", role: "Brightens and evens skin tone" },
      { name: "Aloe vera", role: "Hydrates and soothes" },
      { name: "Cucumber", role: "Cools and refreshes" },
    ],
    benefits: ["Brightens skin", "Helps reduce dark spots", "Hydrates and nourishes", "Soothes and repairs skin"],
    usage: ["Cleanse your face.", "Apply a small amount of gel on face and neck.", "Massage gently until absorbed."],
    goodFor: "All skin types" }),
  P({ slug: "cloves-face-gel", name: "Cloves Face Gel", categorySlug: "face-gels", kind: "photo", image: "/images/products/cloves-face-gel.webp",
    description: "A light amber gel with whole cloves, for clear, calm, healthy-looking skin.",
    story: "Cloves have a long history in Indian homes for keeping skin clean and calm. This clear amber gel has them right in the jar, and it feels light and non-greasy, so it works well as a daytime gel or a spot treatment. You can also use it to soothe skin after time in the sun.",
    ingredients: [
      { name: "Cloves", role: "Traditional antibacterial and antifungal herb that soothes and calms" },
      { name: "Natural gel base", role: "Light, hydrating and non-greasy" },
    ],
    benefits: ["Hydrates and nourishes skin", "Soothes irritation and redness", "Helps fight acne and blemishes", "Antibacterial and antifungal", "Improves skin texture", "Gives a natural glow"],
    usage: ["Cleanse your face.", "Apply a thin layer all over, or dab on spots.", "Use in the daytime as a light gel, or after sun to soothe skin."],
    goodFor: "All skin types, daily use. Chemical free and paraben free.",
    caution: "Do a small patch test first and keep away from the eyes." }),
  P({ slug: "pigmentation-gel", name: "Pigmentation Gel", categorySlug: "face-gels", kind: "photo", image: "/images/products/pigmentation-gel.webp",
    description: "A bright pink herbal gel with kumkumadi, saffron and turmeric for dark spots.",
    story: "A pretty pink gel for clearer, brighter, more even skin. It is made with kumkumadi, saffron, turmeric, aloe vera and rose, and it helps reduce dark spots while leaving skin soft and healthy. Use it morning and night for best results.",
    ingredients: [
      { name: "Kumkumadi", role: "Skin brightener" },
      { name: "Saffron", role: "Natural glow" },
      { name: "Turmeric (haldi)", role: "Helps with pigmentation" },
      { name: "Aloe vera", role: "Soothes and heals" },
      { name: "Rose", role: "Refreshes skin" },
    ],
    benefits: ["Helps reduce dark spots and pigmentation", "Brightens skin tone", "Helps even out skin colour", "Gives a natural glow", "Makes skin soft and healthy"],
    usage: ["Cleanse your face with lukewarm water.", "Apply a small amount of gel on affected areas.", "Massage gently in circles until absorbed.", "Use twice daily, morning and night, for best results."],
    goodFor: "Dark spots and uneven skin tone. All skin types.",
    caution: "Do a small patch test first and keep away from the eyes." }),

  /* ------------------------------ NEW: SERUMS ------------------------------ */
  P({ slug: "rice-niacinamide-face-serum", name: "Rice Niacinamide Face Serum", categorySlug: "serums", kind: "photo", image: "/images/products/rice-niacinamide-face-serum.webp",
    description: "A clear, light serum with rice, niacinamide and hyaluronic acid. 30 ml.",
    story: "A weightless serum to brighten, hydrate and renew. Rice extract and niacinamide work on tone and texture, hyaluronic acid keeps skin plump, and aloe and green tea keep it calm. It sits well under makeup and suits morning and night. It comes in a 30 ml bottle.",
    ingredients: [
      { name: "Rice extract", role: "Brightens and evens skin tone" },
      { name: "Niacinamide", role: "Reduces blemishes and improves texture" },
      { name: "Hyaluronic acid", role: "Deeply hydrates and plumps skin" },
      { name: "Aloe vera", role: "Soothes and calms irritated skin" },
      { name: "Green tea extract", role: "Protects and refreshes skin naturally" },
    ],
    benefits: ["Brightens skin tone", "Helps fade dark spots", "Helps minimise the look of pores", "Hydrates and nourishes", "Improves skin texture", "Makes skin soft and glowing"],
    usage: ["Cleanse your face and pat dry.", "Apply 2 to 3 drops on face and neck.", "Massage gently until absorbed. Use morning and night, and under makeup."],
    goodFor: "All skin types. 30 ml." }),
  P({ slug: "mulethi-majishta-face-serum", name: "Mulethi Majishtha Face Serum", categorySlug: "serums", kind: "photo", image: "/images/products/mulethi-majishta-face-serum.webp",
    description: "A deep amber roll-on serum for pigmentation and radiant skin.",
    story: "Two Ayurvedic roots in a glowing amber bottle. Mulethi and majishtha are traditionally used for a clearer, brighter complexion, and this serum is made for pigmentation, dark spots and acne marks. It also hydrates and soothes as it works.",
    ingredients: [
      { name: "Mulethi (liquorice)", role: "Brightens and calms" },
      { name: "Majishtha (Rubia cordifolia)", role: "Traditional herb for a clearer, even complexion" },
    ],
    benefits: ["Helps reduce dark spots and pigmentation", "Brightens skin and evens skin tone", "Helps fade acne marks and blemishes", "Hydrates and soothes skin", "Nourishes deeply and improves skin texture"],
    usage: ["Cleanse your face.", "Apply 2 to 3 drops of serum.", "Gently massage until absorbed.", "Use twice daily for best results."],
    goodFor: "Pigmentation, dark spots and acne marks. All skin types. Paraben free, sulfate free, chemical free." }),
  P({ slug: "vitamin-c-serum", name: "Vitamin C Serum", categorySlug: "serums", kind: "photo", image: "/images/products/vitamin-c-serum.webp",
    description: "A bright orange handmade serum for glow and an even skin tone.",
    story: "Handmade vitamin C serum in a small bottle, the colour of fresh orange. It is made to brighten, boost your natural glow and help even out your skin tone, and it is a lovely step before your moisturiser.",
    ingredients: [
      { name: "Vitamin C", role: "Brightens skin and boosts glow" },
      { name: "Natural extracts", role: "Nourish and support an even tone" },
    ],
    benefits: ["Brightens skin", "Helps reduce dark spots", "Boosts glow", "Helps even out skin tone"],
    usage: ["Cleanse your face and pat dry.", "Apply 2 to 3 drops on face and neck.", "Massage gently, then follow with moisturiser."],
    goodFor: "All skin types. 100% organic and handmade.",
    caution: "Do a small patch test first and keep away from the eyes." }),
  P({ slug: "rose-lip-serum", name: "Rose Lip Serum", categorySlug: "serums", kind: "photo", image: "/images/products/rose-lip-serum.webp",
    description: "A roll-on lip serum filled with real rose petals for soft, pink lips.",
    story: "A pretty roll-on with real dried rose petals floating inside. It is made with rose, aloe vera, vitamin E and coconut oil, so it softens, nourishes and slowly brings back a natural pink glow. Wear it by day under lipstick, or overnight on dry, chapped lips. It is gentle enough for kids.",
    ingredients: [
      { name: "Rose petals", role: "Soften lips and add a natural pink tint" },
      { name: "Aloe vera", role: "Soothes and hydrates" },
      { name: "Vitamin E", role: "Nourishes and protects" },
      { name: "Coconut oil", role: "Deeply moisturises" },
    ],
    benefits: ["Helps reduce darkness and pigmentation on lips", "Makes lips soft and smooth", "Gives a natural pink glow", "Nourishes and protects", "Deeply hydrates", "Chemical free and safe for daily use"],
    usage: ["Roll gently over clean, dry lips.", "Use daily for lip care, before lipstick, or overnight for repair.", "Great for dry and chapped lips."],
    goodFor: "Everyone, kids too. Daily use." }),

  /* ------------------------------ NEW: BODY CARE ------------------------------ */
  P({ slug: "avocado-body-wash", name: "Avocado Body Wash", categorySlug: "body-care", kind: "photo", image: "/images/products/avocado-body-wash.webp",
    description: "A soft green herbal body wash with avocado for hydrated, glowing skin.",
    story: "A fresh green body wash for bath time. Avocado goes in for deep hydration, so skin feels soft and nourished instead of squeaky. It lathers gently, smells fresh and is kind enough for the whole family, kids included.",
    ingredients: [
      { name: "Avocado extract", role: "Deeply hydrates and nourishes" },
      { name: "Herbal extracts", role: "Gently cleanse and refresh" },
      { name: "Gentle cleansing base", role: "Lathers softly for daily use" },
    ],
    benefits: ["Deep cleansing", "Moisturises and hydrates", "Makes skin soft and glowing", "Gentle and skin-friendly", "Kids safe"],
    usage: ["Wet your body.", "Pump a little into your palm or a puff and lather.", "Massage over the body and rinse well."],
    goodFor: "All skin types, kids and family. Daily use." }),
  P({ slug: "vitamin-c-body-wash", name: "Vitamin C Body Wash", categorySlug: "body-care", kind: "photo", image: "/images/products/vitamin-c-body-wash.webp",
    description: "A sunny orange body wash with vitamin C for a bright, fresh feel.",
    story: "Bright orange and fresh, this body wash is built around vitamin C from orange. It cleans deeply, leaves skin feeling clean and refreshed, and helps bring out a natural glow with regular use. It is gentle enough for the whole family.",
    ingredients: [
      { name: "Vitamin C (orange)", role: "Brightening, antioxidant protection" },
      { name: "Herbal extracts", role: "Gently cleanse and refresh" },
      { name: "Gentle cleansing base", role: "Lathers softly for daily use" },
    ],
    benefits: ["Brightens skin", "Deep cleansing", "Moisturises and hydrates", "Helps even out skin tone", "Gentle and skin-friendly", "Kids safe"],
    usage: ["Wet your body.", "Pump a little into your palm or a puff and lather.", "Massage over the body and rinse well."],
    goodFor: "All skin types, kids and family. Daily use." }),
  P({ slug: "whitening-body-wash", name: "Whitening Body Wash", categorySlug: "body-care", kind: "photo", image: "/images/products/whitening-body-wash.webp",
    description: "A clear blue herbal body wash with aloe, chamomile and turmeric. 300 ml.",
    story: "A cool blue body wash for naturally brighter, healthier-looking skin. Aloe vera soothes, chamomile calms and turmeric helps even out tone, while the wash cleans away dirt, oil and everyday pollution. It is safe for all skin types and for kids and family. It comes in a 300 ml bottle.",
    ingredients: [
      { name: "Aloe vera", role: "Soothes and hydrates skin" },
      { name: "Chamomile", role: "Calms and nourishes skin" },
      { name: "Turmeric (haldi)", role: "Brightens and evens skin tone" },
    ],
    benefits: ["Helps brighten and reveal radiant skin", "Gently removes dirt, oil and impurities", "Keeps skin soft, smooth and hydrated", "Helps protect from pollution and daily damage", "Free from parabens, sulfates and silicones"],
    usage: ["Wet your body.", "Pump a little into your palm or a puff and lather.", "Massage over the body and rinse well."],
    goodFor: "All skin types: normal, dry, oily and sensitive. Safe for kids and family. 300 ml." }),
  P({ slug: "herbal-foot-balm", name: "Herbal Foot Balm", categorySlug: "body-care", kind: "photo", image: "/images/products/herbal-foot-balm.webp",
    description: "A golden, buttery balm in little tubs for dry, rough and cracked heels.",
    story: "Feet work hard and rarely get thanked. This golden herbal balm sinks into dry, rough skin and cracked heels, soothes them and helps them heal. Rub it in before bed, pull on a pair of socks and wake up to softer feet. It is gentle enough for all ages.",
    ingredients: [
      { name: "Herbal oils", role: "Deeply moisturise and soften rough skin" },
      { name: "Natural wax", role: "Locks in moisture and protects" },
    ],
    benefits: ["Deep moisturisation", "Helps repair cracked heels", "Soothes dry and rough skin", "Helps relieve heel pain", "Antibacterial protection", "Safe for all ages"],
    usage: ["Wash and dry your feet.", "Rub a small amount into heels and rough areas.", "Best used at night, with socks on. Use daily for steady results."],
    goodFor: "Cracked heels and rough, dry skin. 100% natural, chemical free and paraben free." }),

];

// --- prices -------------------------------------------------------------------------------------
// MRP (the original price, shown struck through) for every product. The selling price is MRP minus DISCOUNT.
// To change a price, edit one number here. Products not listed fall back to DEFAULT_MRP.
const SOAP = 250, SHAMPOO = 400, KIT = 550;
const DEFAULT_MRP = 300; // TODO confirm: anti-aging-cream, mulethi-majesta-face-wash and herbal-pigmentation-cream have no price yet
const MRP: Record<string, number> = {
  // soaps
  "neem-soap": SOAP, "rice-soap": SOAP, "avocado-soap": SOAP, "pigmentation-soap": SOAP, "fitkari-soap": SOAP,
  "manicure-pedicure-scrub-soap": SOAP, "moroccan-whitening-soap": SOAP, "kids-special-soap": SOAP, "korean-whitening-soap": SOAP, "d-tan-soap": SOAP,
  // hair care
  "7-in-1-herbal-shampoo": SHAMPOO, "aloe-vera-neem-shampoo": SHAMPOO, "onion-hibiscus-shampoo": SHAMPOO, "flaxseed-shampoo": SHAMPOO,
  "keratin-shampoo": SHAMPOO, "kalonji-shampoo": SHAMPOO, "rice-shampoo": SHAMPOO, "hair-colour": 400,
  // oils
  "pure-coconut-oil": 400, "32-herbs-hair-oil": 400, "kumkumadi-face-roll-on": 400, "eyebrow-thicker-oil": 250,
  // face
  "coffee-scrub": 400,
  // facial kits
  "vitamin-c-facial-kit": KIT, "green-tea-facial-kit": KIT, "red-wine-anti-aging-facial-kit": KIT, "glow-booster-facial-kit": KIT, "pearl-whitening-facial-kit": KIT,
  // creams & bleach
  "skin-whitening-day-cream": 400, "organic-bleach": 300,
  // sun care
  "lavender-spf-50-sunscreen": 400, "peach-spf-moisturizer-lotion": 400,
  // beauty essentials
  "organic-rose-water": 200, "neem-toner": 300, "under-eye-dark-circles-kit": 500, "painless-wax-powder": 300,
  // ---- added later ----
  "mulethi-majishta-soap": 250, "keratin-hair-mask": 400,
  "anti-aging-oil-roll-on": 400, "hyper-pigmentation-oil-roll-on": 400,
  "rice-d-tan-face-wash": 300, "moroccan-whitening-face-wash": 300, "salicylic-acid-face-wash": 300,
  "ubtan-face-pack": 200, "coffee-face-pack": 200, "acne-face-pack": 200, "rice-face-pack": 200,
  "acne-pimples-kit": 1000, "anti-aging-kit": 1000, "clean-up-kit": 900, "pigmentation-care-kit": 1000,
  "kumkumadi-face-gel": 400, "golden-glow-face-gel": 400, "cloves-face-gel": 400, "pigmentation-gel": 400,
  "rice-niacinamide-face-serum": 400, "mulethi-majishta-face-serum": 300, "vitamin-c-serum": 400, "rose-lip-serum": 300,
  "avocado-body-wash": 400, "vitamin-c-body-wash": 400, "whitening-body-wash": 400, "herbal-foot-balm": 200,
};

export const products: Product[] = rawProducts.map((p) => {
  const mrp = MRP[p.slug] ?? DEFAULT_MRP;
  return { ...p, mrp, price: Math.round(mrp * (1 - DISCOUNT)) };
});

// --- helpers + light validation (runs at build time) ---
const slugs = new Set<string>();
for (const s of [...categories.map((c) => c.slug), ...products.map((p) => p.slug)]) {
  if (slugs.has(s)) throw new Error(`Duplicate slug: ${s}`);
  slugs.add(s);
}
for (const p of products) {
  if (!categories.some((c) => c.slug === p.categorySlug)) throw new Error(`Unknown category for ${p.slug}`);
}

export const publishedCategories = () => categories.filter((c) => c.published).sort((a, b) => a.order - b.order);
export const getCategory = (slug: string) => publishedCategories().find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (cat: string) => products.filter((p) => p.categorySlug === cat);
