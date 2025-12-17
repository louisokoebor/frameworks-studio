// services/faqs.js
import { createClient } from "contentful";
import dotenv from "dotenv";
import { documentToHtmlString } from "@contentful/rich-text-html-renderer";


dotenv.config();

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_CDA_TOKEN,
  environment: process.env.CONTENTFUL_ENVIRONMENT || "master",
});

function mapFaqEntry(entry) {
  const f = entry.fields;

  return {
    id: entry.sys.id,
    question: f.question,
    // Convert Rich Text to HTML string
    answerHtml: f.answer ? documentToHtmlString(f.answer) : "",
    displayOrder: f.displayOrder ?? 0,
    isFeatured: f.isFeatured ?? false,
  };
}

export async function getHomepageFaqs() {
  const res = await client.getEntries({
    content_type: "faq",          // 👈 make sure this matches your FAQ content type ID
    order: "fields.displayOrder",
  });

  return res.items.map(mapFaqEntry);
}