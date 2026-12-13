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
  <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E9E0E0] bg-white hover:border-[#C61407]">
    <img src={post.image} alt="" loading="lazy" decoding="async" width="600" height="315" className="aspect-[1200/630] w-full object-cover" />
    <div className="flex flex-1 flex-col p-6">
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#C61407]">{post.category}</p>
      <h3 className="mt-2 text-lg font-bold leading-snug text-[#0F1115] group-hover:text-[#C61407]">{post.title}</h3>
      <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#5B6270]">{post.excerpt}</p>
      <p className="mt-4 text-xs text-[#5B6270]">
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
    <main className="bg-[#FDF8F8] pt-32 pb-20 lg:pt-40">
      <SEOHead {...PAGE_META.insights} jsonLd={[graphLd]} />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="mb-12">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">Blog</p>
          <h1 className="font-['Syne',_sans-serif] text-4xl font-bold leading-[1.1] tracking-tight text-[#0F1115] sm:text-5xl lg:text-6xl">
            Marketing tips for Aligarh businesses
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[#5B6270]">Practical guides on social media, SEO, Google ads and growing a local business in Aligarh.</p>
        </header>

        {category === "All" && featured && (
          <Link
            to={`/blog/${featured.slug}`}
            className="group mb-14 grid overflow-hidden rounded-[2rem] border border-[#E9E0E0] bg-white hover:border-[#C61407] lg:grid-cols-2"
          >
            <img src={featured.image} alt="" fetchPriority="high" width="1200" height="630" className="aspect-[1200/630] h-full w-full object-cover" />
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C61407]">Latest · {featured.category}</p>
              <h2 className="mt-3 text-2xl font-bold leading-snug text-[#0F1115] group-hover:text-[#C61407] sm:text-3xl">{featured.title}</h2>
              <p className="mt-3 text-[#5B6270]">{featured.excerpt}</p>
              <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#C61407]">
                Read the post <ArrowRight className="h-4 w-4" aria-hidden />
              </p>
            </div>
          </Link>
        )}

        <section aria-labelledby="all-posts-heading">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 id="all-posts-heading" className="text-2xl font-bold text-[#0F1115]">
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
                    category === c ? "bg-[#0F1115] text-white" : "border border-[#E9E0E0] bg-white text-[#0F1115] hover:border-[#C61407]"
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

        <nav className="mt-16 rounded-3xl border border-[#E9E0E0] bg-white p-6" aria-label="Our services">
          <p className="mb-4 font-bold text-[#0F1115]">Want it done for you?</p>
          <ul className="flex flex-wrap gap-2">
            {CORE_SERVICES.map((s) => (
              <li key={s.key}>
                <Link to={s.path} className="inline-flex rounded-full border border-[#E9E0E0] px-4 py-2 text-sm text-[#0F1115] hover:border-[#C61407] hover:text-[#C61407]">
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
