/**
 * Month 1 SEO Blog Posts — Wedding Favors Focus
 * node scripts/seed-month1-posts.mjs
 */
import { createClient } from '@sanity/client';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const env = {};
try {
  for (const l of readFileSync(resolve(__dirname, '../.env'), 'utf8').split('\n')) {
    const eq = l.indexOf('=');
    if (eq > 0) env[l.slice(0, eq).trim()] = l.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
  }
} catch {}

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'vae4tg27',
  dataset: 'production',
  token: env.SANITY_API_WRITE_TOKEN,
  apiVersion: '2024-03-24',
  useCdn: false,
});

const CAT_WEDDING  = 'suaaSAaZH8hbJCURbjljyI';
const CAT_PLANNING = 'afhgxkQZimuLEQAcFfJ9iF';

const h = (key, text) => ({ _type: 'block', _key: key, style: 'h2', children: [{ _type: 'span', _key: key + 's', text }] });
const p = (key, text) => ({ _type: 'block', _key: key, style: 'normal', children: [{ _type: 'span', _key: key + 's', text }] });

const POSTS = [

// ─── POST 1 ───────────────────────────────────────────────────────────────────
{
  title: 'Custom Wedding Favors Under $10 Per Guest',
  excerpt: 'Beautiful custom wedding favors do not have to break the bank. Here are the best personalized options under $10 per guest that your guests will actually keep.',
  metaTitle: 'Custom Wedding Favors Under $10 | Celebration Finds',
  metaDescription: 'Discover beautiful custom wedding favors under $10 per guest. Personalized candles, chocolate favors & ribbon boxes handmade in Toronto. Ships across Canada.',
  categoryIds: [CAT_WEDDING],
  body: [
    p('p1', 'Beautiful custom wedding favors do not have to cost a fortune. The most memorable favors are not always the most expensive ones. They are the ones that feel personal, look beautiful, and give guests something they will actually use at home.'),
    p('p2', 'Here is your complete guide to the best custom wedding favors under $10 per guest — and how to make every dollar count.'),
    h('h1', 'Why the Per-Guest Cost Is the Right Way to Budget Favors'),
    p('p3', 'Most wedding favor budgets are set as a total, which makes it easy to lose track of actual value. When you think in per-guest terms, you can make a confident decision about what feels right for your wedding.'),
    p('p4', 'A $6 custom soy wax candle with gold foil personalization feels incredibly luxurious to the guest who receives it. The presentation, the scent, the personalized label — it communicates thoughtfulness far beyond its price point. For a wedding of 100 guests, that is a $600 favor budget that delivers a five-star experience.'),
    h('h2', '1. Custom Soy Wax Candle Favors — From $8'),
    p('p5', 'A hand-poured soy wax candle is one of the most universally beloved wedding favors. It is beautiful on the table, it smells wonderful, and guests genuinely light them at home months after the wedding.'),
    p('p6', 'At Celebration Finds, our custom wedding candles are poured by hand with 100 percent natural soy wax. You choose the scent — warm vanilla, white tea, or a floral blend — and we personalize each sleeve with your names and wedding date in gold foil. The result is a keepsake favor that looks like it costs three times as much as it does.'),
    h('h3', '2. Personalized Chocolate Favor Cards — From $5'),
    p('p7', 'A premium Belgian chocolate card with a personalized gold foil monogram wrapper is one of the most elegant favors you can offer at any price point. Guests love something they can eat, and the personalized packaging elevates it from a simple sweet into a genuine keepsake.'),
    p('p8', 'Our Personalized Chocolate Favor Cards include your initials, wedding date, and a custom message printed on the inside of the wrapper. They sit beautifully at each place setting and pair well with any wedding aesthetic from classic to modern.'),
    h('h4', '3. Personalized Ribbon Favor Boxes — From $6'),
    p('p9', 'A matte luxury favor box hand-tied with a velvet ribbon in your wedding colors and finished with a custom name tag is one of the most flexible options in our collection. Fill it with anything — a chocolate, a small candle, a packet of seeds, or a personal note — and the result looks absolutely stunning.'),
    p('p10', 'The box itself is the gift. The custom ribbon and tag communicate that you thought about every detail of your guest experience, which is exactly the message you want your favor to send.'),
    h('h5', '4. Custom Fragrance Favors — From $5'),
    p('p11', 'A small personalized fragrance vial or perfume roller with your chosen scent and a custom label is a sophisticated favor that guests will use long after your wedding day. Fragrance is one of the strongest memory triggers there is. When your guests wear it six months later, they will think of your wedding.'),
    p('p12', 'This is also one of the most travel-friendly favors you can choose, which matters if you have guests flying in from out of town.'),
    h('h6', '5. Seed Packet Favors — From $3'),
    p('p13', 'For couples who want an eco-friendly favor under $5 per guest, a custom seed packet with your names and the message "Watch Our Love Grow" is genuinely charming. These work especially well for garden weddings, spring weddings, and couples who care about sustainability.'),
    p('p14', 'Pair them with a small custom tag in your wedding color palette for a polished, cohesive look that fits perfectly with a botanical or rustic aesthetic.'),
    h('h7', 'How to Maximize Value Under $10'),
    p('p15', 'The secret to luxurious-feeling favors at a modest budget is to invest in one thing done beautifully rather than several things done cheaply. A single custom candle in a well-designed package feels like a gift. A small bag of mixed candy, a tiny photo frame, and a thank-you card all together can feel scattered.'),
    p('p16', 'Choose one favor type, personalize it thoughtfully, and present it with care. That is the formula that makes guests stop at the table, take a photo, and take their favor home.'),
    h('h8', 'Ordering Custom Wedding Favors Under $10'),
    p('p17', 'At Celebration Finds, all of our wedding favors are available from $4 to $8 per piece with a minimum of 25 items. Every piece is handmade in our Toronto studio using premium materials, and we ship insured across Canada.'),
    p('p18', 'Browse our wedding favor collection or reach out to tell us about your event. We would love to help you create something that fits your budget and exceeds your expectations.'),
  ],
},

// ─── POST 2 ───────────────────────────────────────────────────────────────────
{
  title: 'How Many Wedding Favors Do You Need? The Complete Guide',
  excerpt: 'Figuring out how many wedding favors to order is trickier than it sounds. This guide covers every scenario — and how to avoid over- or under-ordering.',
  metaTitle: 'How Many Wedding Favors Do You Need? | Celebration Finds',
  metaDescription: 'How many wedding favors should you order? This complete guide covers per-person vs per-couple counting, extras to order, and timing tips for custom favors.',
  categoryIds: [CAT_PLANNING],
  body: [
    p('p1', 'One per guest? One per couple? One per seat? When it comes to how many wedding favors to order, the answer depends on your favor type, your guest list, and a few factors that are easy to miss if you have not planned a wedding before.'),
    p('p2', 'This guide covers everything you need to know so you can order with confidence.'),
    h('h1', 'The Standard Rule: One Per Guest'),
    p('p3', 'For most favor types — candles, chocolates, fragrance vials, ribbon boxes — the standard is one per guest. Not one per couple. Every individual guest at your wedding gets their own favor.'),
    p('p4', 'This matters for a few reasons. Couples do not always arrive or leave together. Some guests will want to take an extra for a partner who could not attend. And presenting a single favor for two people to share can feel slightly impersonal at a wedding where every other detail was thoughtfully designed for each individual.'),
    h('h2', 'When One Per Couple Works'),
    p('p5', 'There are situations where one favor per couple is perfectly appropriate. Large consumables — a bottle of wine, a jar of honey, a keepsake box large enough for two — work well on a per-couple basis because guests naturally understand that these are shared gifts.'),
    p('p6', 'If your favor is something guests will use together at home, per-couple makes sense. If it is something personal — a candle with their name on it, a fragrance vial, a chocolate bar — go per-person.'),
    h('h3', 'The 10 Percent Buffer Rule'),
    p('p7', 'Always order 10 percent more favors than your confirmed guest count. Here is why.'),
    p('p8', 'Last-minute additions happen. A guest brings an unexpected plus-one. A family member who declined ends up attending. Children who were not on the original headcount are old enough to want a favor. Your grandmother wants to take one home for a neighbor who could not make it.'),
    p('p9', 'Running out of favors at any point during the reception creates a moment of awkwardness that is entirely avoidable. Order the buffer and keep the extras for yourself — you will want a few pieces to remember your wedding day.'),
    h('h4', 'Children at Your Wedding'),
    p('p10', 'Whether you count children in your favor order depends on your favor type and the ages involved. A custom soy wax candle is probably not appropriate for a seven-year-old. A chocolate favor card is.'),
    p('p11', 'If your guest list includes families with young children, consider ordering a small number of child-appropriate alternatives — a candy bag, a small toy, or a fun personalized tag with their name. This is a thoughtful detail that parents deeply appreciate.'),
    h('h5', 'Favors for Wedding Party Members'),
    p('p12', 'Your wedding party members are typically given separate, more substantial gifts — not counted among the wedding favors. However, many couples choose to include their wedding party in the favor count so the experience feels consistent and no one feels left out.'),
    p('p13', 'There is no wrong answer here. If your bridesmaids and groomsmen are seated among guests, include them in the count. If they have a separate table or have received individual gifts, they are usually not counted.'),
    h('h6', 'Vendors and Staff'),
    p('p14', 'You do not need to provide favors for your catering team, photographers, DJ, or other vendors. These are professionals at work, not guests at your celebration. Vendors typically receive a meal and a gratuity, not a wedding favor.'),
    h('h7', 'How This Applies to Custom Favors'),
    p('p15', 'When you are ordering custom personalized favors — candles, chocolates, ribbon boxes — your order goes to production as a fixed quantity. Unlike off-the-shelf products, custom items cannot be easily reordered at the last minute if you underestimate.'),
    p('p16', 'This is why we always recommend finalizing your favor count at least 6 to 8 weeks before your wedding date. It gives your studio enough time to handcraft every piece and still leaves a buffer for any changes. At Celebration Finds, our minimum order is 25 items, so if your guest count is close to that number, we are glad to accommodate you.'),
    h('h8', 'A Simple Formula'),
    p('p17', 'Confirmed adult guests + 10 percent buffer, rounded up to your minimum order quantity. That is your number. If you are between quantities — say, 92 guests — order 100 rather than 90. The extras become keepsakes for you, your parents, and close family members who want a piece of your day to keep forever.'),
    p('p18', 'Browse our collection or reach out to start your order. We are happy to help you figure out the exact quantity for your wedding.'),
  ],
},

// ─── POST 3 ───────────────────────────────────────────────────────────────────
{
  title: 'When to Order Wedding Favors: Your Complete Timeline',
  excerpt: 'Order too early and you risk design changes. Order too late and your favors miss the wedding. Here is the exact timeline for ordering custom wedding favors.',
  metaTitle: 'When to Order Wedding Favors | Celebration Finds',
  metaDescription: 'When should you order custom wedding favors? This complete timeline covers key milestones from 6 months out to your wedding week. Toronto handmade favors.',
  categoryIds: [CAT_PLANNING],
  body: [
    p('p1', 'Timing your wedding favor order correctly is one of the most practical decisions you will make during your planning. Order too early and your guest count may change, your color palette may shift, or your names may be misspelled because the invitation wording had not been finalized yet. Order too late and your favors simply will not arrive in time.'),
    p('p2', 'Here is the exact timeline we recommend for ordering custom wedding favors — and what to focus on at each stage.'),
    h('h1', '6 to 8 Months Before Your Wedding: Start Researching'),
    p('p3', 'This is the right time to begin exploring your favor options. Look at different styles, materials, and price points. Save inspiration photos. Think about how your favor fits into your overall wedding aesthetic — your color palette, your venue, your invitation suite.'),
    p('p4', 'At this stage, you do not need to commit to anything. Your goal is simply to narrow down your category: candle, chocolate, ribbon box, fragrance favor, or something else. Having a direction early means you will not be scrambling for ideas when the ordering window opens.'),
    h('h2', '4 to 6 Months Before: Lock In Your Design'),
    p('p5', 'This is the sweet spot for finalizing your custom favor design. By this point, your guest list is mostly confirmed, your wedding colors are decided, and your names and date are finalized exactly as they will appear on your stationery.'),
    p('p6', 'Reach out to your favor studio at this stage. Share your wedding details, request a quote, and review your personalization options. For handmade custom favors, this is when you want to be in conversation with your maker — not scrambling two weeks before the wedding.'),
    h('h3', '3 Months Before: Place Your Order'),
    p('p7', 'This is our recommended ordering deadline for custom wedding favors at Celebration Finds. Placing your order three months out gives us time to source materials, handcraft every piece, conduct quality checks, and ship to you with time to spare — even if anything needs adjusting.'),
    p('p8', 'At this stage you will finalize: your favor type and quantity, your personalization details (names, date, message), your ribbon color and foil color, your packaging preferences, and your shipping address (venue or home delivery).'),
    h('h4', '6 to 8 Weeks Before: Production in Progress'),
    p('p9', 'If you have followed the timeline above, your favors should be in production by now. Our standard production time is 2 to 3 weeks from the date your order is confirmed and your personalization details are approved.'),
    p('p10', 'This is also a good time to check in on any last-minute changes to your guest count. Minor adjustments are sometimes possible in the early stages of production — but cannot be guaranteed. This is why we encourage ordering the 10 percent buffer upfront rather than trying to add at the last minute.'),
    h('h5', '2 to 4 Weeks Before: Delivery Window'),
    p('p11', 'Your finished favors should arrive at your door or venue 2 to 4 weeks before your wedding. This gives you time to inspect every piece, arrange them as needed, and address any issues without any pressure.'),
    p('p12', 'When your favors arrive, take a few photos for your Instagram before they are placed. Your followers will love seeing the final result, and it is a great way to celebrate this milestone in your planning journey.'),
    h('h6', 'What If You Are Running Late?'),
    p('p13', 'Life happens. If you are inside 6 weeks before your wedding and have not ordered yet, reach out immediately rather than waiting. We offer expedited production for time-sensitive orders and can assess availability based on your specific requirements.'),
    p('p14', 'The worst thing you can do is delay further hoping the problem resolves itself. Custom favors simply take time to make correctly, and "quick" options are rarely beautiful. Contact us and we will tell you honestly what is possible.'),
    h('h7', 'A Note on Seasonal Demand'),
    p('p15', 'Spring (April to June) and fall (September to November) are peak wedding seasons in Canada. Studios that make custom handmade favors have limited production capacity — unlike factories that churn out mass-produced items.'),
    p('p16', 'If your wedding is during a peak season, the timelines above become minimums, not targets. For a June wedding, reaching out in February is not too early. For a September wedding, June is the ideal starting point.'),
    h('h8', 'Start Your Favor Journey Today'),
    p('p17', 'Browse our wedding favor collection to find the style that fits your vision. Whether you are 6 months out or 6 weeks out, reach out and we will tell you exactly what is possible for your date.'),
  ],
},

// ─── POST 4 ───────────────────────────────────────────────────────────────────
{
  title: 'Eco-Friendly Wedding Favors: The Complete 2025 Guide',
  excerpt: 'Your wedding can be both beautiful and sustainable. These eco-friendly wedding favor ideas are kind to the planet, beautifully made, and genuinely cherished.',
  metaTitle: 'Eco-Friendly Wedding Favors 2025 | Celebration Finds',
  metaDescription: 'Discover the best eco-friendly wedding favors for 2025. Sustainable soy candles, seed packets, natural materials & more. Handmade in Toronto, ships Canada-wide.',
  categoryIds: [CAT_WEDDING],
  body: [
    p('p1', 'More couples than ever are choosing wedding favors that reflect their values — not just their aesthetic. Eco-friendly wedding favors have moved from a niche choice to a mainstream expectation, and the options available today are far more beautiful than they were five years ago.'),
    p('p2', 'This guide covers the best sustainable wedding favor options for 2025, what to look for when evaluating "eco-friendly" claims, and how to make an environmentally conscious choice that your guests will genuinely love.'),
    h('h1', 'What Makes a Wedding Favor Truly Eco-Friendly?'),
    p('p3', 'The word "eco-friendly" gets used loosely in the wedding industry. Here is what to actually look for when evaluating whether a favor lives up to the label.'),
    p('p4', 'Sustainable materials: natural soy wax, recycled paper, organic cotton, beeswax, or seed-based products. Locally made: a favor produced close to home has a smaller carbon footprint than one shipped internationally. Minimal packaging: beautiful, minimal packaging that uses recycled or biodegradable materials. Functional: a favor that gets used at home produces no waste.'),
    h('h2', '1. Natural Soy Wax Candle Favors'),
    p('p5', 'Soy wax is a renewable, plant-based resource that burns cleaner and longer than paraffin (a petroleum byproduct). A hand-poured soy wax candle personalized with your names is one of the most beautiful and sustainable favors you can choose.'),
    p('p6', 'At Celebration Finds, all of our candles are poured with 100 percent natural soy wax. We use phthalate-free fragrance oils and recycled paper for our custom sleeves. The result is a favor your guests will burn at home for hours — no guilt, no waste.'),
    h('h3', '2. Seed Packet Favors'),
    p('p7', 'A custom seed packet with your names and "Watch Our Love Grow" is one of the most charming and genuinely zero-waste favor options available. Every element — the seeds, the paper envelope, the kraft tag — is completely compostable.'),
    p('p8', 'Choose seeds that are native to your region for the greatest environmental impact. Wildflowers, herbs like lavender or basil, or pollinator-friendly flower mixes are all popular choices that guests genuinely plant.'),
    h('h4', '3. Honey Favors'),
    p('p9', 'Local wildflower honey in a small glass jar with a custom label and ribbon is a beloved sustainable favor. Honey is a natural product produced without chemical processing, and when it comes from a local beekeeper, it supports the local ecosystem and agricultural community.'),
    p('p10', 'Look for Canadian wildflower honey from Ontario or your region. Pair it with a recyclable glass jar and a kraft label for a completely natural presentation.'),
    h('h5', '4. Plantable Seed Paper Favors'),
    p('p11', 'Seed paper is made from recycled materials embedded with wildflower or herb seeds. When your guests plant the paper in soil and water it, it dissolves and grows. It is the most literally zero-waste favor on this list.'),
    p('p12', 'Custom seed paper cards can be cut into shapes, printed with your wedding details, and presented as both a thank-you note and a living gift. They are charming, unusual, and guests genuinely remember them.'),
    h('h6', '5. Organic Tea or Coffee Favors'),
    p('p13', 'A small tin of organic loose-leaf tea or a custom coffee blend from a local roaster makes a thoughtful, sustainable favor that feels genuinely luxurious. Pair it with a kraft label featuring your names and wedding date, and a small wooden honey dipper for an elevated presentation.'),
    p('p14', 'Tea and coffee favors are practical, culturally universal, and completely free of waste — the packaging can be recycled or composted, and the product is fully consumed.'),
    h('h7', 'What to Avoid'),
    p('p15', 'Plastic packaging: even biodegradable-looking plastics are often not recyclable in most Canadian municipalities. Mass-produced novelty items: small plastic figurines, keyrings, or novelty frames often end up in the garbage within weeks. Fast fashion items: branded tote bags made overseas from synthetic materials have a significant carbon footprint despite their "reusable" claim.'),
    h('h8', 'Locally Handmade Is Always More Sustainable'),
    p('p16', 'Every favor from Celebration Finds is made by hand in our Toronto studio. Our materials are sourced thoughtfully, our packaging is minimal and recyclable, and our carbon footprint is a fraction of mass-produced alternatives shipped from overseas.'),
    p('p17', 'If sustainability matters to you, supporting a small local studio is one of the most meaningful choices you can make. Browse our eco-friendly wedding favor collection or reach out to tell us about your wedding vision.'),
  ],
},

// ─── POST 5 ───────────────────────────────────────────────────────────────────
{
  title: 'Wedding Favor Etiquette: What Every Couple Needs to Know',
  excerpt: 'Do you need wedding favors at all? Where do they go? Who gets one? Here is everything couples need to know about modern wedding favor etiquette.',
  metaTitle: 'Wedding Favor Etiquette Guide | Celebration Finds',
  metaDescription: 'Everything you need to know about wedding favor etiquette — do you need them, where to display them, who gets one, and how to make guests actually take them home.',
  categoryIds: [CAT_PLANNING],
  body: [
    p('p1', 'Wedding favor etiquette is one of those areas where the rules have evolved significantly over the past decade. What was expected at a formal wedding twenty years ago may feel completely optional today — and that is actually liberating for couples who are planning their celebrations.'),
    p('p2', 'Here is everything you need to know about modern wedding favor etiquette, from whether you need them at all to exactly where they go and how to make sure guests actually take them home.'),
    h('h1', 'Do You Actually Need Wedding Favors?'),
    p('p3', 'Technically, no. Wedding favors are not required by any etiquette standard. They are a gesture of gratitude — a small gift to thank guests for celebrating with you — not an obligation.'),
    p('p4', 'That said, they have become such a standard part of the wedding experience that their absence is often noticed. Many guests expect a favor, and a thoughtfully chosen one creates a beautiful moment at the reception and a lasting memory of your day.'),
    p('p5', 'If budget is a genuine concern, it is far better to skip favors entirely than to provide something cheap and impersonal that communicates the wrong message about your values. An empty place at the table is forgotten. A favor that felt like an afterthought is remembered.'),
    h('h2', 'Where Do Wedding Favors Go?'),
    p('p6', 'The most common placement is at each individual place setting — either on the plate, to the left of the plate, or tucked into the folded napkin. This makes it clear that the favor is for the specific guest seated there and creates a beautiful first impression when guests arrive at the table.'),
    p('p7', 'An alternative is a favor display table near the exit — a styled vignette where guests pick up their favor as they leave. This works beautifully for favors that are too large or fragile for individual placement, and it encourages guests to take their favor home rather than leaving it on the table.'),
    p('p8', 'For both approaches, clear signage helps. A small sign that says "Please take a favor to remember this day" significantly increases how many guests actually take one home.'),
    h('h3', 'Who Gets a Wedding Favor?'),
    p('p9', 'Every adult guest at your wedding receives a favor. Children may or may not receive one depending on the nature of the favor — a soy wax candle is not appropriate for a six-year-old, but a small chocolate is.'),
    p('p10', 'Your wedding party receives separate, more substantial gifts and does not need to be counted in the favor total, though many couples choose to include them for consistency.'),
    p('p11', 'Vendors and catering staff do not receive wedding favors. They are professionals at work, not guests at your celebration.'),
    h('h4', 'How Do You Make Sure Guests Take Favors Home?'),
    p('p12', 'The single most effective strategy is to place favors at individual seats rather than on a communal table. When a favor is at someone s specific place setting, they feel a personal connection to it and are far more likely to take it home.'),
    p('p13', 'The second most effective strategy is to choose a favor guests actually want. A beautiful personalized candle that smells wonderful will be taken home at a far higher rate than a miniature picture frame. Think about what you would want to receive as a guest at someone else s wedding — and give that.'),
    p('p14', 'Finally, the signage mentioned above genuinely works. Many guests feel uncertain about whether they are supposed to take the favor. A small, elegantly worded sign removes that uncertainty and creates permission.'),
    h('h5', 'Is It Rude to Leave Without a Favor?'),
    p('p15', 'Not at all. Some guests simply forget. Some may be rushing to catch transportation. Some may prefer not to carry anything additional. None of this is rude or reflects poorly on your choice of favor.'),
    p('p16', 'This is another reason to order the 10 percent buffer — you will have extras regardless, and the leftover favors are yours to keep as memories of your wedding day.'),
    h('h6', 'What Is the Right Favor for a Formal Wedding?'),
    p('p17', 'For a formal wedding, the favor should be elegant, well-packaged, and feel genuinely luxurious. Think premium materials, refined presentation, and thoughtful personalization. A handmade custom candle in a matte sleeve with gold foil, a bespoke fragrance favor in luxury packaging, or a monogram chocolate in a satin box all communicate the right level of care for a formal celebration.'),
    p('p18', 'Avoid novelty items, anything plastic, or anything that feels mass-produced at a formal wedding. The favor should feel consistent with the overall experience you are curating for your guests.'),
    h('h7', 'Ready to Find Your Perfect Favor?'),
    p('p19', 'Browse our collection of custom wedding favors, each handmade in our Toronto studio with premium materials and thoughtful personalization. Reach out to tell us about your wedding and we will help you find the right fit.'),
  ],
},

// ─── POST 6 ───────────────────────────────────────────────────────────────────
{
  title: 'Personalized Wedding Candle Favors: The Complete Guide',
  excerpt: 'Personalized candle wedding favors are one of the most universally loved choices. Here is everything you need to know — scents, materials, packaging, and ordering.',
  metaTitle: 'Personalized Wedding Candle Favors Guide | Celebration Finds',
  metaDescription: 'Everything about personalized wedding candle favors — best scents, natural soy wax benefits, gold foil personalization & ordering tips. Handmade in Toronto.',
  categoryIds: [CAT_WEDDING],
  body: [
    p('p1', 'A personalized candle wedding favor is one of the most enduringly popular choices for a reason: it is beautiful, it smells wonderful, it gets used at home, and it lives on as a memory of your wedding long after the day itself.'),
    p('p2', 'If you are considering candle favors for your wedding, this guide covers everything you need to make a confident, well-informed decision.'),
    h('h1', 'Why Candle Favors Work So Well at Weddings'),
    p('p3', 'Candles are one of the few gifts that translate beautifully across almost every demographic. Young and old, minimalist and maximalist, city and country — nearly everyone lights candles at home. This universality is rare among wedding favors.'),
    p('p4', 'More importantly, a candle is a sensory experience. Every time your guests light theirs, they will be reminded of your wedding day through the scent. This emotional connection makes candles one of the most genuinely memorable favors you can choose.'),
    h('h2', 'Soy Wax vs. Paraffin: Why It Matters'),
    p('p5', 'Not all candles are created equal. Paraffin wax is a petroleum byproduct that releases trace amounts of carcinogens when burned. Soy wax is made from soybean oil, a renewable plant-based resource that burns cleaner, longer, and more evenly.'),
    p('p6', 'For a wedding favor that guests will burn in their homes, natural soy wax is the right choice. It is better for your guests, better for the environment, and it actually performs better — giving a longer, more consistent burn and a cleaner scent throw.'),
    p('p7', 'At Celebration Finds, all of our candles are hand-poured with 100 percent natural soy wax. We do not compromise on materials because the quality of the burn is part of the gift experience.'),
    h('h3', 'Choosing the Right Scent for Your Wedding'),
    p('p8', 'Your candle scent should feel like an extension of your wedding aesthetic. Here are some guidelines.'),
    p('p9', 'Spring and garden weddings pair beautifully with floral and fresh scents: white rose, peony, eucalyptus, or fresh linen. Summer weddings suit warmer, brighter notes: citrus, sea salt, coconut, or light florals. Fall and harvest weddings call for rich, cozy scents: amber, vanilla, cinnamon, or sandalwood. Winter and holiday weddings love deep, warm notes: cedar, pine, clove, or a rich amber blend.'),
    p('p10', 'When in doubt, choose a scent that is universally appealing rather than highly distinctive. Your guests have different sensitivities and preferences. A clean, warm, and subtly floral scent will be well-received across a broad guest list.'),
    h('h4', 'Gold Foil Personalization: What You Can Include'),
    p('p11', 'Foil stamping is the most elegant way to personalize a candle favor. Unlike printed labels, which can look flat or commercial, gold foil catches the light and communicates genuine luxury.'),
    p('p12', 'Standard personalization includes your first names or initials, your wedding date, and optionally a short phrase or quote. Classic examples include "With Love, Sophie & James," "Forever & Always, 14.06.2025," or simply "Thank You for Celebrating With Us."'),
    p('p13', 'Keep the text concise. The most elegant labels have room to breathe. A single line of names and a date looks more refined than a full paragraph.'),
    h('h5', 'What Does a Custom Wedding Candle Cost?'),
    p('p14', 'At Celebration Finds, our custom soy wax wedding candles start at $8 per piece with a minimum order of 25 items. For a wedding of 100 guests, that is $800 for handmade, personalized, beautifully packaged candles that guests will genuinely treasure.'),
    p('p15', 'Compared to many other wedding expenses, the favor budget represents a very small percentage of the total — and it is one of the few items your guests take home and use long after the day.'),
    h('h6', 'How Far in Advance Should You Order?'),
    p('p16', 'We recommend ordering your custom candle favors 6 to 8 weeks before your wedding date. This gives our studio time to handcraft every piece, complete quality checks, and ship to you with time to spare.'),
    p('p17', 'If your wedding is during a peak season (spring or fall), reach out 3 to 4 months in advance to secure your production slot. Custom handmade favors have limited capacity — unlike mass-produced alternatives.'),
    h('h7', 'Order Your Custom Wedding Candle Favors'),
    p('p18', 'Every candle we make is poured by hand in our Toronto studio. Browse our Custom Soy Wax Candle collection or reach out to tell us about your wedding. We would love to help you create the perfect favor for your guests.'),
  ],
},

// ─── POST 7 ───────────────────────────────────────────────────────────────────
{
  title: 'Small Wedding Favor Ideas for Intimate Celebrations',
  excerpt: 'Planning a small or micro wedding? These intimate wedding favor ideas feel thoughtful and personal for guest lists under 30 — without the minimums of large orders.',
  metaTitle: 'Small Wedding Favor Ideas for Intimate Weddings | Celebration Finds',
  metaDescription: 'Beautiful wedding favor ideas for small and micro weddings. Thoughtful custom favors for intimate celebrations under 30 guests. Handmade in Toronto, Canada.',
  categoryIds: [CAT_WEDDING],
  body: [
    p('p1', 'Intimate weddings have grown significantly in popularity over the past several years, and for good reason. A small celebration — 10 to 30 guests — allows for a depth of connection and a level of thoughtfulness that large weddings simply cannot replicate.'),
    p('p2', 'The favors you choose for an intimate wedding should reflect that intentionality. Here are the best wedding favor ideas for small celebrations, and how to make them feel as personal as the event itself.'),
    h('h1', 'The Advantage of a Small Guest List'),
    p('p3', 'With a small guest list, you can do things that are impossible at a large wedding. You can personalize each favor with the individual guest s name alongside yours. You can write a handwritten note to go inside every favor box. You can choose a different candle scent for each table or guest group. You can spend more per person without blowing your budget.'),
    p('p4', 'This is the gift of a small wedding: the details that would be impractical for 150 guests become completely achievable for 20.'),
    h('h2', 'Individually Personalized Favors'),
    p('p5', 'At a small wedding, consider personalizing each favor with the individual guest s name rather than a generic "thank you from Sophie and James." A candle sleeve that reads "For Grandma Margaret — with love from Sophie and James" is an entirely different object than one that simply says "Sophie and James, June 2025."'),
    p('p6', 'This level of individual personalization is what transforms a wedding favor into a keepsake. It communicates that this specific person was thought of, and that is the most powerful message any gift can send.'),
    h('h3', 'Custom Candles for Intimate Weddings'),
    p('p7', 'A hand-poured soy wax candle with individual guest name personalization is one of the most beautiful favors for a small wedding. Each candle is identical in quality and packaging but uniquely theirs in personalization.'),
    p('p8', 'At Celebration Finds, we can accommodate individual name personalization on small orders. Reach out to discuss what is possible for your specific guest count and timeline.'),
    h('h4', 'Handwritten Note Pairing'),
    p('p9', 'At a small wedding, a handwritten note tucked inside each favor box is both achievable and deeply meaningful. Write something specific to each guest — a memory you share, something you love about them, or simply a sincere expression of gratitude for their presence.'),
    p('p10', 'This note costs nothing additional but transforms the favor from a generic gift into a genuinely personal moment. Guests at intimate weddings remember these details for years.'),
    h('h5', 'Curated Favor Sets'),
    p('p11', 'With a smaller guest count, you can assemble curated favor sets rather than choosing a single item. A small box containing a personalized mini candle, a chocolate card, and a seed packet creates a layered, generous gift experience that would be cost-prohibitive for a large wedding.'),
    p('p12', 'Present them in a matte ribbon box with a custom name tag and velvet bow, and the result is a genuinely luxurious unboxing experience that perfectly reflects the intimacy of your celebration.'),
    h('h6', 'Minimum Orders for Small Weddings'),
    p('p13', 'Most custom favor studios, including Celebration Finds, have minimum order quantities. Our standard minimum is 25 items. If your guest count is below 25, your favor order still needs to meet the minimum — but the extra pieces become gifts for family members, keepsakes for yourself, or beautiful items for your home.'),
    p('p14', 'Many couples with small weddings actually appreciate having 5 to 10 extra pieces. They give them to parents, grandparents, friends who could not attend, or simply keep them as memories of the most intimate and meaningful day of their lives.'),
    h('h7', 'Plan Your Intimate Wedding Favors'),
    p('p15', 'Browse our full collection or reach out to discuss your intimate wedding vision. We love working on small, deeply personal orders where every detail can be considered individually.'),
  ],
},

// ─── POST 8 ───────────────────────────────────────────────────────────────────
{
  title: 'Spring 2026 Wedding Favor Ideas for Every Budget',
  excerpt: 'Spring weddings deserve favors that feel fresh, joyful, and alive. Here are the best spring 2026 wedding favor ideas across every budget and aesthetic.',
  metaTitle: 'Spring 2026 Wedding Favor Ideas | Celebration Finds',
  metaDescription: 'The best spring 2026 wedding favor ideas for every budget and aesthetic. From wildflower seed packets to custom soy candles — handmade in Toronto, ships Canada.',
  categoryIds: [CAT_WEDDING],
  body: [
    p('p1', 'Spring weddings have a special energy. The world is waking up, gardens are blooming, and everything feels full of possibility. Your wedding favors should capture that same spirit — fresh, joyful, and alive with the feeling of the season.'),
    p('p2', 'Here are the best spring 2026 wedding favor ideas across every aesthetic and budget.'),
    h('h1', 'The Spring 2026 Aesthetic'),
    p('p3', 'The dominant trend in spring 2026 weddings is a move toward warmth and authenticity. Couples are moving away from the all-white, perfectly curated aesthetic of the past decade and toward celebrations that feel genuinely warm, personal, and alive.'),
    p('p4', 'Favors that reflect this shift are handmade or artisan-made, presented in natural or warm materials, and personalized in a way that feels human rather than corporate. This is great news for small studios like ours — authenticity cannot be mass-produced.'),
    h('h2', 'Botanical and Garden Spring Themes'),
    p('p5', 'For a garden or botanical wedding, your favor should feel like an extension of the natural world around you. The best options in this category.'),
    p('p6', 'Wildflower seed packets in kraft envelopes with a custom name tag. Natural soy candles in eucalyptus or peony scents with botanical-inspired sleeve art. Small honey jars from a local Ontario beekeeper with a pressed flower label. Herb seed kits with lavender, basil, or chamomile — plants that bloom in spring and summer.'),
    h('h3', 'Soft Pastel Weddings'),
    p('p7', 'Soft blush, lavender, sage, and mint are leading the spring 2026 color palette. Favors in these tones feel cohesive, feminine, and beautifully photographed.'),
    p('p8', 'A soy wax candle in a blush or sage sleeve with gold foil personalization is a perfect match for this aesthetic. A personalized ribbon favor box in your chosen palette color — blush velvet ribbon on an ivory matte box — is equally stunning. Choose a ribbon color that picks up one of your secondary wedding colors for a cohesive, editorial look.'),
    h('h4', 'Romantic and Luxurious Spring Themes'),
    p('p9', 'If your spring wedding leans toward the romantic and opulent — think overflowing florals, candlelit tables, and deep jewel tones — your favor should feel equally rich and considered.'),
    p('p10', 'A bespoke fragrance favor in premium packaging communicates sophistication without being heavy or overwrought for a spring setting. Choose a lighter floral or fresh citrus scent to keep it seasonal. A monogram chocolate in a satin-lined box is another option that feels genuinely luxurious for a smaller budget.'),
    h('h5', 'Rustic and Country Spring Weddings'),
    p('p11', 'For a barn wedding, vineyard celebration, or country-house party, the favor should feel warm, homemade, and genuine — even if it is not literally homemade.'),
    p('p12', 'Custom honey jars, seed mixes, or a small custom candle in a kraft sleeve with a handwritten-style font all fit this aesthetic perfectly. The key is to avoid anything that feels too polished or corporate — the rustic aesthetic rewards imperfection and warmth.'),
    h('h6', 'Budget Guide for Spring Favors'),
    p('p13', 'Under $5 per guest: wildflower seed packets, custom seed paper, honey favor sachets. $5 to $8 per guest: custom soy candle, personalized chocolate card, ribbon favor box. $8 to $12 per guest: bespoke fragrance favor, curated mini favor set, luxury ribbon box. $12+ per guest: individual name-personalized custom sets, high-end keepsake favors.'),
    h('h7', 'Order Your Spring Favors Early'),
    p('p14', 'Spring is our busiest season at Celebration Finds. April through June weddings book up production slots quickly. If your wedding is in spring 2026, we recommend reaching out in November or December 2025 to reserve your spot and begin the design process.'),
    p('p15', 'Browse our spring favor collection or contact us to begin your order. We would love to be part of your spring celebration.'),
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
    try {
      const result = await client.create(doc);
      console.log(`✓ "${post.title}"\n  /blog/${slug}\n  ID: ${result._id}\n`);
    } catch (err) {
      console.error(`✗ Failed: "${post.title}"`, err.message);
    }
  }
}

main().catch(console.error);
