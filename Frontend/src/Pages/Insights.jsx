import { PageHero } from "../ui/kit";
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "../utils/blogData";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { CORE_SERVICES } from "../data/services";
import { organizationSchema, websiteSchema, localBusinessSchema, breadcrumbSchema } from "../seo/schemaBuilders.js";

const byDateDesc = (a, b) => Date.parse(b.date) - Date.parse(a.date);

const PostCard = ({ post }) => (
  <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white hover:border-ink/40">
    <img src={post.image} alt="" loading="lazy" decoding="async" width="600" height="315" className="aspect-[1200/630] w-full object-cover" />
    <div className="flex flex-1 flex-col p-6">
      <p className="text-[11px] font-medium uppercase tracking-wider text-brand">{post.category}</p>
      <h3 className="mt-2 text-lg font-medium leading-snug text-ink group-hover:text-brand">{post.title}</h3>
      <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">{post.excerpt}</p>
      <p className="mt-4 text-xs text-muted">
        <time dateTime={new Date(Date.parse(post.date)).toISOString().slice(0, 10)}>{post.date}</time> · {post.readTime}
      </p>
    </div>
  </Link>
);

/** Blog index (audit B5 Blog): H1, featured latest post, filter, grid of every post with image and date. */
const Insights = () => {
  const [category, setCategory] = useState("All");
  const posts = useMemo(() => [...blogPosts].sort(byDateDesc), []);
  const categories = useMemo(() => ["All", ...new Set(posts.map((p) => p.category))], [posts]);
  const [featured, ...rest] = posts;
  const list = category === "All" ? rest : posts.filter((p) => p.category === category);

  const graphLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        localBusinessSchema(),
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Blog", url: "/insights" },
        ]),
      ],
    }),
    [],
  );

  return (
    <main className="bg-paper pb-24 lg:pb-32">
      <SEOHead {...PAGE_META.insights} jsonLd={[graphLd]} />
      <PageHero tag="Insights" title="Ideas for" fade="growing brands." intro="Practical guides on social media, search, ads, branding and automation." />
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 lg:px-12">
        {category === "All" && featured && (
          <Link
            to={`/blog/${featured.slug}`}
            className="group mb-14 grid overflow-hidden rounded-[24px] border border-line bg-white hover:border-ink/40 lg:grid-cols-2"
          >
            <img src={featured.image} alt="" fetchPriority="high" width="1200" height="630" className="aspect-[1200/630] h-full w-full object-cover" />
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <p className="text-[11px] font-medium uppercase tracking-wider text-brand">Latest · {featured.category}</p>
              <h2 className="mt-3 text-2xl font-medium leading-snug text-ink group-hover:text-brand sm:text-3xl">{featured.title}</h2>
              <p className="mt-3 text-muted">{featured.excerpt}</p>
              <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                Read the post <ArrowRight className="h-4 w-4" aria-hidden />
              </p>
            </div>
          </Link>
        )}

        <section aria-labelledby="all-posts-heading">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 id="all-posts-heading" className="text-2xl font-medium text-ink">
              All posts
            </h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter posts by topic">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={`min-h-[40px] rounded-full px-4 text-xs font-semibold ${
                    category === c ? "bg-[#0F1115] text-white" : "border border-line bg-white text-ink hover:border-ink/40"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        </section>

        <nav className="mt-16 rounded-3xl border border-line bg-white p-6" aria-label="Our services">
          <p className="mb-4 font-medium text-ink">Want it done for you?</p>
          <ul className="flex flex-wrap gap-2">
            {CORE_SERVICES.map((s) => (
              <li key={s.key}>
                <Link to={s.path} className="inline-flex rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-ink/40 hover:text-brand">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/pricing" className="inline-flex rounded-full bg-[#0F1115] px-4 py-2 text-sm text-white hover:bg-black">
                See pricing
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </main>
  );
};

export default Insights;
