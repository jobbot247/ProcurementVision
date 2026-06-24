import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPostBySlug } from "../content/posts";

const origin = "https://procurementvision.com.au";

const pageMeta = {
  "/": {
    title: "Procurement Vision | Procurement & Contract Management Consulting",
    description:
      "Procurement Vision provides procurement, contract management and category sourcing consulting for government, councils, NGOs and private sector clients."
  },
  "/about": {
    title: "About Procurement Vision | Independent Procurement Consultant",
    description:
      "Learn about Procurement Vision, an independent procurement consultancy supporting government departments, councils and non-government organisations."
  },
  "/services": {
    title: "Procurement Services | Contract Management & Category Sourcing",
    description:
      "Explore Procurement Vision services including best practice procurement, contract management, category sourcing, audit assurance and private sector tender support."
  },
  "/projects": {
    title: "Procurement Projects | Procurement Vision",
    description:
      "View Procurement Vision project experience across NSW Rural Fire Service, Housing NSW, ACT Government and private sector tender bids."
  },
  "/news": {
    title: "Procurement News & Blogs | Procurement Vision",
    description:
      "Read Procurement Vision articles on procurement processes, compliance, governance and contract management topics."
  },
  "/contacts": {
    title: "Contact Procurement Vision | Procurement Consultant NSW",
    description:
      "Contact Procurement Vision for procurement, contract management and category sourcing consulting in NSW and Australia."
  },
  "/search": {
    title: "Search | Procurement Vision",
    description: "Search Procurement Vision pages, services, projects and blog articles.",
    robots: "noindex,follow"
  }
};

function upsertMeta(selector, create, valueKey, value) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    Object.entries(create).forEach(([key, attrValue]) => {
      element.setAttribute(key, attrValue);
    });
    document.head.appendChild(element);
  }

  element.setAttribute(valueKey, value);
}

function upsertCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

function upsertJsonLd(id, data) {
  let element = document.head.querySelector(`script[data-seo-json="${id}"]`);

  if (!element) {
    element = document.createElement("script");
    element.type = "application/ld+json";
    element.dataset.seoJson = id;
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(data);
}

function resolveMeta(pathname) {
  const cleanPath = pathname.replace(/\/$/, "") || "/";
  const blogSlug = cleanPath.startsWith("/blog/")
    ? cleanPath.replace("/blog/", "")
    : cleanPath.replace(/^\//, "");
  const post = getPostBySlug(blogSlug);

  if (post) {
    return {
      canonicalPath: `/${post.slug}`,
      title: `${post.title} | Procurement Vision`,
      description: post.excerpt,
      image: post.image,
      post
    };
  }

  return {
    canonicalPath: cleanPath,
    image: "/images/top.jpg",
    ...(pageMeta[cleanPath] || {
      title: "Procurement Vision",
      description:
        "Procurement Vision provides procurement, contract management and category sourcing consulting services."
    })
  };
}

export default function Seo() {
  const location = useLocation();

  useEffect(() => {
    const meta = resolveMeta(location.pathname);
    const canonicalUrl = `${origin}${meta.canonicalPath === "/" ? "/" : meta.canonicalPath}`;
    const imageUrl = meta.image?.startsWith("http") ? meta.image : `${origin}${meta.image}`;
    const robots = meta.robots || "index,follow";

    document.title = meta.title;
    upsertMeta('meta[name="description"]', { name: "description" }, "content", meta.description);
    upsertMeta('meta[name="robots"]', { name: "robots" }, "content", robots);
    upsertCanonical(canonicalUrl);
    upsertMeta('meta[property="og:type"]', { property: "og:type" }, "content", meta.post ? "article" : "website");
    upsertMeta('meta[property="og:locale"]', { property: "og:locale" }, "content", "en_AU");
    upsertMeta('meta[property="og:site_name"]', { property: "og:site_name" }, "content", "Procurement Vision");
    upsertMeta('meta[property="og:title"]', { property: "og:title" }, "content", meta.title);
    upsertMeta('meta[property="og:description"]', { property: "og:description" }, "content", meta.description);
    upsertMeta('meta[property="og:url"]', { property: "og:url" }, "content", canonicalUrl);
    upsertMeta('meta[property="og:image"]', { property: "og:image" }, "content", imageUrl);
    upsertMeta('meta[property="og:image:alt"]', { property: "og:image:alt" }, "content", meta.title);
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card" }, "content", "summary_large_image");
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title" }, "content", meta.title);
    upsertMeta(
      'meta[name="twitter:description"]',
      { name: "twitter:description" },
      "content",
      meta.description
    );
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image" }, "content", imageUrl);

    upsertJsonLd("webpage", {
      "@context": "https://schema.org",
      "@type": meta.post ? "BlogPosting" : "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      image: imageUrl,
      isPartOf: {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: "Procurement Vision",
        url: `${origin}/`
      },
      publisher: {
        "@id": `${origin}/#business`
      },
      ...(meta.post
        ? {
            headline: meta.post.title,
            datePublished: meta.post.date,
            dateModified: meta.post.date,
            author: {
              "@type": "Organization",
              name: "Procurement Vision"
            }
          }
        : {})
    });
  }, [location.pathname]);

  return null;
}
