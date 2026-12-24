"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CheckCircle2,
  Gift,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Wrench,
} from "lucide-react";
import { SHOWROOMS, type Product } from "@/lib/data";
import { calcDiscountPercent, cn, formatVND } from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { SmoothImage } from "./SmoothImage";
import { useStore } from "./StoreProvider";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWished = wishlist.includes(product.id);

  const [activeImg, setActiveImg] = useState(0);
  const [selectedRam, setSelectedRam] = useState(product.ramSsdOptions?.[0]?.id ?? "");
  const [selectedWarranty, setSelectedWarranty] = useState(
    product.warrantyOptions?.[0]?.id ?? ""
  );
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "reviews">("desc");

  const ramOption = product.ramSsdOptions?.find((o) => o.id === selectedRam);
  const warOption = product.warrantyOptions?.find((o) => o.id === selectedWarranty);
  const finalPrice =
    product.price + (ramOption?.deltaPrice ?? 0) + (warOption?.deltaPrice ?? 0);
  const finalOldPrice = product.oldPrice
    ? product.oldPrice + (ramOption?.deltaPrice ?? 0) + (warOption?.deltaPrice ?? 0)
    : undefined;
  const discount = calcDiscountPercent(finalPrice, finalOldPrice);

  function variantText() {
    const parts = [ramOption?.label, warOption?.label].filter(Boolean);
    return parts.length > 0 ? parts.join(" · ") : undefined;
  }

  function handleAddToCart() {
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        name: product.shortName,
        image: product.image,
        price: finalPrice,
        variantLabel: variantText(),
      },
      qty
    );
  }

  function handleBuyNow() {
    handleAddToCart();
    router.push("/gio-hang");
  }

  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const reviews = product.reviews ?? [];
  const reviewCount = reviews.length;
  const avgRating =
    reviewCount > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
      : 0;

  function openTab(tab: "desc" | "specs" | "reviews") {
    setActiveTab(tab);
    const el = document.getElementById("product-details-tabs");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-lg">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 font-body text-label-md text-light-on-surface-variant flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-electric-blue">
          Trang chủ
        </Link>
        <span>/</span>
        <Link href={`/san-pham?category=${product.category}`} className="hover:text-electric-blue">
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-light-on-surface font-medium truncate max-w-[260px] sm:max-w-md">
          {product.shortName}
        </span>
      </nav>

      {/* Product Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg bg-pure-white border border-light-outline-variant rounded-md p-4 sm:p-gutter-lg">
        {/* Left: Gallery */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          <div className="relative aspect-[4/3] w-full rounded-md bg-pure-white border border-light-outline-variant overflow-hidden">
            <SmoothImage
              src={gallery[activeImg] || product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className={cn(
                product.imageFit === "contain" ? "object-contain p-4" : "object-cover"
              )}
            />
            {discount > 0 && (
              <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-error text-on-error font-label text-label-sm tabular-nums">
                -{discount}%
              </span>
            )}
            <button
              type="button"
              aria-label={isWished ? "Bỏ yêu thích" : "Thêm yêu thích"}
              onClick={() => toggleWishlist(product.id)}
              className={cn(
                "absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center border transition-colors",
                isWished
                  ? "bg-error/10 border-error/30 text-error"
                  : "bg-pure-white/95 border-light-outline text-light-on-surface-variant hover:text-error"
              )}
            >
              <Heart className={cn("w-4 h-4", isWished && "fill-current")} aria-hidden="true" />
            </button>
          </div>

          {gallery.length > 1 && (
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
              {gallery.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImg(idx)}
                  aria-label={`Xem ảnh ${idx + 1}`}
                  className={cn(
                    "relative aspect-square rounded border overflow-hidden bg-pure-white transition-colors",
                    idx === activeImg
                      ? "border-2 border-electric-blue"
                      : "border-light-outline-variant hover:border-electric-blue/60"
                  )}
                >
                  <SmoothImage
                    src={src}
                    alt={`${product.shortName} - góc ${idx + 1}`}
                    fill
                    sizes="90px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <div className="flex items-center gap-2 p-2.5 rounded bg-light-surface text-body-md">
              <ShieldCheck className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
              <span className="font-body text-label-md text-light-on-surface">{product.warranty}</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded bg-light-surface text-body-md">
              <Truck className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
              <span className="font-body text-label-md text-light-on-surface">
                Giao nhanh 2H TP.HCM &amp; Bình Dương
              </span>
            </div>
          </div>
        </div>

        {/* Right: Buy Box */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 text-label-sm font-label">
            <span className="px-2 py-0.5 rounded bg-light-primary-container text-dark-primary-container font-semibold">
              {product.brand}
            </span>
            <span className="text-light-on-surface-variant">SKU: {product.sku}</span>
            <span className="inline-flex items-center gap-1 text-success font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              {product.stockStatus}
            </span>
          </div>

          <h1 className="font-headline text-[22px] sm:text-headline-md text-light-on-surface leading-snug">
            {product.name}
          </h1>

          <div className="flex flex-wrap items-center gap-2.5 text-label-md font-label text-light-on-surface-variant">
            <button
              type="button"
              onClick={() => openTab("reviews")}
              className="inline-flex items-center gap-1.5 hover:text-electric-blue transition-colors"
            >
              <Star
                className={cn(
                  "w-4 h-4",
                  reviewCount > 0
                    ? "text-warning fill-warning"
                    : "text-light-outline"
                )}
                aria-hidden="true"
              />
              {reviewCount > 0 ? (
                <span className="text-light-on-surface font-semibold tabular-nums">
                  {avgRating.toFixed(1)}
                </span>
              ) : null}
              <span className="tabular-nums">({reviewCount} đánh giá)</span>
            </button>
            <span>•</span>
            <span className="tabular-nums">Đã bán {product.soldCount}</span>
          </div>

          {/* Price Box */}
          <div className="p-4 rounded-md bg-light-surface border border-light-outline-variant">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-headline text-[28px] sm:text-[32px] text-error tabular-nums leading-none">
                {formatVND(finalPrice)}
              </span>
              {finalOldPrice && finalOldPrice > finalPrice && (
                <span className="font-body text-title-md text-light-on-surface-variant line-through tabular-nums">
                  {formatVND(finalOldPrice)}
                </span>
              )}
              {discount > 0 && (
                <span className="px-2 py-0.5 rounded bg-error/10 text-error font-label text-label-sm font-semibold">
                  Tiết kiệm {discount}%
                </span>
              )}
            </div>
            <p className="mt-1.5 font-body text-label-md text-light-on-surface-variant">
              Hỗ trợ trả góp 0% lãi suất chỉ từ{" "}
              <strong className="text-electric-blue tabular-nums">
                {formatVND(Math.round(finalPrice / 12))}/tháng
              </strong>{" "}
              qua thẻ tín dụng. Giá đã bao gồm VAT.
            </p>
          </div>

          {/* Variants */}
          {product.ramSsdOptions && product.ramSsdOptions.length > 0 && (
            <div>
              <p className="font-headline text-label-lg text-light-on-surface mb-2">
                Tùy chọn cấu hình RAM / SSD
              </p>
              <div className="flex flex-wrap gap-2">
                {product.ramSsdOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedRam(opt.id)}
                    className={cn(
                      "px-3 py-2 rounded-DEFAULT border font-body text-label-md transition-colors",
                      selectedRam === opt.id
                        ? "border-electric-blue bg-light-primary-container/40 text-dark-primary-container font-semibold"
                        : "border-light-outline bg-pure-white text-light-on-surface hover:border-electric-blue"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.warrantyOptions && product.warrantyOptions.length > 0 && (
            <div>
              <p className="font-headline text-label-lg text-light-on-surface mb-2">
                Gói bảo hành mở rộng
              </p>
              <div className="flex flex-wrap gap-2">
                {product.warrantyOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedWarranty(opt.id)}
                    className={cn(
                      "px-3 py-2 rounded-DEFAULT border font-body text-label-md transition-colors",
                      selectedWarranty === opt.id
                        ? "border-electric-blue bg-light-primary-container/40 text-dark-primary-container font-semibold"
                        : "border-light-outline bg-pure-white text-light-on-surface hover:border-electric-blue"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Gifts */}
          {product.gifts.length > 0 && (
            <div className="p-3.5 rounded-md bg-light-primary-container/30 border border-electric-blue/25">
              <p className="inline-flex items-center gap-1.5 font-headline text-label-lg text-dark-primary-container mb-2">
                <Gift className="w-4 h-4 text-electric-blue" aria-hidden="true" />
                <span>Quà tặng &amp; Ưu đãi kèm theo</span>
              </p>
              <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface">
                {product.gifts.map((g) => (
                  <li key={g} className="inline-flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <span className="sm:hidden font-body text-label-md text-light-on-surface-variant">
                Số lượng:
              </span>
              <div className="inline-flex items-center rounded-DEFAULT border border-light-outline bg-pure-white">
                <button
                  type="button"
                  aria-label="Giảm số lượng"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-11 h-11 flex items-center justify-center hover:bg-light-surface transition-colors"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="w-12 text-center font-headline text-title-md tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Tăng số lượng"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-11 h-11 flex items-center justify-center hover:bg-light-surface transition-colors"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full sm:w-auto sm:flex-1 sm:min-w-[180px] h-11 px-5 rounded bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container transition-colors whitespace-nowrap"
            >
              MUA NGAY · GIAO NHANH 2H
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-4 rounded border border-electric-blue text-electric-blue font-headline text-label-lg hover:bg-light-primary-container/30 transition-colors whitespace-nowrap"
            >
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              <span>Thêm vào giỏ</span>
            </button>
          </div>

          <Link
            href="/build-pc"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-fit px-4 py-2 rounded border border-light-outline bg-light-surface text-light-on-surface font-body text-label-lg hover:border-electric-blue hover:text-dark-primary-container transition-colors"
          >
            <Wrench className="w-4 h-4 text-electric-blue" aria-hidden="true" />
            <span>Tùy chỉnh cấu hình này</span>
          </Link>
        </div>
      </div>

      {/* Tabbed Details + Summary Sidebar */}
      <div
        id="product-details-tabs"
        className="mt-gutter-lg scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg"
      >
        <div className="lg:col-span-8 bg-pure-white border border-light-outline-variant rounded-md overflow-hidden">
          <div
            role="tablist"
            aria-label="Thông tin chi tiết sản phẩm"
            className="grid grid-cols-3 sm:flex border-b border-light-outline-variant"
          >
            {[
              { key: "desc" as const, shortLabel: "Mô tả", label: "Mô tả chi tiết" },
              { key: "specs" as const, shortLabel: "Thông số", label: "Thông số kỹ thuật" },
              {
                key: "reviews" as const,
                shortLabel: `Đánh giá (${reviewCount})`,
                label: `Đánh giá (${reviewCount})`,
              },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={activeTab === t.key}
                onClick={() => setActiveTab(t.key)}
                className={cn(
                  "min-h-[48px] px-2 sm:px-5 py-3 flex items-center justify-center text-center font-headline text-[13px] sm:text-label-lg border-b-2 transition-colors whitespace-nowrap",
                  activeTab === t.key
                    ? "border-electric-blue text-electric-blue bg-light-primary-container/20"
                    : "border-transparent text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface/60"
                )}
              >
                <span className="sm:hidden">{t.shortLabel}</span>
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-gutter-lg">
            {activeTab === "desc" && (
              <div className="flex flex-col gap-5">
                <p className="font-body text-body-lg text-light-on-surface leading-relaxed">
                  {product.description.lead}
                </p>
                {product.description.highlights.map((h) => (
                  <div key={h.title} className="flex flex-col gap-2.5">
                    <h2 className="font-headline text-title-lg text-light-on-surface">{h.title}</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                      {h.body}
                    </p>
                    {h.image && (
                      <div className="relative aspect-video w-full rounded-md overflow-hidden border border-light-outline-variant">
                        <SmoothImage
                          src={h.image}
                          alt={h.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === "specs" && (
              <div>
                <h2 className="font-headline text-title-lg text-light-on-surface mb-4">
                  Bảng thông số kỹ thuật chi tiết
                </h2>
                <dl className="rounded-md border border-light-outline-variant overflow-hidden divide-y divide-light-outline-variant/70">
                  {product.specs.map((s, idx) => (
                    <div
                      key={s.label}
                      className={cn(
                        "grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-4 py-3.5",
                        idx % 2 === 0 ? "bg-light-surface-container-low" : "bg-pure-white"
                      )}
                    >
                      <dt className="sm:col-span-4 font-label sm:font-headline text-[12px] sm:text-label-lg font-medium sm:font-semibold text-light-on-surface-variant sm:text-light-on-surface leading-snug">
                        {s.label}
                      </dt>
                      <dd className="sm:col-span-8 font-body text-[14px] sm:text-body-md font-medium sm:font-normal text-light-on-surface leading-relaxed break-words">
                        {s.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="flex flex-col gap-4">
                {reviewCount === 0 ? (
                  <div className="py-8 px-4 rounded-md bg-light-surface-container-low border border-light-outline-variant text-center">
                    <Star
                      className="w-7 h-7 text-light-outline mx-auto mb-2"
                      aria-hidden="true"
                    />
                    <p className="font-headline text-title-md text-light-on-surface">
                      Chưa có đánh giá nào (0)
                    </p>
                    <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
                      Sản phẩm đang được cập nhật thêm nhận xét thực tế từ khách hàng đã mua.
                    </p>
                  </div>
                ) : (
                  reviews.map((r) => (
                    <div
                      key={`${r.author}-${r.date}`}
                      className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="font-headline text-title-md text-light-on-surface">
                          {r.author}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          {r.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-0.5 mb-2">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 text-warning fill-warning"
                            aria-hidden="true"
                          />
                        ))}
                        {r.verified && (
                          <span className="ml-2 font-label text-[11px] text-success font-semibold">
                            Đã mua tại PC Vũ An
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                        {r.comment}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar: Quick Specs & Showrooms */}
        <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
          <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant">
            <h2 className="font-headline text-title-md text-light-on-surface mb-3 pb-2.5 border-b border-light-outline-variant">
              Cấu hình tóm tắt
            </h2>
            <dl className="divide-y divide-light-outline-variant/60">
              {product.specs.slice(0, 5).map((s) => (
                <div key={s.label} className="py-2.5 first:pt-0 last:pb-0">
                  <dt className="font-label text-[12px] text-light-on-surface-variant leading-snug mb-0.5">
                    {s.label}
                  </dt>
                  <dd className="font-body text-[14px] font-medium text-light-on-surface leading-snug break-words">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
            {product.specs.length > 5 && (
              <button
                type="button"
                onClick={() => openTab("specs")}
                className="mt-4 w-full py-2 px-3 rounded border border-light-outline text-electric-blue font-body text-label-md font-medium hover:border-electric-blue hover:bg-light-primary-container/20 transition-colors"
              >
                Xem đầy đủ {product.specs.length} thông số
              </button>
            )}
          </div>

          <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant">
            <h2 className="inline-flex items-center gap-2 font-headline text-title-md text-light-on-surface mb-3">
              <MapPin className="w-4 h-4 text-electric-blue" aria-hidden="true" />
              <span>Showroom có sẵn hàng</span>
            </h2>
            <div className="flex flex-col gap-3">
              {SHOWROOMS.map((st) => (
                <div key={st.id} className="p-3 rounded bg-light-surface text-body-md">
                  <p className="font-headline text-label-lg text-light-on-surface">{st.city}</p>
                  <p className="font-body text-label-sm text-light-on-surface-variant mt-0.5">
                    {st.address}
                  </p>
                  <p className="font-label text-[11px] text-success font-semibold mt-1">
                    {st.hours}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Related Products */}
      <section className="mt-section-sm">
        <h2 className="font-headline text-[20px] sm:text-headline-md text-light-on-surface uppercase tracking-tight mb-gutter-md">
          Sản phẩm tương tự
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-gutter-md">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
