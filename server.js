import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { createClient } from "contentful";
import { documentToHtmlString } from "@contentful/rich-text-html-renderer";
import path from "path";
import { fileURLToPath } from "url";
import { getHomepageProjects, getProjectBySlug } from "./services/projects.js";
import { getHomepageTestimonials } from "./services/testimonials.js";
import { getHomepageFaqs } from "./services/faqs.js";


dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve /public as static (Webflow export)
app.use(express.static(path.join(__dirname, "public")));

// ----- Contentful client -----
const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_CDA_TOKEN,
  environment: process.env.CONTENTFUL_ENVIRONMENT || "master",
});

// Helper to render Rich Text in views if needed later
app.locals.renderRichText = function (doc) {
  if (!doc) return "";
  return documentToHtmlString(doc);
};

// Expose cookieConsent to all views
app.use((req, res, next) => {
  res.locals.cookieConsent = req.cookies.cookieConsent || null;
  next();
});

// Cookie consent routes
app.post("/cookies/accept", (req, res) => {
  res.cookie("cookieConsent", "accepted", {
    maxAge: 365 * 24 * 60 * 60 * 1000,
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  res.redirect(req.get("referer") || "/");
});

app.post("/cookies/reject", (req, res) => {
  res.cookie("cookieConsent", "rejected", {
    maxAge: 365 * 24 * 60 * 60 * 1000,
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  res.redirect(req.get("referer") || "/");
});

// Small helper to flatten entries
function mapEntries(response) {
  return response.items.map((item) => ({
    id: item.sys.id,
    ...item.fields,
  }));
}

// ---------- ROUTES ---------- //

// HOME – your Frameworks Studio landing page
app.get("/", async (req, res) => {
  try {
    const projects = await getHomepageProjects();
    const testimonials = await getHomepageTestimonials();
    const faqs = await getHomepageFaqs();
    
    res.render("index", { projects, testimonials, faqs });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading data");
  }
});

// CONTACT – currently static EJS
app.get("/contact-us", (req, res) => {
  res.render("contact-us", {
    currentPage: "contact",
  });
});

// (Optional) generic 404 page if you want to use the exported one
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
