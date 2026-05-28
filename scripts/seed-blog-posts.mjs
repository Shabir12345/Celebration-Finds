/**
 * One-time script to seed the 4 foundational SEO blog posts.
 * Run: node scripts/seed-blog-posts.mjs
 */
import { createClient } from '@sanity/client';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, '../.env');

let env = {};
try {
  const raw = readFileSync(envPath, 'utf8');
  for (const line of raw.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    env[key] = val;
  }
} catch {}

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'vae4tg27',
  dataset: env.NEXT_PUBLIC_SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  token: env.SANITY_API_WRITE_TOKEN || process.env.SANITY_API_WRITE_TOKEN,
  apiVersion: '2024-03-24',
  useCdn: false,
});

// Category IDs (created just before running this script)
const CAT_WEDDING   = 'suaaSAaZH8hbJCURbjljyI';
const CAT_BABY      = 'suaaSAaZH8hbJCURbjllFX';
const CAT_PLANNING  = 'afhgxkQZimuLEQAcFfJ9iF';

function block(key, style, text) {
  return { _type: 'block', _key: key, style, children: [{ _type: 'span', _key: key + 's', text }] };
}
const h = (key, text) => block(key, 'h2', text);
const p = (key, text) => block(key, 'normal', text);

const POSTS = [
  // ── Post 1 ────────────────────────────────────────────────────────────────
  {
    title: '10 Custom Wedding Favor Ideas Your Guests Will Keep',
    excerpt: 'Skip generic favors. These 10 custom wedding favor ideas are so beautiful your guests will keep them forever — and remember your day every time they do.',
    metaTitle: 'Custom Wedding Favor Ideas | Celebration Finds',
    metaDescription: 'Discover 10 custom wedding favor ideas guests will actually keep. Personalized candles, ribbon boxes, perfume favors & more from Celebration Finds Toronto.',
    categoryIds: [CAT_WEDDING],
    body: [
      h('h1', 'Why Most Wedding Favors End Up in the Trash'),
      p('p1', 'You have spent months planning every detail of your wedding. The flowers. The dress. The cake. And then, at the last minute, you grab a bag of generic candies or a little keychain no one asked for.'),
      p('p2', 'Your guests smile politely. And by the end of the night, half those favors are sitting forgotten on the table.'),
      p('p3', 'Here is the truth: a favor that feels personal and beautiful does not get left behind. It goes home. It sits on a shelf. It gets talked about.'),
      h('h2', '1. Personalized Soy Wax Candles'),
      p('p4', 'A hand-poured soy wax candle with your names and wedding date pressed in gold foil is a keepsake, not just a gift. Your guests will light it at home and think of your day every single time. Choose a warm scent like vanilla amber or white tea to make it unforgettable.'),
      h('h3', '2. Custom Ribbon Favor Boxes'),
      p('p5', 'A matte luxury box, tied by hand with a velvet ribbon in your wedding colors and finished with a personalized name tag. The unboxing moment alone makes guests feel like they received something truly special. Fill it with a chocolate, a candle, or a small keepsake.'),
      h('h4', '3. Bespoke Fragrance Favors'),
      p('p6', 'A small custom perfume roller or fragrance vial with your chosen scent, packaged in elegant gold-foil personalized wrapping. Fragrance is deeply tied to memory. Your guests will smell it months later and be transported right back to your celebration.'),
      h('h5', '4. Monogram Chocolate Favors'),
      p('p7', 'Premium Belgian chocolate individually wrapped in a gold monogram sleeve with your initials and wedding date. Indulgent, beautiful, and completely custom. These disappear fast, but the packaging is so lovely many guests keep it long after the chocolate is gone.'),
      h('h6', '5. Seed Packet Favors'),
      p('p8', 'For eco-conscious couples, custom seed packets with your names and a message like "Watch Our Love Grow" are a meaningful and sustainable choice. Pair with a small tag in your wedding color palette for a cohesive, thoughtful presentation.'),
      h('h7', '6. Custom Tea or Coffee Sets'),
      p('p9', 'A small tin of loose-leaf tea or a single-serve coffee blend, labeled with your names and event date. Perfect for couples who love a warm, cozy aesthetic. Add a tiny honey dipper or sugar cube for an extra touch of luxury.'),
      h('h8', '7. Personalized Ribbon Tags for DIY Gifts'),
      p('p10', 'Already ordering something locally? Add a custom foil-printed ribbon tag with your names to elevate any gift instantly. It is the finishing touch that takes something simple and makes it feel completely bespoke.'),
      h('h9', '8. Mini Honey Jars'),
      p('p11', 'Local wildflower honey in a small jar with a custom label and ribbon. Sweet, practical, and universally loved. For a garden or rustic wedding, this is a crowd favorite that fits perfectly on every table.'),
      h('h10', '9. Custom Playing Cards'),
      p('p12', 'A deck of playing cards with a custom design on the back — your initials, a floral pattern, or a photo from your engagement session. Games and family nights will carry your memory for years.'),
      h('h11', '10. Personalized Candle with Gift Box'),
      p('p13', 'Combine a hand-poured soy candle with a luxury matte box and a personalized ribbon for a truly complete favor experience. This is the one guests talk about at the reception, photograph for their Instagram, and keep on their nightstand for months.'),
      h('h12', 'Ready to Create Your Perfect Wedding Favor?'),
      p('p14', 'At Celebration Finds, every favor is made by hand in our Toronto studio. We pour, wrap, tie, and foil-stamp each piece with care so your guests receive something they will genuinely treasure.'),
      p('p15', 'Browse our wedding favor collection or start customizing yours today. Minimum order of 25 items, with plenty of options across every budget and aesthetic.'),
    ],
  },

  // ── Post 2 ────────────────────────────────────────────────────────────────
  {
    title: 'How to Choose the Perfect Baby Shower Favor for Your Theme',
    excerpt: 'Choosing the right baby shower favor starts with your theme. This guide matches the most popular themes to the custom favors your guests will actually love.',
    metaTitle: 'Baby Shower Favor Ideas by Theme | Celebration Finds',
    metaDescription: 'Find the perfect baby shower favor for your theme. From botanical to boho, discover custom baby shower favors that match your style. Handmade in Toronto.',
    categoryIds: [CAT_BABY],
    body: [
      h('h1', 'Start With Your Theme'),
      p('p1', 'The best baby shower favors do not feel like an afterthought. They feel like a natural part of your celebration — as if they were made specifically for this moment and this theme.'),
      p('p2', 'When your favor matches your aesthetic, it photographs beautifully, guests notice, and your shower looks completely cohesive from start to finish.'),
      p('p3', 'Here is how to match your favor to your theme — and make every guest feel genuinely delighted.'),
      h('h2', 'Botanical or Garden Theme'),
      p('p4', 'For a garden shower, think natural materials and soft greenery. A hand-poured soy candle in a soft sage or eucalyptus scent, wrapped in ivory paper with the baby\'s name in simple green lettering, fits perfectly. Or consider a custom seed packet with a message like "A New Bloom is Coming" tied with twine and a pressed flower tag.'),
      h('h3', 'Pastel or Classic Baby Theme'),
      p('p5', 'For a soft pastel aesthetic — think blush, lavender, and mint — your favor should echo those tones exactly. A small ribbon favor box in your chosen palette, tied with a satin bow and personalized with the baby\'s name and arrival date, is timeless. A pastel soy candle in a gentle floral or powder scent works beautifully as well.'),
      h('h4', 'Boho or Wildflower Theme'),
      p('p6', 'Boho showers call for organic textures and earthy warmth. Small honey jars with a custom wildflower label, a hand-tied dried lavender bundle, or a seed mix packet in a kraft paper envelope all feel right at home. Keep personalization minimal and elegant — just the baby\'s name and a date.'),
      h('h5', 'Luxury or "Golden Baby" Theme'),
      p('p7', 'For an upscale shower where every detail feels elevated, a bespoke fragrance vial or perfume favor in gold-foil personalized packaging is a showstopper. Pair it with a matte presentation box and velvet ribbon in champagne or ivory for maximum impact. Your guests will feel like they are at a high-end gifting event.'),
      h('h6', 'Neutral or Minimalist Theme'),
      p('p8', 'If the shower has a clean, modern palette — white, cream, stone, and black — keep the favor equally restrained. A small soy wax candle in an unscented or lightly woody fragrance, wrapped in a simple ivory sleeve with minimal gold foil text, is effortlessly chic. Less is more.'),
      h('h7', 'How Many Favors Do You Need?'),
      p('p9', 'A simple rule: match your favor count to your confirmed guest list, and add 10% extra for unexpected plus-ones and for keepsakes you will want to hold onto. At Celebration Finds, our minimum is 25 items, which works perfectly for most baby showers.'),
      h('h8', 'When Should You Order?'),
      p('p10', 'We recommend placing your order at least 6 weeks before your shower date. This gives us time to handcraft every piece and gives you time for any last-minute changes to the guest list or personalization details.'),
      h('h9', 'Create Your Custom Baby Shower Favor'),
      p('p11', 'Every favor we make is personalized to your event. Send us your theme colors, your baby\'s name, and your shower date — and we will create something that feels like it was made just for your celebration.'),
      p('p12', 'Browse our baby shower collection or reach out to start your custom order today.'),
    ],
  },

  // ── Post 3 ────────────────────────────────────────────────────────────────
  {
    title: 'The Complete Guide to Ordering Custom Party Favors',
    excerpt: 'Everything you need to know about ordering custom party favors — timelines, minimums, personalization options, and how Celebration Finds makes the process simple.',
    metaTitle: 'How to Order Custom Party Favors | Celebration Finds',
    metaDescription: 'Step-by-step guide to ordering personalized party favors. Learn timelines, minimums, customization options & how Celebration Finds works. Toronto handmade.',
    categoryIds: [CAT_PLANNING],
    body: [
      h('h1', 'Custom Favors Do Not Have to Be Complicated'),
      p('p1', 'The idea of ordering personalized party favors can feel overwhelming at first. How many weeks do you need? What decisions do you have to make? Can you change your mind partway through?'),
      p('p2', 'The truth is that ordering custom favors — when you work with the right studio — is one of the most enjoyable parts of planning your event. This guide walks you through every step, from your first idea to the moment your favors arrive at your door.'),
      h('h2', 'Step 1: Choose Your Favor Type'),
      p('p3', 'Start with the kind of favor that fits your event. At Celebration Finds, we specialize in hand-poured soy wax candles, personalized ribbon favor boxes, bespoke fragrance favors, and custom chocolate favors. Each one can be fully personalized to match your event aesthetic.'),
      p('p4', 'Think about what your guests will use and keep. A candle that lights their living room for weeks is remembered far longer than a small trinket that gets tucked in a drawer.'),
      h('h3', 'Step 2: Decide on Your Personalization'),
      p('p5', 'Every favor we make can be customized with a combination of the following: your names or the guest of honor\'s name, your event date, a short message or quote, your choice of ribbon color and texture, your choice of fragrance or scent, and your preferred foil color for stamping.'),
      p('p6', 'You do not need to decide everything at once. Our design process is collaborative. We guide you through each decision and show you a sample before production begins.'),
      h('h4', 'Step 3: Choose Your Quantity'),
      p('p7', 'Our minimum order is 25 items for most favor types, with a 50-item minimum for chocolate favors. If you need fewer than 25, reach out — we may be able to accommodate smaller orders in some cases. For orders of 100 or more, custom pricing is available.'),
      p('p8', 'A good rule of thumb: order for your confirmed guest count plus 10 percent extra. Some guests take two. Some favors make beautiful keepsakes for the host. Having a few extras is always worthwhile.'),
      h('h5', 'Step 4: Review Your Timeline'),
      p('p9', 'Our standard production time is 2 to 3 weeks from the date your order is confirmed and personalization details are finalized. We recommend placing your order 6 to 8 weeks before your event to allow time for production, shipping, and any last-minute changes.'),
      p('p10', 'Need something sooner? We offer expedited production slots for time-sensitive orders. Contact us to check availability.'),
      h('h6', 'Step 5: Place Your Order'),
      p('p11', 'You can browse our collection and start customizing directly on our website, or reach out via our inquiry form to discuss your event in detail. We will confirm your order, send you a digital design proof, and begin production once you approve.'),
      h('h7', 'What Happens After You Order?'),
      p('p12', 'Once your order is placed and your personalization details are confirmed, our Toronto studio team gets to work. Each piece is poured, tied, stamped, and assembled by hand. We photograph completed pieces before shipping so you know exactly what your guests will receive.'),
      p('p13', 'Your order ships insured to your venue or delivery address, carefully packaged to arrive in perfect condition.'),
      h('h8', 'Can I Make Changes After Ordering?'),
      p('p14', 'Minor changes — like adjusting the name spelling or switching a ribbon color — can often be accommodated within the first 48 hours of ordering. Once production has begun, we cannot make changes to personalization text or quantities. This is why we always send a proof before we start.'),
      h('h9', 'Start Your Custom Favor Order Today'),
      p('p15', 'Whether you are planning a wedding for 300 or an intimate baby shower for 30, we are here to make your favor experience joyful and easy. Browse our full collection or contact us directly to get started.'),
    ],
  },

  // ── Post 4 ────────────────────────────────────────────────────────────────
  {
    title: 'Why Handmade Wedding Favors Leave a Lasting Impression',
    excerpt: 'Handmade wedding favors carry something mass-produced gifts never can: the warmth of someone\'s hands, the care behind every detail, and a story worth telling.',
    metaTitle: 'Why Handmade Wedding Favors Matter | Celebration Finds',
    metaDescription: 'Discover why handmade wedding favors create lasting memories that mass-produced gifts never can. Artisan quality from Celebration Finds, Toronto.',
    categoryIds: [CAT_WEDDING],
    body: [
      h('h1', 'You Can Feel the Difference'),
      p('p1', 'There is something your guests notice the moment they pick up a handmade favor — even if they cannot name it right away.'),
      p('p2', 'It is the weight of the candle in their hand. The slight imperfection in the ribbon bow that makes it feel tied by a person, not stamped by a machine. The way the gold foil catches the light in a way a printed sticker never does.'),
      p('p3', 'Handmade wedding favors carry something mass-produced gifts never can: the warmth of someone\'s hands, the care behind every decision, and a story worth telling.'),
      h('h2', 'Mass-Produced vs. Artisan: What Is the Real Difference?'),
      p('p4', 'Mass-produced favors are designed for efficiency. They are made in large factories to a price point, shipped in bulk, and built to look identical at scale. There is nothing wrong with that — but it means every wedding using the same supplier gets the same favor. There is no story. No warmth. No "us" in it.'),
      p('p5', 'Artisan favors are designed for meaning. At Celebration Finds, every soy wax candle is poured by hand in small batches. Every ribbon is tied by hand to a specific tension. Every foil stamp is pressed individually, which is why no two pieces are exactly alike.'),
      p('p6', 'That subtle uniqueness is exactly the point.'),
      h('h3', 'The Emotional Value of a Handmade Gift'),
      p('p7', 'Research on gifting consistently shows that the perceived effort behind a gift matters as much as the gift itself. When guests sense that someone took time to make something — really make it — they feel genuinely cared for.'),
      p('p8', 'A handmade favor communicates something that a plastic keepsake simply cannot: that your guests\' presence at your wedding was worth celebrating in a way that took time, skill, and intention.'),
      h('h4', 'Sustainability: Choosing Better Materials'),
      p('p9', 'Handmade also tends to mean more sustainable. At Celebration Finds, we use 100 percent natural soy wax — a renewable resource that burns cleaner than paraffin. We use recycled and FSC-certified papers for our sleeves and tags. Our fragrance oils are phthalate-free and skin-safe.'),
      p('p10', 'For couples who care about the environmental footprint of their wedding, choosing handmade from a small studio is one of the most meaningful choices you can make.'),
      h('h5', 'The Keepsake Factor'),
      p('p11', 'The simplest test of a good wedding favor: does your guest take it home? And once it is home, does it stay there — on a shelf, on a nightstand, on a bathroom counter — for longer than a week?'),
      p('p12', 'A personalized soy wax candle with your names pressed in gold foil and a warm, beautiful scent is the kind of favor guests light on a quiet Sunday morning six months after your wedding and smile when the memory comes back.'),
      p('p13', 'That is the staying power of handmade.'),
      h('h6', 'Our Studio in Toronto'),
      p('p14', 'Celebration Finds is a female-founded, Toronto-based studio. Every favor we create is made by hand in our own space, by our own team, with materials we choose carefully and stand behind completely.'),
      p('p15', 'When you order from us, you are not ordering from a warehouse. You are ordering from people who genuinely love what they make and care deeply about your celebration.'),
      h('h7', 'Create Something Lasting'),
      p('p16', 'If you want your wedding favors to feel as special as the day itself, start with something handmade. Browse our wedding favor collection or reach out to tell us about your event. We would love to help you create something your guests will keep forever.'),
    ],
  },
];

async function main() {
  for (const post of POSTS) {
    const slug = post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const doc = {
      _type: 'blogPost',
      title: post.title,
      slug: { _type: 'slug', current: slug },
      excerpt: post.excerpt,
      publishedAt: new Date().toISOString(),
      metaTitle: post.metaTitle,
      metaDescription: post.metaDescription,
      body: post.body,
      categories: post.categoryIds.map(id => ({ _type: 'reference', _ref: id, _key: id })),
    };
    const result = await client.create(doc);
    console.log(`✓ "${post.title}"\n  /blog/${slug}\n  ID: ${result._id}\n`);
  }
}

main().catch(console.error);
