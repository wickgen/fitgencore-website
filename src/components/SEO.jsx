import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function SEO({
  title,
  ogTitle,
  description,
  keywords,
  canonical,
  ogImage = "https://fitgencore.com/og-image.png?v=2",
  schema,
}) {
  const location = useLocation();

  useEffect(() => {
    // 1. Dynamic Title
    const formattedTitle = title
      ? title.toLowerCase().includes("fitgencore")
        ? title
        : `${title} | FITGENCORE`
      : "FITGENCORE — The Core of Next Generation Fitness";
    document.title = formattedTitle;

    const shareTitle = ogTitle || formattedTitle;

    // Helper to set or create meta tag safely
    const setMeta = (selector, attribute, value) => {
      if (!value) return;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        const match = selector.match(/meta\[(name|property)="([^"]+)"\]/);
        if (match) {
          el.setAttribute(match[1], match[2]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attribute, value);
    };

    // Helper to set or create link tag
    const setLink = (rel, href) => {
      if (!href) return;
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    // 2. Meta Description & Keywords
    if (description) {
      setMeta('meta[name="description"]', "content", description);
      setMeta('meta[property="og:description"]', "content", description);
      setMeta('meta[name="twitter:description"]', "content", description);
    }

    if (keywords) {
      setMeta('meta[name="keywords"]', "content", keywords);
    }

    // 3. Open Graph & Twitter Titles
    setMeta('meta[property="og:title"]', "content", shareTitle);
    setMeta('meta[name="twitter:title"]', "content", shareTitle);

    // 4. Open Graph & Twitter URL / Canonical URL
    const currentUrl = canonical
      ? `https://fitgencore.com${canonical.startsWith("/") ? canonical : `/${canonical}`}`
      : `https://fitgencore.com${location.pathname === "/" ? "" : location.pathname}`;

    setMeta('meta[property="og:url"]', "content", currentUrl);
    setMeta('meta[name="twitter:url"]', "content", currentUrl);
    setLink("canonical", currentUrl);

    // 5. Open Graph Image
    if (ogImage) {
      setMeta('meta[property="og:image"]', "content", ogImage);
      setMeta('meta[name="twitter:image"]', "content", ogImage);
    }

    // 6. Structured Data (JSON-LD)
    let schemaScript = document.getElementById("page-structured-data");
    if (schema) {
      if (!schemaScript) {
        schemaScript = document.createElement("script");
        schemaScript.id = "page-structured-data";
        schemaScript.type = "application/ld+json";
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(schema);
    } else if (schemaScript) {
      schemaScript.remove();
    }
  }, [
    title,
    ogTitle,
    description,
    keywords,
    canonical,
    ogImage,
    schema,
    location.pathname,
  ]);

  return null;
}
