import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Wrench } from "lucide-react";
import { ARTICLES, PRODUCTS } from "@/lib/data";
import { formatVND } from "@/lib/utils";
import { SmoothImage } from "@/components/SmoothImage";
import { TrustBar } from "@/components/TrustBar";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Không tìm thấy bài viết" };
  return {
    title: article.title,
    description: article.lead,
    openGraph: {
      title: article.title,
      description: article.lead,
      images: [{ url: article.image }],
    },
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const featuredProduct = PRODUCTS.find((p) => p.slug === article.featuredProductSlug);
  const relatedArticles = ARTICLES.filter((a) => a.id !== article.id);

  return (
    <>
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-lg">
        <nav aria-label="Breadcrumb" className="mb-4 font-body text-label-md text-light-on-surface-variant flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-electric-blue">
            Trang chủ
          </Link>
          <span>/</span>
          <Link href="/tin-tuc" className="hover:text-electric-blue">
            Tin tức
          </Link>
          <span>/</span>
          <span className="text-light-on-surface font-medium truncate max-w-[260px] sm:max-w-md">
            {article.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          {/* Article Body */}
          <article className="lg:col-span-8 bg-pure-white border border-light-outline-variant rounded-md overflow-hidden">
            <div className="relative aspect-video w-full">
              <SmoothImage
                src={article.image}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>

            <div className="p-5 sm:p-gutter-xl flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
                <span className="px-2.5 py-0.5 rounded bg-light-primary-container text-dark-primary-container font-semibold">
                  {article.category}
                </span>
                <span className="text-light-on-surface-variant">{article.date}</span>
              </div>

              <h1 className="font-headline text-[24px] sm:text-headline-lg text-light-on-surface leading-snug">
                {article.title}
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed border-l-4 border-electric-blue pl-4">
                {article.lead}
              </p>

              {article.sections.map((sec) => (
                <section key={sec.heading} className="flex flex-col gap-3">
                  <h2 className="font-headline text-title-lg sm:text-headline-md text-light-on-surface">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p) => (
                    <p key={p} className="font-body text-body-md sm:text-body-lg text-light-on-surface leading-relaxed">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="flex flex-col gap-2 pl-5 list-disc font-body text-body-md sm:text-body-lg text-light-on-surface-variant">
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {sec.table && (
                    <div className="overflow-x-auto rounded-md border border-light-outline-variant">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-deep-navy text-pure-white font-headline text-label-lg">
                            {sec.table.headers.map((h) => (
                              <th key={h} className="py-3 px-4">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="font-body text-body-md">
                          {sec.table.rows.map((row, idx) => (
                            <tr
                              key={idx}
                              className={idx % 2 === 0 ? "bg-pure-white" : "bg-light-surface-container-low"}
                            >
                              {row.map((cell, ci) => (
                                <td
                                  key={ci}
                                  className="py-3 px-4 border-t border-light-outline-variant text-light-on-surface"
                                >
                                  {ci === 0 ? <strong>{cell}</strong> : cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}

              {/* CTA Box */}
              <div className="mt-4 p-5 rounded-md bg-deep-navy text-pure-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-headline text-title-lg">
                    Tự kiểm tra độ tương thích cấu hình ngay
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    Dùng công cụ Build PC để phối CPU, VGA và nguồn chuẩn kỹ thuật.
                  </p>
                </div>
                <Link
                  href="/build-pc"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container shrink-0"
                >
                  <Wrench className="w-4 h-4" aria-hidden="true" />
                  <span>Build PC ngay</span>
                </Link>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
            {featuredProduct && (
              <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-3">
                <p className="font-label text-label-sm uppercase tracking-wider text-electric-blue font-semibold">
                  Sản phẩm khuyên dùng
                </p>
                <Link
                  href={`/san-pham/${featuredProduct.slug}`}
                  className="block relative aspect-[4/3] rounded overflow-hidden border border-light-outline-variant bg-pure-white"
                >
                  <SmoothImage
                    src={featuredProduct.image}
                    alt={featuredProduct.name}
                    fill
                    sizes="340px"
                    className={
                      featuredProduct.imageFit === "contain"
                        ? "object-contain p-3"
                        : "object-cover"
                    }
                  />
                </Link>
                <Link
                  href={`/san-pham/${featuredProduct.slug}`}
                  className="font-headline text-title-md text-light-on-surface hover:text-electric-blue"
                >
                  {featuredProduct.shortName}
                </Link>
                <p className="font-headline text-title-lg text-error tabular-nums">
                  {formatVND(featuredProduct.price)}
                </p>
                <Link
                  href={`/san-pham/${featuredProduct.slug}`}
                  className="text-center py-2.5 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container"
                >
                  Xem chi tiết
                </Link>
              </div>
            )}

            <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-3">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Bài viết liên quan
              </h2>
              <div className="flex flex-col gap-3">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/tin-tuc/${rel.slug}`}
                    className="group flex gap-3 items-start"
                  >
                    <div className="relative w-24 aspect-[4/3] rounded overflow-hidden shrink-0 border border-light-outline-variant">
                      <SmoothImage
                        src={rel.image}
                        alt={rel.title}
                        fill
                        sizes="96px"
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-headline text-body-md text-light-on-surface group-hover:text-electric-blue line-clamp-2 leading-snug">
                        {rel.title}
                      </p>
                      <p className="font-label text-[11px] text-light-on-surface-variant mt-1">
                        {rel.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
      <TrustBar />
    </>
  );
}
