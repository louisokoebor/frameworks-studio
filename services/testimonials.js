// services/testimonials.js
import { createClient } from "contentful";
import dotenv from "dotenv";

dotenv.config();

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
 accessToken: process.env.CONTENTFUL_CDA_TOKEN,
  environment: process.env.CONTENTFUL_ENVIRONMENT || "master",
});

function mapTestimonialEntry(entry) {
  const f = entry.fields;

  // Client image asset (optional)
  const img = f.clientImage?.fields?.file;
  const imgUrl = img?.url ? `https:${img.url}` : "";
  const imgWidth = img?.details?.image?.width;
  const sizes = "(max-width: 800px) 100vw, 800px";

  const clientImage = imgUrl
    ? {
        src: imgUrl,
        alt: f.clientName || "Client",
        sizes,
        srcset: imgWidth
          ? `${imgUrl}?w=500 500w, ${imgUrl} ${imgWidth}w`
          : imgUrl,
      }
    : null;

  return {
    id: entry.sys.id,
    internalName: f.internalName,
    quote: f.quote,
    clientName: f.clientName,
    clientRole: f.clientRole || "",
    clientImage,
    isFeatured: f.isFeatured || false,
    displayOrder: f.displayOrder ?? 0,
    // optional: related project slug if you ever want to link
    relatedProject: f.relatedProject?.fields?.slug || null,
  };
}

export async function getHomepageTestimonials() {
  const res = await client.getEntries({
    content_type: "testimonial",
    "fields.isFeatured": true,       // only featured ones
    order: "fields.displayOrder",    // use Display order field
    include: 1,
  });

  return res.items.map(mapTestimonialEntry);
}
