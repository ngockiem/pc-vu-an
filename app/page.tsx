import Link from "next/link";
import { ArrowRight, ChevronRight, Wrench } from "lucide-react";
import { ARTICLES, PROMO_IMAGE_ASSETS, QUICK_CATEGORIES } from "@/lib/data";
import { FlashSaleSection } from "@/components/FlashSaleSection";
import { HomeHero } from "@/components/HomeHero";
import {
  HomeComponentsSection,
  HomeDesktopPcsSection,
  HomeGearSection,
  HomeLaptopsSection,
} from "@/components/HomeTabbedShowcase";
import { SmoothImage } from "@/components/SmoothImage";
import { TrustBar } from "@/components/TrustBar";

export default function HomePage() {
  const featuredArticle = ARTICLES[0];
  const sideArticles = ARTICLES.slice(1, 4);

  return (
    <>
      {/* SECTION 01: Main Promotional Banner */}
      <HomeHero />

      {/* SECTION 02: Quick Category Navigation (8 Categories) */}
      <section
        id="categories"
        aria-label="Danh mục sản phẩm"
        className="bg-pure-white py-section-sm border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="flex items-center justify-between gap-3 mb-gutter-lg">
            <h2 className="border-l-4 border-electric-blue pl-gutter-sm font-headline text-[22px] sm:text-headline-md text-light-on-surface">
              DANH MỤC SẢN PHẨM
            </h2>
            <Link
              href="/san-pham"
              className="font-body text-label-lg text-dark-primary-container hover:underline whitespace-nowrap"
            >
              Xem tất cả
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-gutter-sm">
            {QUICK_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className="group flex flex-col overflow-hidden rounded-md border border-light-outline-variant bg-pure-white hover:border-electric-blue transition-colors"
              >
                <div className="relative w-full aspect-[4/3] bg-deep-navy overflow-hidden">
                  <SmoothImage
                    src={cat.image}
                    alt={cat.label}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 140px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="px-gutter-xs py-gutter-sm text-center">
                  <span className="font-body text-label-lg text-light-on-surface group-hover:text-dark-primary-container transition-colors">
                    {cat.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: Hot Deals */}
      <FlashSaleSection />

      {/* SECTION 04: Desktop PCs (with tabs) */}
      <HomeDesktopPcsSection />

      {/* SECTION 05: Laptops (with tabs) */}
      <HomeLaptopsSection />

      {/* SECTION 06: Components (with tabs) */}
      <HomeComponentsSection />

      {/* SECTION 07: Build Your PC Promotion */}
      <section
        id="build-pc-promo"
        aria-label="Công cụ Build PC trực tuyến"
        className="bg-deep-navy text-pure-white py-section-sm"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md">
            <span className="border-l-2 border-tech-cyan pl-gutter-sm font-label text-label-md tracking-wider uppercase text-tech-cyan">
              Công cụ Build PC Trực Tuyến
            </span>
            <h2 className="font-headline text-[24px] sm:text-headline-md lg:text-headline-lg text-pure-white leading-snug tracking-tight">
              XÂY DỰNG CẤU HÌNH PC
              <br className="hidden sm:block" />{" "}
              <span className="text-tech-cyan">CHUẨN THEO NHU CẦU</span>
            </h2>
            <p className="font-body text-body-md sm:text-body-lg text-dark-on-surface-variant max-w-xl">
              Tự chọn linh kiện, kiểm tra tương thích và xây dựng bộ máy phù hợp với nhu cầu cùng ngân sách. Hỗ trợ lắp ráp miễn phí và giao hàng tận nơi.
            </p>
            <Link
              href="/build-pc"
              className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-sm rounded bg-electric-blue text-pure-white font-headline text-title-md hover:bg-dark-primary-container transition-colors"
            >
              <Wrench className="w-5 h-5" aria-hidden="true" />
              <span>BẮT ĐẦU BUILD PC</span>
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-dark-outline bg-dark-surface-container">
              <SmoothImage
                src={PROMO_IMAGE_ASSETS.builderShowcase}
                alt="Cận cảnh lắp ráp PC tùy chỉnh tại PC Vũ An"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: Gear & Accessories (with tabs) */}
      <HomeGearSection />

      {/* SECTION 09: News & Technology */}
      <section
        id="news"
        aria-label="Tin tức công nghệ"
        className="bg-pure-white py-section-sm border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="flex items-center justify-between gap-3 mb-gutter-lg">
            <h2 className="border-l-4 border-electric-blue pl-gutter-sm font-headline text-[22px] sm:text-headline-md text-light-on-surface">
              TIN TỨC CÔNG NGHỆ
            </h2>
            <Link
              href="/tin-tuc"
              className="font-body text-label-lg text-dark-primary-container hover:underline whitespace-nowrap"
            >
              Xem tất cả bài viết
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            {/* Featured Article */}
            <article className="group lg:col-span-6 rounded-md border border-light-outline-variant bg-light-surface-container-low overflow-hidden hover:border-electric-blue transition-colors flex flex-col">
              <Link
                href={`/tin-tuc/${featuredArticle.slug}`}
                className="relative aspect-video overflow-hidden bg-deep-navy block"
              >
                <SmoothImage
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <div className="p-gutter-md flex-1 flex flex-col justify-between gap-gutter-sm">
                <div>
                  <div className="flex items-center gap-gutter-sm mb-gutter-xs">
                    <span className="px-gutter-xs py-gutter-xs rounded-sm bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                      {featuredArticle.category}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      {featuredArticle.date}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface mb-gutter-xs">
                    <Link
                      href={`/tin-tuc/${featuredArticle.slug}`}
                      className="hover:text-dark-primary-container transition-colors"
                    >
                      {featuredArticle.title}
                    </Link>
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {featuredArticle.lead}
                  </p>
                </div>
                <Link
                  href={`/tin-tuc/${featuredArticle.slug}`}
                  className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-dark-primary-container hover:underline w-fit"
                >
                  <span>Đọc tiếp</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* 3 Compact Articles */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-sm justify-between">
              {sideArticles.map((art) => (
                <Link
                  key={art.id}
                  href={`/tin-tuc/${art.slug}`}
                  className="group flex-1 p-gutter-sm rounded-md border border-light-outline-variant bg-pure-white hover:border-electric-blue transition-colors flex items-center gap-gutter-md"
                >
                  <div className="relative w-28 h-20 sm:w-32 sm:h-24 rounded overflow-hidden shrink-0 bg-deep-navy">
                    <SmoothImage
                      src={art.image}
                      alt={art.title}
                      fill
                      sizes="128px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                    <div className="flex items-center gap-gutter-xs font-label text-label-sm">
                      <span className="text-dark-primary-container font-semibold uppercase">
                        {art.category}
                      </span>
                      <span className="text-light-on-surface-variant" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-light-on-surface-variant tabular-nums">
                        {art.date}
                      </span>
                    </div>
                    <h3 className="font-body text-title-md font-semibold text-light-on-surface group-hover:text-dark-primary-container transition-colors line-clamp-2">
                      {art.title}
                    </h3>
                  </div>
                  <ChevronRight
                    className="w-5 h-5 text-light-on-surface-variant group-hover:text-dark-primary-container shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Customer Support & Trust */}
      <TrustBar />
    </>
  );
}
