import { DESIGNS, FAVORS, PERFUME_PACKS } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";

// Google Merchant Center product feed (RSS 2.0). Add this URL in Merchant Center
// as a scheduled fetch: https://www.celebrationfinds.com/merchant-feed.xml
// Built at deploy time from the same pack prices shown on /perfume-favors.
export const dynamic = "force-static";

function x(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function GET() {
  const perfume = FAVORS[0];
  const extraImages = DESIGNS.filter((d) => d.favor === "perfume").slice(1, 6).map((d) => d.image.src);

  const items = PERFUME_PACKS.map((p) => {
    const description = `${p.qty} handmade perfume bottle favors, each tied with ribbon on a custom card printed with your names and date${
      p.vinyl ? ", plus the name written on every bottle in vinyl lettering" : ""
    }. For weddings, Nikah, engagements, bridal and baby showers. Free design proof to approve before we make them. Made in the GTA, ships across Canada.`;
    return `    <item>
      <g:id>cf-perfume-${p.id}</g:id>
      <g:item_group_id>cf-perfume-favor</g:item_group_id>
      <g:title>${x(p.title)}</g:title>
      <g:description>${x(description)}</g:description>
      <g:link>${x(absoluteUrl(`/perfume-favors?pack=${p.id}`))}</g:link>
      <g:image_link>${x(perfume.image.src)}</g:image_link>
${extraImages.map((u) => `      <g:additional_image_link>${x(u)}</g:additional_image_link>`).join("\n")}
      <g:availability>in_stock</g:availability>
      <g:price>${p.total.toFixed(2)} CAD</g:price>
      <g:brand>Celebration Finds</g:brand>
      <g:condition>new</g:condition>
      <g:identifier_exists>no</g:identifier_exists>
      <g:multipack>${p.qty}</g:multipack>
      <g:is_bundle>no</g:is_bundle>
      <g:google_product_category>Arts &amp; Entertainment &gt; Party &amp; Celebration &gt; Party Supplies &gt; Party Favors</g:google_product_category>
      <g:product_type>Party Favors &gt; Perfume Favors</g:product_type>
      <g:custom_label_0>${p.vinyl ? "vinyl" : "plain"}</g:custom_label_0>
      <g:custom_label_1>${p.qty}-pack</g:custom_label_1>
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Celebration Finds</title>
    <link>${x(absoluteUrl("/"))}</link>
    <description>Personalized party favors, handmade in the GTA</description>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
