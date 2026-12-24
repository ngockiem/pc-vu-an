"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  PRODUCTS,
  type ProductCategory,
  type UsageTag,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { CustomSelect } from "./CustomSelect";
import { ProductCard } from "./ProductCard";
import { SmoothImage } from "./SmoothImage";

const CATEGORY_TABS: { key: "all" | ProductCategory; label: string }[] = [
  { key: "all", label: "Tất cả" },
  { key: "pc-gaming", label: "PC Gaming" },
  { key: "pc-van-phong", label: "PC Văn phòng" },
  { key: "laptop", label: "Laptop" },
  { key: "linh-kien", label: "Linh kiện" },
  { key: "man-hinh", label: "Màn hình" },
  { key: "gaming-gear", label: "Gaming Gear" },
  { key: "phu-kien", label: "Phụ kiện" },
];

const PRICE_RANGES = [
  { key: "all", label: "Tất cả mức giá" },
  { key: "under-10", label: "Dưới 10 triệu" },
  { key: "10-25", label: "10 – 25 triệu" },
  { key: "25-50", label: "25 – 50 triệu" },
  { key: "over-50", label: "Trên 50 triệu" },
];

const USAGE_OPTIONS: { key: UsageTag; label: string }[] = [
  { key: "gaming", label: "Gaming" },
  { key: "van-phong", label: "Văn phòng" },
  { key: "do-hoa", label: "Đồ họa / Render" },
  { key: "creator", label: "Creator / AI" },
  { key: "hoc-tap", label: "Học tập" },
];

const SORT_OPTIONS = [
  { value: "featured", label: "Nổi bật" },
  { value: "price-asc", label: "Giá tăng dần" },
  { value: "price-desc", label: "Giá giảm dần" },
  { value: "discount", label: "Giảm nhiều" },
  { value: "rating", label: "Đánh giá cao" },
];

const PAGE_SIZE = 12;

export function CatalogClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const paramCat = searchParams.get("category") || "all";
  const paramQuery = searchParams.get("q") || "";
  const paramBrand = searchParams.get("brand") || "";
  const paramPrice = searchParams.get("price") || "all";
  const paramUsage = searchParams.get("usage") || "";
  const paramSale = searchParams.get("sale") === "1";

  const validCategory = CATEGORY_TABS.some((c) => c.key === paramCat)
    ? (paramCat as "all" | ProductCategory)
    : "all";
  const validUsage = USAGE_OPTIONS.some((u) => u.key === paramUsage)
    ? ([paramUsage as UsageTag] as UsageTag[])
    : [];
  const validPrice = PRICE_RANGES.some((r) => r.key === paramPrice) ? paramPrice : "all";

  const [category, setCategory] = useState<"all" | ProductCategory>(validCategory);
  const [queryText, setQueryText] = useState(paramQuery);
  const [priceRange, setPriceRange] = useState(validPrice);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    paramBrand ? paramBrand.split(",").filter(Boolean) : []
  );
  const [selectedUsage, setSelectedUsage] = useState<UsageTag[]>(validUsage);
  const [saleOnly, setSaleOnly] = useState(paramSale);
  const [sortBy, setSortBy] = useState("featured");
  const [page, setPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync filters automatically whenever URL query params change (e.g. clicking nav / mega-menu links)
  const searchKey = searchParams.toString();
  useEffect(() => {
    const params = new URLSearchParams(searchKey);
    const nextCat = params.get("category") || "all";
    const nextQuery = params.get("q") || "";
    const nextBrand = params.get("brand") || "";
    const nextPrice = params.get("price") || "all";
    const nextUsage = params.get("usage") || "";
    const nextSale = params.get("sale") === "1";

    setCategory(
      CATEGORY_TABS.some((c) => c.key === nextCat)
        ? (nextCat as "all" | ProductCategory)
        : "all"
    );
    setQueryText(nextQuery);
    setPriceRange(PRICE_RANGES.some((r) => r.key === nextPrice) ? nextPrice : "all");
    setSelectedBrands(nextBrand ? nextBrand.split(",").filter(Boolean) : []);
    setSelectedUsage(
      USAGE_OPTIONS.some((u) => u.key === nextUsage) ? [nextUsage as UsageTag] : []
    );
    setSaleOnly(nextSale);
    setPage(1);
  }, [searchKey]);

  const allBrands = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort(),
    []
  );

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (selectedUsage.length > 0 && !selectedUsage.some((u) => p.usage.includes(u))) {
        return false;
      }
      if (saleOnly && !(p.oldPrice && p.oldPrice > p.price)) return false;
      if (priceRange === "under-10" && p.price >= 10000000) return false;
      if (priceRange === "10-25" && (p.price < 10000000 || p.price > 25000000)) return false;
      if (priceRange === "25-50" && (p.price < 25000000 || p.price > 50000000)) return false;
      if (priceRange === "over-50" && p.price <= 50000000) return false;
      if (priceRange === "15-30" && (p.price < 15000000 || p.price > 30000000)) return false;
      if (priceRange === "over-30" && p.price <= 30000000) return false;
      if (q) {
        const specsText = p.specs.map((s) => `${s.label} ${s.value}`).join(" ");
        const hay = `${p.name} ${p.brand} ${p.sku} ${p.categoryLabel} ${p.shortSpecs.join(" ")} ${specsText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === "discount") {
      sorted.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
    } else if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [category, selectedBrands, selectedUsage, saleOnly, priceRange, queryText, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function resetAll() {
    setCategory("all");
    setQueryText("");
    setPriceRange("all");
    setSelectedBrands([]);
    setSelectedUsage([]);
    setSaleOnly(false);
    setSortBy("featured");
    setPage(1);
    router.replace("/san-pham", { scroll: false });
  }

  function selectCategoryTab(nextCat: "all" | ProductCategory) {
    setCategory(nextCat);
    setQueryText("");
    setPriceRange("all");
    setSelectedBrands([]);
    setSelectedUsage([]);
    setSaleOnly(false);
    setPage(1);
    router.replace(nextCat === "all" ? "/san-pham" : `/san-pham?category=${nextCat}`, {
      scroll: false,
    });
  }

  function toggleBrand(brand: string) {
    setPage(1);
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  }

  function toggleUsage(tag: UsageTag) {
    setPage(1);
    setSelectedUsage((prev) =>
      prev.includes(tag) ? prev.filter((u) => u !== tag) : [...prev, tag]
    );
  }

  const filterPanelContent = (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 className="inline-flex items-center gap-2 font-headline text-title-md text-light-on-surface">
          <SlidersHorizontal className="w-4 h-4 text-electric-blue" aria-hidden="true" />
          <span>Bộ lọc tìm kiếm</span>
        </h2>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1 font-label text-label-sm text-electric-blue hover:underline"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Đặt lại
        </button>
      </div>

      {/* Price */}
      <div className="border-t border-light-outline-variant pt-4">
        <h3 className="font-headline text-label-lg text-light-on-surface mb-2.5">Khoảng giá</h3>
        <div className="flex flex-col gap-2">
          {PRICE_RANGES.map((r) => (
            <label key={r.key} className="inline-flex items-center gap-2 cursor-pointer font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface">
              <input
                type="radio"
                name="price-range"
                checked={priceRange === r.key}
                onChange={() => {
                  setPriceRange(r.key);
                  setPage(1);
                }}
                className="accent-electric-blue"
              />
              <span>{r.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div className="border-t border-light-outline-variant pt-4">
        <h3 className="font-headline text-label-lg text-light-on-surface mb-2.5">Thương hiệu</h3>
        <div className="grid grid-cols-2 gap-2">
          {allBrands.map((brand) => (
            <label key={brand} className="inline-flex items-center gap-2 cursor-pointer font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="accent-electric-blue rounded"
              />
              <span className="truncate">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Usage */}
      <div className="border-t border-light-outline-variant pt-4">
        <h3 className="font-headline text-label-lg text-light-on-surface mb-2.5">Nhu cầu sử dụng</h3>
        <div className="flex flex-wrap gap-1.5">
          {USAGE_OPTIONS.map((u) => {
            const active = selectedUsage.includes(u.key);
            return (
              <button
                key={u.key}
                type="button"
                onClick={() => toggleUsage(u.key)}
                className={cn(
                  "px-2.5 py-1 rounded border font-body text-label-sm transition-colors",
                  active
                    ? "bg-electric-blue text-pure-white border-electric-blue"
                    : "bg-light-surface text-light-on-surface-variant border-light-outline hover:border-electric-blue"
                )}
              >
                {u.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Promo */}
      <div className="border-t border-light-outline-variant pt-4">
        <h3 className="font-headline text-label-lg text-light-on-surface mb-2.5">Ưu đãi</h3>
        <label className="inline-flex items-center gap-2 cursor-pointer font-body text-body-md text-light-on-surface">
          <input
            type="checkbox"
            checked={saleOnly}
            onChange={(e) => {
              setSaleOnly(e.target.checked);
              setPage(1);
            }}
            className="accent-electric-blue rounded"
          />
          <span>Chỉ hiện sản phẩm đang giảm giá</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-lg">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 font-body text-label-md text-light-on-surface-variant flex items-center gap-2">
        <Link href="/" className="hover:text-electric-blue">
          Trang chủ
        </Link>
        <span>/</span>
        <span className="text-light-on-surface font-medium">Danh mục sản phẩm</span>
      </nav>

      {/* Banner Header */}
      <div className="relative rounded-lg overflow-hidden bg-deep-navy text-pure-white border border-dark-outline mb-gutter-md">
        <SmoothImage
          src="/images/hero_banner_pc_components_showcase.webp"
          alt="Sản phẩm máy tính và linh kiện chính hãng tại PC Vũ An"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-right opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/75 to-deep-navy/25 sm:bg-gradient-to-r sm:from-deep-navy sm:via-deep-navy/90 sm:to-deep-navy/35"
        />
        <div className="relative z-10 p-5 sm:p-gutter-lg lg:p-gutter-xl flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col items-start gap-2 max-w-2xl">
            <span className="border-l-2 border-tech-cyan pl-gutter-sm font-label text-label-sm sm:text-label-md tracking-wider uppercase text-tech-cyan">
              Kho hàng chính hãng · Bảo hành 36 tháng
            </span>
            <h1 className="font-headline text-[24px] sm:text-headline-md lg:text-headline-lg text-pure-white leading-snug tracking-tight">
              {queryText ? (
                <>
                  KẾT QUẢ: <span className="text-tech-cyan">&ldquo;{queryText.toUpperCase()}&rdquo;</span>
                </>
              ) : saleOnly ? (
                <>
                  KHUYẾN MÃI &amp; <span className="text-tech-cyan">ƯU ĐÃI NỔI BẬT</span>
                </>
              ) : category !== "all" ? (
                <>
                  {CATEGORY_TABS.find((t) => t.key === category)?.label.toUpperCase() || "DANH MỤC"}{" "}
                  <span className="text-tech-cyan">CHÍNH HÃNG</span>
                </>
              ) : (
                <>
                  DANH MỤC <span className="text-tech-cyan">SẢN PHẨM</span>
                </>
              )}
            </h1>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Lựa chọn đầy đủ PC lắp sẵn, Laptop, Linh kiện phần cứng, Màn hình và Gaming Gear chính hãng. Hỗ trợ trả góp 0% và giao nhanh 2H.
            </p>
          </div>
          <Link
            href="/build-pc"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container transition-colors shrink-0 w-fit"
          >
            Tự Build Cấu Hình
          </Link>
        </div>
      </div>

      {/* Category Quick Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-gutter-md">
        {CATEGORY_TABS.map((tab) => {
          const active = category === tab.key && !queryText && !saleOnly;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => selectCategoryTab(tab.key)}
              className={cn(
                "px-3.5 py-2 rounded-DEFAULT border font-body text-label-lg whitespace-nowrap transition-colors shrink-0",
                active
                  ? "bg-electric-blue text-pure-white border-electric-blue"
                  : "bg-pure-white text-light-on-surface border-light-outline hover:border-electric-blue"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 p-gutter-md rounded-md bg-pure-white border border-light-outline-variant">
            {filterPanelContent}
          </div>
        </aside>

        {/* Product Area */}
        <div className="lg:col-span-9 flex flex-col gap-gutter-md">
          {/* Sort & Result Count Bar */}
          <div className="bg-pure-white border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-outline bg-light-surface text-light-on-surface font-body text-label-md"
              >
                <SlidersHorizontal className="w-4 h-4 text-electric-blue" aria-hidden="true" />
                <span>Bộ lọc</span>
              </button>
              <p className="font-body text-body-md text-light-on-surface">
                Hiển thị{" "}
                <strong className="font-headline text-dark-primary-container tabular-nums">
                  {filtered.length}
                </strong>{" "}
                sản phẩm chính hãng
              </p>
            </div>

            {/* Desktop sort buttons matching template */}
            <div className="hidden sm:flex flex-wrap items-center gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant mr-1">
                Sắp xếp:
              </span>
              {SORT_OPTIONS.slice(0, 4).map((opt) => {
                const active = sortBy === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSortBy(opt.value)}
                    className={cn(
                      "px-gutter-sm py-gutter-xs rounded font-label text-label-md transition-colors whitespace-nowrap",
                      active
                        ? "bg-electric-blue text-pure-white"
                        : "bg-light-surface text-light-on-surface hover:bg-light-primary-container"
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Mobile CustomSelect */}
            <div className="sm:hidden w-full">
              <CustomSelect
                value={sortBy}
                onChange={setSortBy}
                options={SORT_OPTIONS}
                ariaLabel="Sắp xếp sản phẩm"
                className="w-full"
              />
            </div>
          </div>

          {paginated.length === 0 ? (
            <div className="p-10 rounded-md bg-pure-white border border-light-outline-variant text-center flex flex-col items-center gap-3">
              <p className="font-headline text-title-lg text-light-on-surface">
                Không tìm thấy sản phẩm phù hợp
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Hãy thử xóa bớt bộ lọc hoặc chọn danh mục khác.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="px-4 py-2 rounded-DEFAULT bg-electric-blue text-pure-white font-body text-label-lg"
              >
                Đặt lại bộ lọc
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-gutter-md">
              {paginated.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pt-2 flex items-center justify-center gap-2">
              <button
                type="button"
                aria-label="Trang trước"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="w-9 h-9 rounded-DEFAULT border border-light-outline bg-pure-white flex items-center justify-center disabled:opacity-40 hover:border-electric-blue"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={cn(
                    "w-9 h-9 rounded-DEFAULT border font-label text-label-md tabular-nums transition-colors",
                    num === safePage
                      ? "bg-electric-blue text-pure-white border-electric-blue"
                      : "bg-pure-white text-light-on-surface border-light-outline hover:border-electric-blue"
                  )}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                aria-label="Trang sau"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="w-9 h-9 rounded-DEFAULT border border-light-outline bg-pure-white flex items-center justify-center disabled:opacity-40 hover:border-electric-blue"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="absolute inset-0 bg-deep-navy/60"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 bottom-0 w-[86%] max-w-sm bg-pure-white p-5 overflow-y-auto shadow-2xl flex flex-col gap-4"
            >
              <div className="flex items-center justify-between pb-2 border-b border-light-outline-variant">
                <span className="font-headline text-title-lg text-light-on-surface">Bộ lọc</span>
                <button
                  type="button"
                  aria-label="Đóng bộ lọc"
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1.5 rounded hover:bg-light-surface"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              {filterPanelContent}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="mt-auto w-full py-2.5 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg"
              >
                Áp dụng ({filtered.length} sản phẩm)
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
