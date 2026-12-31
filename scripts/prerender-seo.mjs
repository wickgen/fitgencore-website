import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const SITE_URL = "https://fitgencore.com";
const DIST_DIR = resolve(process.cwd(), "dist");
const template = readFileSync(resolve(DIST_DIR, "index.html"), "utf8");

const routes = [
  {
    slug: "features",
    crumb: "Management System",
    title: "FITGENCORE Management System | Features & Capabilities",
    ogTitle: "FITGENCORE Management System",
    description:
      "Explore the FITGENCORE Management System: memberships, QR access via FITGENCORE App & QR Scanner Device, automated billing, coaching, and AI analytics.",
    heading: "FITGENCORE Management System — Platform Capabilities",
    body: "All-in-one gym management platform unifying membership management, QR attendance tracking through the FITGENCORE App and FITGENCORE QR Scanner Device, automated billing, trainer tools, workout and diet plans, multi-branch support, and AI analytics.",
  },
  {
    slug: "app-coming-soon",
    crumb: "Mobile App",
    title: "FITGENCORE Mobile App | Launching Soon",
    ogTitle: "FITGENCORE Mobile App",
    description:
      "The FITGENCORE Mobile App is launching soon on iOS and Android with instant QR gym check-ins, workout and diet plans, and live fitness progress tracking.",
    heading: "FITGENCORE Mobile App — Launching Soon",
    body: "Request priority beta access to the FITGENCORE Mobile App for iOS and Android. Instant QR access passes, workout and diet plans, and live progress synced directly with FITGENCORE.",
  },
  {
    slug: "about",
    crumb: "About",
    title: "About FITGENCORE | Our Mission & Vision",
    ogTitle: "About FITGENCORE",
    description:
      "Learn about FITGENCORE by Wickgen (Private) Limited. Our mission and vision are built around shaping the next generation of fitness through smart technology.",
    heading: "About FITGENCORE — Our Mission & Vision",
    body: "FITGENCORE is a brand of Wickgen (Private) Limited dedicated to shaping the next generation of fitness for athletes, trainers, and gyms through purposeful technology.",
  },
  {
    slug: "pricing",
    crumb: "Pricing",
    title: "Pricing | FITGENCORE",
    ogTitle: "FITGENCORE Pricing",
    description:
      "FITGENCORE gym management plans for studios, growing gyms, and multi-branch networks are coming soon. Contact our team for early access pricing or a demo.",
    heading: "FITGENCORE Pricing Plans — Coming Soon",
    body: "Flexible FITGENCORE plans for boutique studios, growing gyms, and multi-branch fitness networks are coming soon. Contact our sales team for early access pricing or a live demo.",
  },
  {
    slug: "contact",
    crumb: "Contact",
    title: "Contact FITGENCORE | Request a Demo",
    ogTitle: "Contact FITGENCORE",
    description:
      "Contact the FITGENCORE team to schedule a live demo, request custom gym software pricing, or ask about FITGENCORE QR Scanner Device integration.",
    heading: "Contact FITGENCORE",
    body: "Reach the FITGENCORE team at fitgencore@gmail.com or +94 777 344 299 (WICKGEN (Pvt) Ltd., No: 63/A Devi Road, Kandy, Sri Lanka) to schedule a live demo or request pricing.",
  },
  {
    slug: "privacy-policy",
    crumb: "Privacy Policy",
    title: "Privacy Policy | FITGENCORE",
    ogTitle: "FITGENCORE Privacy Policy",
    description:
      "Read the FITGENCORE Privacy Policy to learn how Wickgen (Private) Limited protects personal, member, mobile app, gym, and QR access check-in information.",
    heading: "FITGENCORE Privacy Policy",
    body: "Official Privacy Policy for FITGENCORE, a brand of Wickgen (Private) Limited.",
  },
  {
    slug: "terms-of-service",
    crumb: "Terms of Service",
    title: "Terms of Service | FITGENCORE",
    ogTitle: "FITGENCORE Terms of Service",
    description:
      "Read the FITGENCORE Terms of Service governing access to the FITGENCORE Management System, Mobile App, and QR Scanner Device by Wickgen (Private) Limited.",
    heading: "FITGENCORE Terms of Service",
    body: "Official Terms of Service for FITGENCORE, a brand of Wickgen (Private) Limited.",
  },
];

function escapeAttr(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

for (const route of routes) {
  const url = `${SITE_URL}/${route.slug}`;
  const breadcrumbSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "FITGENCORE",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: route.crumb,
        item: url,
      },
    ],
  });

  let html = template;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(route.title)}</title>`,
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeAttr(route.description)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${url}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${url}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(route.ogTitle)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:url" content="${url}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(route.ogTitle)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
  );

  // Inject BreadcrumbList structured data right before </head>
  html = html.replace(
    "</head>",
    `    <script type="application/ld+json">${breadcrumbSchema}</script>\n  </head>`,
  );

  // Tailor initial static <div id="root"> content (including real <h1>) for crawlers before React mounts
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root"><main style="max-width:760px;margin:0 auto;padding:96px 24px 48px;font-family:Inter,system-ui,sans-serif;color:#ffffff;background:#000000;"><h1 style="font-family:Outfit,system-ui,sans-serif;font-size:2.25rem;font-weight:900;text-transform:uppercase;margin:0 0 16px;">${escapeHtml(route.heading)}</h1><p style="color:#d4d4d8;line-height:1.6;margin:0 0 24px;">${escapeHtml(route.body)}</p><p><a href="/" style="color:#ffffff;">Back to FITGENCORE Home</a></p></main></div>`,
  );

  writeFileSync(resolve(DIST_DIR, `${route.slug}.html`), html, "utf8");
}

console.log(`Generated static SEO HTML for ${routes.length} routes.`);
