// services/projects.js
import { createClient } from "contentful";
import dotenv from "dotenv";

dotenv.config();


const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_CDA_TOKEN,
  environment: process.env.CONTENTFUL_ENVIRONMENT || "master",
});

function mapProjectEntry(entry) {
  const f = entry.fields;

  // Hero image
  const heroImage = f.heroImage?.fields?.file;
  const heroImageUrl = heroImage?.url ? `https:${heroImage.url}` : "";
  const heroImageWidth = heroImage?.details?.image?.width;
  const heroImageSizes = "(max-width: 1464px) 100vw, 1464px";

  // Tags (linked entries of content type "tag")
  const tags =
    (f.tags || []).map((tagEntry) => {
      // adjust `.fields.name` if your tag field is called something else
      return tagEntry.fields.name || tagEntry.fields.label || "";
    }) || [];

  return {
    id: entry.sys.id,
    internalName: f.internalName,
    title: f.title,
    slug: f.slug,
    shortDescription: f.shortDescription,
    heroImage: {
      src: heroImageUrl,
      alt: heroImage?.description || f.title,
      sizes: heroImageSizes,
      // basic srcset – you can enhance this later with image transforms
      srcset: heroImageWidth
        ? `${heroImageUrl}?w=500 500w, ${heroImageUrl}?w=800 800w, ${heroImageUrl} ${heroImageWidth}w`
        : `${heroImageUrl}`,
    },
    tags,
    buttonLabel: f.buttonLabel || "See project",
    clientName: f.clientName || "",
    projectUrl: f.projectUrl || "",
    featured: f.featured || false,
    displayOrder: f.displayOrder ?? 0,
  };
}

export async function getHomepageProjects() {
  const res = await client.getEntries({
    content_type: "project",
    "fields.featured": true,          // only featured on homepage
    order: "fields.displayOrder",     // uses Display order field
    include: 2,
  });

  return res.items.map(mapProjectEntry);
}

export async function getProjectBySlug(slug) {
  const res = await client.getEntries({
    content_type: "project",
    "fields.slug": slug,
    limit: 1,
    include: 3,
  });

  if (!res.items.length) return null;
  return mapProjectEntry(res.items[0]);
}
