import { blogPosts } from "./blog";
import { getAllIndustrySlugs } from "./industries";

export interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
}

interface StaticPage {
  path: string;
  changefreq: NonNullable<SitemapUrl["changefreq"]>;
  priority: number;
  /** ISO date of the last meaningful content change. Defaults to the build/request date. */
  lastmod?: string;
}

export const sitemapConfig: { baseUrl: string; staticPages: StaticPage[] } = {
  baseUrl:
    process.env.NODE_ENV === "production"
      ? "https://leadsnipper.com"
      : "http://localhost:3001",

  staticPages: [
    {
      path: "/",
      changefreq: "weekly" as const,
      priority: 1.0,
      lastmod: "2026-11-09",
    },
    {
      path: "/blog",
      changefreq: "weekly" as const,
      priority: 0.9,
    },
    {
      path: "/contact",
      changefreq: "monthly" as const,
      priority: 0.6,
    },
    {
      path: "/savings-calculator",
      changefreq: "weekly" as const,
      priority: 0.8,
    },
    {
      path: "/tools/email-deliverability-checker",
      changefreq: "weekly" as const,
      priority: 0.9,
    },
    {
      path: "/tools/cold-email-sending-limit-calculator",
      changefreq: "weekly" as const,
      priority: 0.9,
    },
    {
      path: "/vs/instantly",
      changefreq: "monthly" as const,
      priority: 0.9,
      lastmod: "2026-11-09",
    },
    {
      path: "/vs/smartlead",
      changefreq: "monthly" as const,
      priority: 0.9,
      lastmod: "2026-11-09",
    },
    {
      path: "/privacy-policy",
      changefreq: "yearly" as const,
      priority: 0.3,
    },
    {
      path: "/legal/readreuse-calculator-privacy",
      changefreq: "yearly" as const,
      priority: 0.2,
    },
    {
      path: "/terms-of-service",
      changefreq: "yearly" as const,
      priority: 0.3,
    },
    {
      path: "/refund-policy",
      changefreq: "yearly" as const,
      priority: 0.3,
    },
    {
      path: "/legal/data-use",
      changefreq: "yearly" as const,
      priority: 0.3,
    },
    {
      path: "/about",
      changefreq: "monthly" as const,
      priority: 0.7,
      lastmod: "2026-11-09",
    },
    {
      path: "/pricing",
      changefreq: "monthly" as const,
      priority: 0.8,
      lastmod: "2026-11-09",
    },
    {
      path: "/products/leadsnipper",
      changefreq: "monthly" as const,
      priority: 0.8,
      lastmod: "2026-11-09",
    },
    /*
    {
      path: "/products/socialsnipper",
      changefreq: "monthly" as const,
      priority: 0.8,
    },
    */
    {
      path: "/services",
      changefreq: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/services/ai-automation",
      changefreq: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/services/ai-seo",
      changefreq: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/services/analytics",
      changefreq: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/services/consulting",
      changefreq: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/services/crm-automation",
      changefreq: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/services/custom-software",
      changefreq: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/services/lead-generation",
      changefreq: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/services/mvp-development",
      changefreq: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/cold-email-software",
      changefreq: "monthly" as const,
      priority: 0.9,
      lastmod: "2026-11-09",
    },
    {
      path: "/email-warmup",
      changefreq: "monthly" as const,
      priority: 0.6,
      lastmod: "2026-11-09",
    },
    {
      path: "/email-deliverability",
      changefreq: "monthly" as const,
      priority: 0.9,
      lastmod: "2026-11-09",
    },
    {
      path: "/cold-email-infrastructure",
      changefreq: "monthly" as const,
      priority: 0.9,
      lastmod: "2026-11-09",
    },
    {
      path: "/ai-cold-email-generator",
      changefreq: "monthly" as const,
      priority: 0.9,
      lastmod: "2026-11-09",
    },
    {
      path: "/vs/apollo",
      changefreq: "monthly" as const,
      priority: 0.9,
      lastmod: "2026-11-09",
    },
    {
      path: "/vs/lemlist",
      changefreq: "monthly" as const,
      priority: 0.9,
      lastmod: "2026-11-09",
    },
    {
      path: "/vs/mailshake",
      changefreq: "monthly" as const,
      priority: 0.9,
      lastmod: "2026-11-09",
    },
    {
      path: "/services/web-apps",
      changefreq: "monthly" as const,
      priority: 0.7,
    },
  ],
};

export function generateSitemapUrls(): SitemapUrl[] {
  const currentDate = new Date().toISOString();

  const staticUrls = sitemapConfig.staticPages.map((page) => ({
    loc: `${sitemapConfig.baseUrl}${page.path}`,
    lastmod: page.lastmod ? new Date(page.lastmod).toISOString() : currentDate,
    changefreq: page.changefreq,
    priority: page.priority,
  }));

  const blogUrls: SitemapUrl[] = blogPosts.map((post) => ({
    loc: `${sitemapConfig.baseUrl}/blog/${post.slug}`,
    lastmod: new Date(post.lastUpdated || post.date).toISOString(),
    changefreq: "monthly" as const,
    priority: post.clusterRole === "hub" ? 0.9 : 0.8,
  }));

  const industryUrls: SitemapUrl[] = getAllIndustrySlugs().map((slug) => ({
    loc: `${sitemapConfig.baseUrl}/cold-email-for/${slug}`,
    lastmod: new Date("2026-11-09").toISOString(),
    changefreq: "monthly" as const,
    priority: 0.8,
  }));

  const leadhubUrl: SitemapUrl = {
    loc: "https://leadhub.leadsnipper.com",
    lastmod: currentDate,
    changefreq: "weekly",
    priority: 0.9,
  };

  return [...staticUrls, ...blogUrls, ...industryUrls, leadhubUrl];
}

export function generateSitemapXml(urls: SitemapUrl[]): string {
  const urlElements = urls
    .map(
      (url) => `
  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlElements}
</urlset>`;
}

export function generateSitemapIndexXml(): string {
  const currentDate = new Date().toISOString();

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${sitemapConfig.baseUrl}/sitemap.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
</sitemapindex>`;
}

export function generateRobotsTxt(): string {
  return `# Robots.txt for LeadSnipper
# ${sitemapConfig.baseUrl}/robots.txt

User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/

Sitemap: ${sitemapConfig.baseUrl}/sitemap.xml
Sitemap: ${sitemapConfig.baseUrl}/sitemap-index.xml
Sitemap: ${sitemapConfig.baseUrl}/rss.xml
`;
}
