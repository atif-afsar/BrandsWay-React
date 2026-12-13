import React, { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock, MessageCircle } from "lucide-react";
import { blogPosts } from "../utils/blogData";
import { BLOG_AUTHOR, BLOG_CTA } from "../data/blogMeta";
import { LANDING_PAGES } from "../data/landingPages.data";
import { SEOHead } from "../seo/SEOHead";
import { SITE_ORIGIN, waHref } from "../seo/business.js";
import { organizationSchema, websiteSchema, localBusinessSchema, breadcrumbSchema, faqPageSchema, articleSchema } from "../seo/schemaBuilders.js";
import FaqList from "../Components/common/FaqList";
import NotFound from "./NotFound";

/** "Feb 15, 2026" → "2026-02-15" (local date, no timezone shift). */
const isoDate = (value) => {
  const t = Date.parse(value || "");
  if (Number.isNaN(t)) return null;
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const BlogDetail = () => {
  const { slug } = useParams();
  const blog = blogPosts.find((post) => post.slug === slug);
  const canonicalPath = `/blog/${slug}`;
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;

  const graphLd = useMemo(() => {
    if (!blog) return null;
    const faqs = blog.content?.faq || [];
    const graph = [
      organizationSchema(),
      websiteSchema(),
      localBusinessSchema(),
      articleSchema({
        headline: blog.title,
        description: blog.metaDescription || blog.excerpt,
        url: canonicalUrl,
        image: blog.image,
        datePublished: isoDate(blog.date),
        dateModified: isoDate(blog.updated) || isoDate(blog.date),
        authorName: blog.author,
      }),
      breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Blog", url: "/insights" },
        { name: blog.title, url: canonicalPath },
      ]),
    ];
    if (faqs.length) graph.push(faqPageSchema(faqs));
    return { "@context": "https://schema.org", "@graph": graph };
  }, [blog, canonicalUrl, canonicalPath]);

  if (!blog) return <NotFound />;

  const services = (blog.services || []).map((p) => ({ path: p, page: LANDING_PAGES[p] })).filter((s) => s.page);
  const related = blogPosts.filter((p) => p.slug !== blog.slug).slice(0, 3);

  return (
    <main className="bg-[#FDF8F8] pt-32 pb-20">
      <SEOHead
        title={blog.metaTitle || `${blog.title} | The BrandsWay`}
        description={blog.metaDescription || blog.excerpt}
        canonicalPath={canonicalPath}
        ogType="article"
        ogImage={blog.image}
        jsonLd={graphLd ? [graphLd] : []}
      />

      <nav className="mx-auto mb-8 max-w-3xl px-5 sm:px-6" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-xs text-[#5B6270]">
          <li>
            <Link to="/" className="hover:text-[#C61407]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/insights" className="hover:text-[#C61407]">
              Blog
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="line-clamp-1 font-medium text-[#0F1115]">{blog.title}</li>
        </ol>
      </nav>

      <header className="mx-auto mb-10 max-w-3xl px-5 sm:px-6">
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">{blog.category}</p>
        <h1 className="font-['Syne',_sans-serif] text-3xl font-bold leading-[1.12] tracking-tight text-[#0F1115] sm:text-5xl">{blog.title}</h1>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#E9E0E0] py-4 text-sm text-[#5B6270]">
          <span className="flex items-center gap-3">
            <img src={BLOG_AUTHOR.photo} alt="" width="36" height="36" className="h-9 w-9 rounded-full bg-white object-cover object-top" />
            <span className="font-semibold text-[#0F1115]">{blog.author}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#C61407]" aria-hidden />
            {blog.readTime}
          </span>
          <span>
            Published <time dateTime={isoDate(blog.date)}>{blog.date}</time>
          </span>
          {blog.updated && (
            <span>
              Updated <time dateTime={isoDate(blog.updated)}>{blog.updated}</time>
            </span>
          )}
        </div>
      </header>

      <figure className="mx-auto mb-12 max-w-5xl px-5 sm:px-6">
        <img
          src={blog.image}
          alt=""
          fetchPriority="high"
          decoding="async"
          width={1200}
          height={630}
          className="aspect-[1200/630] w-full rounded-3xl object-cover shadow-xl shadow-black/5"
        />
      </figure>

      <article className="mx-auto max-w-3xl px-5 sm:px-6">
        <p className="mb-12 text-xl leading-relaxed text-[#0F1115]">{blog.content.intro}</p>
        {blog.content.sections.map((section) => (
          <section key={section.title} className="mb-12">
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#0F1115] sm:text-3xl">{section.title}</h2>
            <div className="whitespace-pre-line text-lg leading-[1.8] text-[#5B6270]">{section.content}</div>
          </section>
        ))}
      </article>

      {services.length > 0 && (
        <section className="mx-auto mt-4 max-w-3xl px-5 sm:px-6" aria-labelledby="blog-services-heading">
          <h2 id="blog-services-heading" className="mb-4 text-xl font-bold text-[#0F1115]">
            Need help with this?
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {services.map(({ path, page }) => (
              <li key={path}>
                <Link to={path} className="group flex h-full flex-col rounded-2xl border border-[#E9E0E0] bg-white p-5 hover:border-[#C61407]">
                  <span className="font-bold text-[#0F1115]">{page.serviceName} in Aligarh</span>
                  <span className="mt-1 flex-1 text-sm text-[#5B6270]">{page.pricing.from ? `Plans from ${page.pricing.from}/month` : "Quoted per project"}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#C61407]">
                    See the service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {blog.content.faq?.length > 0 && (
        <section className="mx-auto mt-16 max-w-3xl px-5 sm:px-6" aria-labelledby="blog-faq-heading">
          <h2 id="blog-faq-heading" className="mb-6 text-2xl font-bold text-[#0F1115]">
            Frequently asked questions
          </h2>
          <FaqList faqs={blog.content.faq} />
        </section>
      )}

      <aside className="mx-auto mt-16 max-w-3xl px-5 sm:px-6" aria-label="About the author">
        <div className="flex flex-col gap-5 rounded-3xl border border-[#E9E0E0] bg-white p-6 sm:flex-row sm:items-center">
          <img src={BLOG_AUTHOR.photo} alt={BLOG_AUTHOR.name} width="80" height="80" loading="lazy" className="h-20 w-20 shrink-0 rounded-full bg-[#FDF8F8] object-cover object-top" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#5B6270]">Written by</p>
            <p className="text-lg font-bold text-[#0F1115]">{BLOG_AUTHOR.name}</p>
            <p className="text-sm text-[#5B6270]">{BLOG_AUTHOR.role}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#5B6270]">{BLOG_AUTHOR.bio}</p>
          </div>
        </div>
      </aside>

      <section className="mx-auto mt-12 max-w-5xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 rounded-[2rem] bg-[#0F1115] p-8 text-white sm:p-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-['Syne',_sans-serif] text-3xl font-bold">Get a free marketing check-up</h2>
            <p className="mt-3 max-w-xl text-gray-400">{BLOG_CTA}</p>
          </div>
          <a
            href={waHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-sm font-bold text-[#0b3d1f] hover:brightness-95"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            WhatsApp us
          </a>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-5 sm:px-6" aria-labelledby="related-posts-heading">
        <div className="mb-8 flex items-center justify-between">
          <h2 id="related-posts-heading" className="text-2xl font-bold text-[#0F1115]">
            More from the blog
          </h2>
          <Link to="/insights" className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[#C61407] hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All posts
          </Link>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {related.map((post) => (
            <li key={post.slug}>
              <Link to={`/blog/${post.slug}`} className="group block">
                <img src={post.image} alt="" loading="lazy" decoding="async" className="mb-4 aspect-[1200/630] w-full rounded-2xl object-cover" />
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#C61407]">{post.category}</p>
                <h3 className="mt-1 font-bold text-[#0F1115] group-hover:text-[#C61407]">{post.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default BlogDetail;
