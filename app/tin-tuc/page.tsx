import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/data";
import { SmoothImage } from "@/components/SmoothImage";
import { TrustBar } from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Tin tức & Tư vấn công nghệ",
  description:
    "Cập nhật đánh giá phần cứng, hướng dẫn Build PC Gaming 2K/4K, so sánh CPU & mẹo nâng cấp máy tính từ đội ngũ kỹ thuật PC Vũ An.",
};

export default function NewsIndexPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-lg">
        <nav aria-label="Breadcrumb" className="mb-4 font-body text-label-md text-light-on-surface-variant flex items-center gap-2">
          <Link href="/" className="hover:text-electric-blue">
            Trang chủ
          </Link>
          <span>/</span>
          <span className="text-light-on-surface font-medium">Tin tức công nghệ</span>
        </nav>

        <div className="rounded-md bg-deep-navy text-pure-white p-5 sm:p-gutter-lg mb-gutter-lg border border-dark-outline">
          <h1 className="font-headline text-[22px] sm:text-headline-lg">
            TIN TỨC &amp; TƯ VẤN CÔNG NGHỆ
          </h1>
          <p className="mt-1.5 font-body text-body-md text-dark-on-surface-variant">
            Kiến thức phần cứng thực chiến, benchmark phòng Test Lab và hướng dẫn tối ưu cấu hình từ kỹ sư PC Vũ An.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {ARTICLES.map((art) => (
            <article
              key={art.id}
              className="group rounded-md overflow-hidden bg-pure-white border border-light-outline-variant hover:border-electric-blue transition-colors flex flex-col"
            >
              <Link href={`/tin-tuc/${art.slug}`} className="block relative aspect-video w-full overflow-hidden">
                <SmoothImage
                  src={art.image}
                  alt={art.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </Link>
              <div className="p-5 flex flex-col gap-2 flex-1">
                <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
                  <span className="px-2 py-0.5 rounded bg-light-primary-container text-dark-primary-container font-semibold">
                    {art.category}
                  </span>
                  <span className="text-light-on-surface-variant">{art.date}</span>
                </div>
                <Link
                  href={`/tin-tuc/${art.slug}`}
                  className="font-headline text-title-lg text-light-on-surface group-hover:text-electric-blue transition-colors"
                >
                  {art.title}
                </Link>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-3">
                  {art.lead}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <TrustBar />
    </>
  );
}
