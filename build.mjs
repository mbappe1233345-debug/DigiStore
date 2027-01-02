import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(readFileSync(join(root, "config.json"), "utf8"));
const canonicalBaseUrl = String(config.canonicalBaseUrl || "").replace(/\/+$/, "");

if (!canonicalBaseUrl) {
  throw new Error("config.json must set canonicalBaseUrl");
}

const FREE_WORKSHEET_URL =
  "https://paydayready.gumroad.com/l/free-january-bill-triage";
const FREE_WORKSHEET_HREF = `${FREE_WORKSHEET_URL}?price=0&wanted=true`;
const BUNDLE_CHECKOUT_HREF =
  "https://paydayready.gumroad.com/l/complete-2027-budget-bundle/NEWYEAR20?wanted=true";
const SPREADSHEET_CHECKOUT_HREF =
  "https://paydayready.gumroad.com/l/2027-budget-debt-spreadsheet/NEWYEAR20?wanted=true";

// Temporary New Year 2027 campaign. After Sunday 3 Jan 2027 at 9:59 AM SAST,
// set enabled to false and run `node build.mjs` to restore the previous links
// and remove the offer strip and homepage checkout buttons.
const NEW_YEAR_2027_OFFER = {
  enabled: true,
  code: "NEWYEAR20",
  banner:
    "New Year 2027 offer: Save 20% on all paid Payday Ready tools with code NEWYEAR20 through Sunday 3 Jan 2027 at 9:59 AM SAST.",
};

const PRODUCT_URLS = new Set([
  "https://paydayready.gumroad.com/l/2027-budget-debt-spreadsheet",
  "https://paydayready.gumroad.com/l/survive-january-workbook",
  "https://paydayready.gumroad.com/l/60-ai-finance-prompts",
  "https://paydayready.gumroad.com/l/complete-2027-budget-bundle",
  "https://paydayready.gumroad.com/l/2027-savings-challenge",
  "https://paydayready.gumroad.com/l/bill-subscription-tracker",
  "https://paydayready.gumroad.com/l/grocery-budget-meal-planner",
  FREE_WORKSHEET_URL,
]);

const DISCOUNT_PRODUCT_URLS = new Set([
  "https://paydayready.gumroad.com/l/2027-budget-debt-spreadsheet",
  "https://paydayready.gumroad.com/l/survive-january-workbook",
  "https://paydayready.gumroad.com/l/complete-2027-budget-bundle",
]);

const articles = [
  {
    slug: "debit-order-tracker",
    source: "content/debit-order-tracker.md",
  },
  {
    slug: "debt-snowball-vs-avalanche-spreadsheet",
    source: "content/debt-snowball-vs-avalanche-spreadsheet.md",
  },
  {
    slug: "zero-based-budget-spreadsheet",
    source: "content/zero-based-budget-spreadsheet.md",
  },
  {
    slug: "sinking-funds",
    source: "content/sinking-funds.md",
  },
  {
    slug: "irregular-income-budget",
    source: "content/irregular-income-budget.md",
  },
  {
    slug: "cancel-stop-dispute-debit-order",
    source: "content/cancel-stop-dispute-debit-order.md",
  },
  {
    slug: "january-budget-long-pay-gap",
    source: "content/january-budget-long-pay-gap.md",
  },
  {
    slug: "budget-spreadsheet-vs-budgeting-apps",
    source: "content/budget-spreadsheet-vs-budgeting-apps.md",
    description:
      "Compare a one-time budget spreadsheet against YNAB, Monarch Money, and EveryDollar in 2027. Verified 1-year and 3-year costs, bank-sync tradeoffs, and a 10-minute setup example.",
  },
  {
    slug: "paycheck-to-paycheck-budget-template",
    source: "content/paycheck-to-paycheck-budget-template.md",
    description:
      "A practical 2027 paycheck-to-paycheck budget method and free January worksheet to cover rent, debit orders, groceries, and debt without running out before late January.",
  },
  {
    slug: "biweekly-paycheck-budget-spreadsheet",
    source: "content/biweekly-paycheck-budget-spreadsheet.md",
    description:
      "Stop guessing which paycheck covers rent and bills. Use this 2027 biweekly paycheck budget spreadsheet method to map every payday, protect bill money, and plan 3-paycheck months.",
  },
  {
    slug: "52-week-savings-challenge-2027-printable",
    source: "content/52-week-savings-challenge-2027-printable.md",
    description:
      "Make a 2027 52 week savings challenge chart by hand or print one. Compare classic, reverse and flexible plans, with worked examples and a catch up method.",
    isNew: true,
  },
  {
    slug: "bill-and-subscription-tracker",
    source: "content/bill-and-subscription-tracker.md",
    description:
      "Build a bill and subscription tracker for 2027. Map renewals, calculate yearly costs, and review subscriptions and free trials before they renew.",
    isNew: true,
  },
  {
    slug: "grocery-budget-meal-planner",
    source: "content/grocery-budget-meal-planner.md",
    description:
      "Plan a week of meals around your grocery budget. Follow a step by step method with a sample household plan, pantry check, shopping list and monthly review.",
    isNew: true,
  },
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("'", "&#39;");
}

function pageUrl(path) {
  if (path === "/") return `${canonicalBaseUrl}/`;
  return `${canonicalBaseUrl}${path}`;
}

const INDEXNOW_KEY = "2ebd41a07dadacee53b244a617df4b64";

function jsonLdScript(data) {
  return `<script type="application/ld+json">
${JSON.stringify(data, null, 2)}
</script>`;
}

function publisherOrganization() {
  return {
    "@type": "Organization",
    name: config.siteName,
    url: pageUrl("/"),
  };
}

function homeJsonLd(description) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${canonicalBaseUrl}/#org`,
        name: config.siteName,
        url: pageUrl("/"),
        sameAs: [
          "https://paydayready.gumroad.com/",
          "https://x.com/paydayready",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${canonicalBaseUrl}/#website`,
        name: config.siteName,
        url: pageUrl("/"),
        description,
        publisher: {
          "@id": `${canonicalBaseUrl}/#org`,
        },
      },
    ],
  };
}

function articleJsonLd({ title, description, canonicalPath }) {
  const url = pageUrl(canonicalPath);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    inLanguage: "en",
    author: publisherOrganization(),
    publisher: publisherOrganization(),
    isPartOf: {
      "@id": `${canonicalBaseUrl}/#website`,
    },
  };
}

function productBaseUrl(href) {
  try {
    const parsed = new URL(href);
    let pathname = parsed.pathname.replace(/\/+$/, "");
    const offerSuffix = `/${NEW_YEAR_2027_OFFER.code}`;
    if (pathname.endsWith(offerSuffix)) {
      pathname = pathname.slice(0, -offerSuffix.length);
    }
    return `${parsed.origin}${pathname}`;
  } catch {
    return href;
  }
}

function withUtm(url, campaign) {
  const parsed = new URL(url);
  parsed.searchParams.set("utm_source", config.utmSource);
  parsed.searchParams.set("utm_medium", config.utmMedium);
  parsed.searchParams.set("utm_campaign", campaign);
  return parsed.toString();
}

function productHref(href, campaign) {
  const base = productBaseUrl(href);
  if (base === FREE_WORKSHEET_URL) {
    return FREE_WORKSHEET_HREF;
  }
  if (PRODUCT_URLS.has(base)) {
    if (NEW_YEAR_2027_OFFER.enabled && DISCOUNT_PRODUCT_URLS.has(base)) {
      return withUtm(
        `${base}/${NEW_YEAR_2027_OFFER.code}?wanted=true`,
        campaign
      );
    }
    return withUtm(href, campaign);
  }
  return href;
}

function offerStripHtml() {
  if (!NEW_YEAR_2027_OFFER.enabled) return "";
  return `  <div class="offer-strip" role="region" aria-label="New Year 2027 offer">
    <p>${escapeHtml(NEW_YEAR_2027_OFFER.banner)}</p>
  </div>
`;
}

function homepageOfferCtasHtml() {
  if (!NEW_YEAR_2027_OFFER.enabled) return "";
  return `    <div class="offer-ctas">
      <a class="cta" href="${escapeAttr(FREE_WORKSHEET_HREF)}">Free January Budget Worksheet ($0)</a>
      <a class="cta" href="${escapeAttr(BUNDLE_CHECKOUT_HREF)}">2027 Budget Planner Bundle ($12 with NEWYEAR20, regular $15)</a>
      <a class="cta" href="${escapeAttr(SPREADSHEET_CHECKOUT_HREF)}">2027 Budget Spreadsheet &amp; Debt Tracker ($7.20 with NEWYEAR20, regular $9)</a>
    </div>
`;
}

function renderInline(text, campaign) {
  const tokens = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: "text", value: text.slice(lastIndex, match.index) });
    }
    tokens.push({ type: "link", text: match[1], href: match[2] });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: "text", value: text.slice(lastIndex) });
  }

  return tokens
    .map((token) => {
      if (token.type === "link") {
        const href = productHref(token.href, campaign);
        return `<a href="${escapeAttr(href)}">${renderEmphasis(token.text)}</a>`;
      }
      return renderEmphasis(token.value);
    })
    .join("");
}

function renderEmphasis(text) {
  const codes = [];
  let html = escapeHtml(text).replace(/`([^`]+)`/g, (_, code) => {
    codes.push(`<code>${code}</code>`);
    return `\u0000${codes.length - 1}\u0000`;
  });
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");
  return html.replace(/\u0000(\d+)\u0000/g, (_, index) => codes[Number(index)]);
}

function isTableSeparator(line) {
  return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
}

function splitTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}

function parseMarkdown(markdown, campaign) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  let title = "";
  let opening = "";

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === "") {
      i += 1;
      continue;
    }

    if (line.startsWith("# ")) {
      title = line.slice(2).trim();
      blocks.push(`<h1>${renderInline(title, campaign)}</h1>`);
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(`<h2>${renderInline(line.slice(3).trim(), campaign)}</h2>`);
      i += 1;
      continue;
    }

    if (line.trim().startsWith("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      const thead = `<thead><tr>${headers
        .map((cell) => `<th>${renderInline(cell, campaign)}</th>`)
        .join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map(
          (row) =>
            `<tr>${row.map((cell) => `<td>${renderInline(cell, campaign)}</td>`).join("")}</tr>`
        )
        .join("")}</tbody>`;
      blocks.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    if (/^[-*] /.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*] /.test(lines[i])) {
        items.push(`<li>${renderInline(lines[i].replace(/^[-*] /, ""), campaign)}</li>`);
        i += 1;
      }
      blocks.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    if (/^\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(`<li>${renderInline(lines[i].replace(/^\d+\. /, ""), campaign)}</li>`);
        i += 1;
      }
      blocks.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    const paragraphLines = [line];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("#") &&
      !/^[-*] /.test(lines[i]) &&
      !/^\d+\. /.test(lines[i]) &&
      !lines[i].trim().startsWith("|")
    ) {
      paragraphLines.push(lines[i]);
      i += 1;
    }
    const paragraph = paragraphLines.join(" ").trim();
    if (!opening) opening = paragraph;
    blocks.push(`<p>${renderInline(paragraph, campaign)}</p>`);
  }

  return { title, opening, html: blocks.join("\n") };
}

function metaDescription(opening) {
  const plain = opening
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .trim();
  const sentenceMatch = plain.match(/^(.+?[.!?])(?:\s|$)/);
  const sentence = sentenceMatch ? sentenceMatch[1] : plain;
  if (sentence.length <= 160) return sentence;
  return `${sentence.slice(0, 157).replace(/\s+\S*$/, "")}...`;
}

function layout({ title, description, canonicalPath, body, extraHead = "" }) {
  const canonical = pageUrl(canonicalPath);
  const fullTitle = title;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="google-site-verification" content="g0m42kJJO_1_6qpMOTuVltfLjIFeK1a1aepaU1I_hBU">
  <meta name="google-site-verification" content="EkViQyWE9Sh1DaPDU3ZVN4SorrPRg5BFwIxzKMy5270">
  <meta name="msvalidate.01" content="B7819B226106835F76098950786100EF">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeAttr(description)}">
  <link rel="canonical" href="${escapeAttr(canonical)}">
  <meta property="og:type" content="${canonicalPath === "/" ? "website" : "article"}">
  <meta property="og:site_name" content="${escapeAttr(config.siteName)}">
  <meta property="og:title" content="${escapeAttr(fullTitle)}">
  <meta property="og:description" content="${escapeAttr(description)}">
  <meta property="og:url" content="${escapeAttr(canonical)}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeAttr(fullTitle)}">
  <meta name="twitter:description" content="${escapeAttr(description)}">
  <link rel="stylesheet" href="/styles.css">
  ${extraHead}
</head>
<body>
${offerStripHtml()}  <header class="site-header">
    <nav>
      <a class="brand" href="/">${escapeHtml(config.siteName)}</a>
      <a href="/debit-order-tracker/">Debit order tracker</a>
      <a href="/debt-snowball-vs-avalanche-spreadsheet/">Debt snowball vs avalanche</a>
      <a href="${escapeAttr(config.storeUrl)}">Payday Ready store</a>
    </nav>
  </header>
  <main>
    ${body}
  </main>
  <footer class="site-footer">
    <p><a href="${escapeAttr(config.storeUrl)}">${escapeHtml(config.storeUrl)}</a></p>
  </footer>
</body>
</html>
`;
}

function writePage(relativePath, contents) {
  const outputPath = join(root, relativePath);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, contents);
}

const parsedArticles = articles.map((article) => {
  const markdown = readFileSync(join(root, article.source), "utf8");
  const parsed = parseMarkdown(markdown, article.slug);
  return { ...article, markdown, ...parsed };
});

const indexTitle = "Payday Ready";
const indexOpening = "Payday Ready publishes budgeting guides and sells spreadsheet and workbook tools.";
const indexDescription = metaDescription(indexOpening);

const indexBody = `
    <h1>${escapeHtml(indexTitle)}</h1>
    <p>${escapeHtml(indexOpening)}</p>
${homepageOfferCtasHtml()}    <ul class="article-list">
      ${parsedArticles
        .map((article) => {
          const newLink = article.isNew
            ? ` <a class="new-label" href="/${article.slug}/">New</a>`
            : "";
          return `<li><a href="/${article.slug}/">${escapeHtml(article.title)}</a>${newLink}</li>`;
        })
        .join("\n      ")}
    </ul>
    <p><a href="${escapeAttr(config.storeUrl)}">Payday Ready store</a></p>
`;

writePage(
  "index.html",
  layout({
    title: indexTitle,
    description: indexDescription,
    canonicalPath: "/",
    body: indexBody,
    extraHead: jsonLdScript(homeJsonLd(indexDescription)),
  })
);

for (const article of parsedArticles) {
  const description = article.description || metaDescription(article.opening);
  writePage(
    `${article.slug}/index.html`,
    layout({
      title: article.title,
      description,
      canonicalPath: `/${article.slug}/`,
      body: `<article>\n${article.html}\n</article>`,
      extraHead: jsonLdScript(
        articleJsonLd({
          title: article.title,
          description,
          canonicalPath: `/${article.slug}/`,
        })
      ),
    })
  );
}

const sitemapUrls = ["/", ...parsedArticles.map((article) => `/${article.slug}/`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (path) => `  <url>
    <loc>${pageUrl(path)}</loc>
  </url>`
  )
  .join("\n")}
</urlset>
`;
writePage("sitemap.xml", sitemap);

const robots = `User-agent: *
Allow: /

Sitemap: ${canonicalBaseUrl}/sitemap.xml
`;
writePage("robots.txt", robots);
writeFileSync(join(root, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY);

console.log(`Built static site with canonical base ${canonicalBaseUrl}`);
