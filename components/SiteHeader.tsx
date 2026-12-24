"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Heart,
  LogOut,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  User,
  Wrench,
  X,
} from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { cn, formatVND, getInitials, getShortName } from "@/lib/utils";
import { useStore } from "./StoreProvider";

type MegaKey = "pc-gaming" | "laptop" | "components" | null;

const POPULAR_QUERIES = [
  { label: "PC Gaming RTX 5060", href: "/san-pham?q=RTX+5060" },
  { label: "ASUS TUF Gaming F16", href: "/san-pham?q=ASUS+TUF" },
  { label: "RTX 5070 Ti", href: "/san-pham?q=5070+Ti" },
  { label: "Samsung 990 EVO", href: "/san-pham?q=990+EVO" },
];

const MEGA_MENUS: Record<
  Exclude<MegaKey, null>,
  {
    title: string;
    columns: { heading: string; links: { label: string; href: string }[] }[];
    cta: { label: string; href: string };
  }
> = {
  "pc-gaming": {
    title: "PC Gaming & Workstation",
    columns: [
      {
        heading: "Theo cấu hình & GPU",
        links: [
          { label: "PC Gaming RTX 5060", href: "/san-pham?q=RTX+5060" },
          { label: "PC Gaming RTX 5070 / 5070 Ti", href: "/san-pham?q=5070" },
          { label: "PC Workstation RTX 5080", href: "/san-pham?q=5080" },
        ],
      },
      {
        heading: "Theo nhu cầu",
        links: [
          { label: "PC Gaming Esports 1080p", href: "/san-pham?category=pc-gaming&usage=gaming" },
          { label: "PC Gaming AAA 2K / 4K", href: "/san-pham?category=pc-gaming&usage=creator" },
          { label: "PC Đồ họa / AI / Render", href: "/san-pham?category=pc-gaming&usage=do-hoa" },
        ],
      },
      {
        heading: "Theo phân khúc giá",
        links: [
          { label: "Dưới 10 triệu", href: "/san-pham?price=under-10" },
          { label: "Từ 10 – 25 triệu", href: "/san-pham?category=pc-gaming&price=10-25" },
          { label: "Từ 25 – 50 triệu", href: "/san-pham?category=pc-gaming&price=25-50" },
        ],
      },
    ],
    cta: { label: "Tự Build PC theo ngân sách", href: "/build-pc" },
  },
  laptop: {
    title: "Laptop Chính Hãng",
    columns: [
      {
        heading: "Theo thương hiệu",
        links: [
          { label: "ASUS TUF & ROG Gaming", href: "/san-pham?category=laptop&brand=ASUS" },
          { label: "ASUS Zenbook Ultrabook", href: "/san-pham?category=laptop&q=Zenbook" },
          { label: "Lenovo ThinkBook Doanh nhân", href: "/san-pham?category=laptop&brand=Lenovo" },
        ],
      },
      {
        heading: "Theo nhu cầu sử dụng",
        links: [
          { label: "Laptop Gaming hiệu năng cao", href: "/san-pham?category=laptop&usage=gaming" },
          { label: "Laptop Văn phòng & Học tập", href: "/san-pham?category=laptop&usage=van-phong" },
          { label: "Laptop OLED Creator", href: "/san-pham?category=laptop&usage=creator" },
        ],
      },
      {
        heading: "Dịch vụ đi kèm",
        links: [
          { label: "Trả góp 0% lãi suất", href: "/huong-dan-mua-hang#installment-section" },
          { label: "Bảo hành chính hãng 24 tháng", href: "/bao-hanh-cua-hang" },
        ],
      },
    ],
    cta: { label: "Xem tất cả Laptop", href: "/san-pham?category=laptop" },
  },
  components: {
    title: "Linh Kiện Máy Tính",
    columns: [
      {
        heading: "Xử lý & Đồ họa",
        links: [
          { label: "CPU AMD Ryzen 9000 (AM5)", href: "/san-pham?category=linh-kien&q=Ryzen" },
          { label: "CPU Intel Core Ultra (LGA 1851)", href: "/san-pham?category=linh-kien&q=Intel" },
          { label: "VGA GeForce RTX 50 Series", href: "/san-pham?category=linh-kien&q=VGA" },
        ],
      },
      {
        heading: "Nền tảng & Lưu trữ",
        links: [
          { label: "Mainboard B760 / B650 / X870", href: "/san-pham?category=linh-kien&q=Mainboard" },
          { label: "RAM DDR5 Corsair", href: "/san-pham?category=linh-kien&q=RAM" },
          { label: "SSD NVMe Samsung 990 EVO", href: "/san-pham?category=linh-kien&q=SSD" },
        ],
      },
      {
        heading: "Nguồn & Vỏ máy",
        links: [
          { label: "Nguồn 80+ Gold ATX 3.1", href: "/san-pham?category=linh-kien&q=Nguồn" },
          { label: "Vỏ Case NZXT H6 Flow", href: "/san-pham?category=linh-kien&q=Case" },
        ],
      },
    ],
    cta: { label: "Kiểm tra tương thích Build PC", href: "/build-pc" },
  },
};

export function SiteHeader() {
  const router = useRouter();
  const { user, logout, cartCount, wishlist, hydrated } = useStore();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<MegaKey>(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.shortSpecs.some((s) => s.toLowerCase().includes(q))
    ).slice(0, 5);
  }, [query]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaOpen(null);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setAccountOpen(false);
        setMegaOpen(null);
        setDrawerOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setDrawerOpen(false);
    router.push(q ? `/san-pham?q=${encodeURIComponent(q)}` : "/san-pham");
  }

  return (
    <>
      {/* Top Utility Bar */}
      <div id="top" className="bg-deep-navy text-dark-on-surface border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin h-9 flex items-center justify-between gap-gutter-md font-body text-label-sm">
          <div className="flex items-center gap-gutter-lg min-w-0">
            <a
              href="tel:19000000"
              className="inline-flex items-center gap-1.5 text-pure-white hover:text-tech-cyan transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-tech-cyan shrink-0" aria-hidden="true" />
              <span>
                Hotline tư vấn: <strong className="tabular-nums">1900 0000</strong>
              </span>
            </a>
            <Link
              href="/bao-hanh-cua-hang"
              className="hidden sm:inline-block text-dark-on-surface-variant hover:text-pure-white transition-colors whitespace-nowrap"
            >
              Chính sách bảo hành
            </Link>
          </div>
          <div className="flex items-center gap-gutter-lg shrink-0">
            <Link
              href="/bao-hanh-cua-hang#stores-section"
              className="hidden md:inline-block text-dark-on-surface-variant hover:text-pure-white transition-colors whitespace-nowrap"
            >
              Hệ thống cửa hàng
            </Link>
            <Link
              href="/tra-cuu-don-hang"
              className="text-dark-on-surface-variant hover:text-pure-white transition-colors whitespace-nowrap"
            >
              Tra cứu đơn hàng
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky Two-Level Header */}
      <header
        ref={headerRef}
        className="sticky top-0 z-50 bg-pure-white border-b border-light-outline-variant shadow-xs"
      >
        {/* Main Header Row */}
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-2.5 lg:py-3 flex flex-wrap lg:flex-nowrap items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue"
            >
              <Image
                src="/icon.png"
                alt="PC Vũ An"
                width={32}
                height={32}
                priority
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-[7px] shrink-0"
              />
              <span className="font-headline text-title-md sm:text-title-lg text-light-on-surface tracking-tight whitespace-nowrap">
                PC VŨ AN
              </span>
            </Link>
          </div>

          {/* Search Bar (full width row on mobile, centered on desktop) */}
          <div
            ref={searchRef}
            className="relative order-3 lg:order-2 w-full lg:flex-1 lg:max-w-2xl"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-stretch w-full h-10 rounded-DEFAULT overflow-hidden"
            >
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                placeholder="Bạn đang tìm sản phẩm nào?"
                aria-label="Tìm kiếm sản phẩm"
                autoComplete="off"
                className="flex-1 min-w-0 h-full pl-3.5 pr-2 bg-light-surface-container-low border border-r-0 border-light-outline rounded-l-DEFAULT text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-electric-blue focus:bg-pure-white transition-colors"
              />
              <button
                type="submit"
                aria-label="Tìm kiếm"
                className="inline-flex items-center justify-center self-stretch h-full px-4 bg-electric-blue text-pure-white rounded-r-DEFAULT hover:bg-dark-primary-container transition-colors shrink-0"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </button>
            </form>

            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 right-0 top-full mt-1.5 bg-pure-white border border-light-outline rounded-md p-gutter-md shadow-xl z-50"
                >
                  <p className="font-body text-label-sm text-light-on-surface-variant uppercase mb-2">
                    {query.trim() ? "Kết quả gợi ý" : "Từ khóa tìm kiếm phổ biến"}
                  </p>

                  {!query.trim() && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {POPULAR_QUERIES.map((pq) => (
                        <Link
                          key={pq.label}
                          href={pq.href}
                          onClick={() => setSearchOpen(false)}
                          className="px-2.5 py-1 rounded bg-light-surface text-light-on-surface font-body text-label-sm hover:bg-light-primary-container transition-colors"
                        >
                          {pq.label}
                        </Link>
                      ))}
                    </div>
                  )}

                  <div className="border-t border-light-outline-variant pt-2 flex flex-col gap-1">
                    {suggestions.length === 0 ? (
                      <p className="py-2 font-body text-body-md text-light-on-surface-variant">
                        Không tìm thấy sản phẩm khớp với &ldquo;{query}&rdquo;.
                      </p>
                    ) : (
                      suggestions.map((p) => (
                        <Link
                          key={p.id}
                          href={`/san-pham/${p.slug}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between gap-3 p-2 rounded hover:bg-light-surface transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Image
                              src={p.image}
                              alt={p.shortName}
                              width={36}
                              height={36}
                              loading="lazy"
                              quality={65}
                              referrerPolicy="no-referrer"
                              className="w-9 h-9 rounded object-contain bg-pure-white border border-light-outline-variant shrink-0"
                            />
                            <span className="font-body text-body-md text-light-on-surface truncate">
                              {p.shortName}
                            </span>
                          </div>
                          <span className="font-body font-semibold text-label-lg text-error tabular-nums shrink-0">
                            {formatVND(p.price)}
                          </span>
                        </Link>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right User Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 order-2 lg:order-3 shrink-0">
            {hydrated && user ? (
              <div ref={accountRef} className="relative">
                {/* Compact mobile avatar */}
                <Link
                  href="/tai-khoan"
                  aria-label={`Tài khoản ${user.name}`}
                  className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-electric-blue text-pure-white font-body text-label-sm font-bold shrink-0"
                >
                  {getInitials(user.name)}
                </Link>

                {/* Desktop avatar + abbreviated name dropdown */}
                <button
                  type="button"
                  aria-expanded={accountOpen}
                  aria-haspopup="menu"
                  onClick={() => setAccountOpen((v) => !v)}
                  className="hidden md:inline-flex items-center gap-2 px-2 py-1.5 rounded-DEFAULT text-light-on-surface hover:bg-light-surface transition-colors whitespace-nowrap"
                >
                  <span className="w-8 h-8 rounded-full bg-electric-blue text-pure-white font-body text-label-sm font-bold flex items-center justify-center shrink-0">
                    {getInitials(user.name)}
                  </span>
                  <span className="font-body text-label-lg max-w-[120px] truncate">
                    {getShortName(user.name)}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-light-on-surface-variant transition-transform duration-150",
                      accountOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {accountOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      className="hidden md:block absolute right-0 top-full mt-1.5 w-60 rounded-md bg-pure-white border border-light-outline shadow-xl py-1.5 z-50"
                    >
                      <div className="px-3.5 py-2.5 border-b border-light-outline-variant flex items-center gap-2.5">
                        <span className="w-9 h-9 rounded-full bg-electric-blue text-pure-white font-body text-label-md font-bold flex items-center justify-center shrink-0">
                          {getInitials(user.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="font-body font-semibold text-label-lg text-light-on-surface truncate">
                            {user.name}
                          </p>
                          <p className="font-body text-[11px] text-light-on-surface-variant truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <Link
                        href="/tai-khoan"
                        role="menuitem"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center gap-2 px-3.5 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface hover:text-electric-blue transition-colors"
                      >
                        <User className="w-4 h-4" aria-hidden="true" />
                        <span>Tài khoản của tôi</span>
                      </Link>
                      <Link
                        href="/tra-cuu-don-hang"
                        role="menuitem"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center gap-2 px-3.5 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface hover:text-electric-blue transition-colors"
                      >
                        <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                        <span>Tra cứu đơn hàng</span>
                      </Link>
                      <div className="my-1 border-t border-light-outline-variant" />
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setAccountOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 px-3.5 py-2 font-body text-body-md text-error hover:bg-error/10 transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" aria-hidden="true" />
                        <span>Đăng xuất</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                href="/dang-nhap"
                className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-DEFAULT text-light-on-surface hover:bg-light-surface transition-colors whitespace-nowrap"
              >
                <User className="w-5 h-5 text-light-on-surface-variant" aria-hidden="true" />
                <span className="font-body text-label-lg">Đăng nhập</span>
              </Link>
            )}
            <Link
              href="/tai-khoan?tab=wishlist"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-DEFAULT text-light-on-surface hover:bg-light-surface transition-colors whitespace-nowrap"
            >
              <Heart className="w-5 h-5 text-light-on-surface-variant" aria-hidden="true" />
              <span className="hidden lg:inline font-body text-label-lg">Yêu thích</span>
              {hydrated && wishlist.length > 0 && (
                <span className="hidden lg:inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-surface-container-high text-light-on-surface font-body text-[11px] font-medium tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              href="/gio-hang"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-DEFAULT bg-light-surface border border-light-outline text-light-on-surface hover:border-electric-blue transition-colors whitespace-nowrap"
            >
              <ShoppingCart className="w-5 h-5 text-dark-primary-container shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline font-body text-label-lg">Giỏ hàng</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-electric-blue text-pure-white font-body text-label-sm tabular-nums">
                {hydrated ? cartCount : 0}
              </span>
            </Link>

            <button
              type="button"
              aria-label="Mở menu điều hướng"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-DEFAULT border border-light-outline text-light-on-surface hover:bg-light-surface transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop Main Navigation Bar */}
        <nav aria-label="Danh mục chính" className="hidden lg:block bg-deep-navy text-dark-on-surface font-body">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex items-center justify-between gap-gutter-sm h-11">
            <div className="flex items-center gap-0.5 xl:gap-1 min-w-0">
              <Link
                href="/"
                className="inline-flex items-center px-2 py-1 font-body text-label-lg text-pure-white hover:text-tech-cyan whitespace-nowrap shrink-0 transition-colors"
              >
                Trang chủ
              </Link>
              <button
                type="button"
                aria-expanded={megaOpen === "pc-gaming"}
                onClick={() => setMegaOpen((v) => (v === "pc-gaming" ? null : "pc-gaming"))}
                className={cn(
                  "inline-flex items-center gap-0.5 px-2 py-1 font-body text-label-lg whitespace-nowrap shrink-0 transition-colors",
                  megaOpen === "pc-gaming"
                    ? "text-tech-cyan"
                    : "text-dark-on-surface-variant hover:text-pure-white"
                )}
              >
                <span>PC Gaming</span>
                <ChevronDown
                  className={cn("w-3.5 h-3.5 shrink-0 transition-transform", megaOpen === "pc-gaming" && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              <Link
                href="/san-pham?category=pc-van-phong"
                className="inline-flex items-center px-2 py-1 font-body text-label-lg text-dark-on-surface-variant hover:text-pure-white whitespace-nowrap shrink-0 transition-colors"
              >
                PC Văn phòng
              </Link>
              <button
                type="button"
                aria-expanded={megaOpen === "laptop"}
                onClick={() => setMegaOpen((v) => (v === "laptop" ? null : "laptop"))}
                className={cn(
                  "inline-flex items-center gap-0.5 px-2 py-1 font-body text-label-lg whitespace-nowrap shrink-0 transition-colors",
                  megaOpen === "laptop"
                    ? "text-tech-cyan"
                    : "text-dark-on-surface-variant hover:text-pure-white"
                )}
              >
                <span>Laptop</span>
                <ChevronDown
                  className={cn("w-3.5 h-3.5 shrink-0 transition-transform", megaOpen === "laptop" && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                aria-expanded={megaOpen === "components"}
                onClick={() => setMegaOpen((v) => (v === "components" ? null : "components"))}
                className={cn(
                  "inline-flex items-center gap-0.5 px-2 py-1 font-body text-label-lg whitespace-nowrap shrink-0 transition-colors",
                  megaOpen === "components"
                    ? "text-tech-cyan"
                    : "text-dark-on-surface-variant hover:text-pure-white"
                )}
              >
                <span>Linh kiện</span>
                <ChevronDown
                  className={cn("w-3.5 h-3.5 shrink-0 transition-transform", megaOpen === "components" && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              <Link
                href="/san-pham?category=man-hinh"
                className="inline-flex items-center px-2 py-1 font-body text-label-lg text-dark-on-surface-variant hover:text-pure-white whitespace-nowrap shrink-0 transition-colors"
              >
                Màn hình
              </Link>
              <Link
                href="/san-pham?category=gaming-gear"
                className="inline-flex items-center px-2 py-1 font-body text-label-lg text-dark-on-surface-variant hover:text-pure-white whitespace-nowrap shrink-0 transition-colors"
              >
                Gaming Gear
              </Link>
              <Link
                href="/san-pham?category=phu-kien"
                className="hidden xl:inline-flex items-center px-2 py-1 font-body text-label-lg text-dark-on-surface-variant hover:text-pure-white whitespace-nowrap shrink-0 transition-colors"
              >
                Phụ kiện
              </Link>
              <Link
                href="/san-pham?sale=1"
                className="inline-flex items-center px-2 py-1 font-body text-label-lg text-tech-cyan hover:text-pure-white whitespace-nowrap shrink-0 transition-colors"
              >
                Khuyến mãi
              </Link>
              <Link
                href="/tin-tuc"
                className="hidden xl:inline-flex items-center px-2 py-1 font-body text-label-lg text-dark-on-surface-variant hover:text-pure-white whitespace-nowrap shrink-0 transition-colors"
              >
                Tin công nghệ
              </Link>
            </div>

            <Link
              href="/build-pc"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-electric-blue text-pure-white font-body font-semibold text-label-lg tracking-wide hover:bg-dark-primary-container whitespace-nowrap shrink-0 transition-colors"
            >
              <Wrench className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>BUILD PC</span>
            </Link>
          </div>
        </nav>

        {/* Interactive Mega Menu Panel */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              className="hidden lg:block absolute left-0 right-0 top-full z-50 bg-pure-white border-b border-light-outline shadow-xl text-light-on-surface font-body"
            >
              <div className="max-w-7xl mx-auto px-page-margin py-gutter-lg font-body">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-light-outline-variant">
                  <h2 className="font-body font-semibold text-title-lg text-light-on-surface">
                    {MEGA_MENUS[megaOpen].title}
                  </h2>
                  <button
                    type="button"
                    aria-label="Đóng menu danh mục"
                    onClick={() => setMegaOpen(null)}
                    className="p-1.5 rounded hover:bg-light-surface text-light-on-surface-variant"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-gutter-lg">
                  {MEGA_MENUS[megaOpen].columns.map((col) => (
                    <div key={col.heading}>
                      <h3 className="font-body font-semibold text-label-lg text-dark-primary-container uppercase tracking-normal mb-2.5">
                        {col.heading}
                      </h3>
                      <ul className="flex flex-col gap-2">
                        {col.links.map((l) => (
                          <li key={l.label}>
                            <Link
                              href={l.href}
                              onClick={() => setMegaOpen(null)}
                              className="font-body text-body-md font-medium text-light-on-surface-variant hover:text-electric-blue transition-colors"
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Tư vấn cấu hình miễn phí · Giao nhanh nội thành 2H TP.HCM &amp; Bình Dương
                  </span>
                  <Link
                    href={MEGA_MENUS[megaOpen].cta.href}
                    onClick={() => setMegaOpen(null)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-DEFAULT bg-electric-blue text-pure-white font-body font-semibold text-label-lg hover:bg-dark-primary-container transition-colors"
                  >
                    {MEGA_MENUS[megaOpen].cta.label}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-deep-navy/60 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Menu di động"
              className="relative ml-auto w-[80%] max-w-[300px] h-full bg-pure-white shadow-2xl flex flex-col overflow-y-auto font-body"
            >
              <div className="flex items-center justify-between px-3.5 py-2.5 bg-deep-navy text-pure-white shrink-0">
                <div className="flex items-center gap-2">
                  <Image
                    src="/icon.png"
                    alt="PC Vũ An"
                    width={24}
                    height={24}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-md"
                  />
                  <span className="font-headline text-[15px] tracking-tight">PC VŨ AN</span>
                </div>
                <button
                  type="button"
                  aria-label="Đóng menu"
                  onClick={() => setDrawerOpen(false)}
                  className="p-1 rounded hover:bg-dark-surface-container text-pure-white"
                >
                  <X className="w-4.5 h-4.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 p-2.5 flex flex-col font-body">
                <nav aria-label="Danh mục di động" className="flex flex-col gap-0.5">
                  {[
                    { label: "Trang chủ", href: "/" },
                    { label: "Tất cả sản phẩm", href: "/san-pham" },
                    { label: "PC Gaming & Workstation", href: "/san-pham?category=pc-gaming" },
                    { label: "PC Văn phòng", href: "/san-pham?category=pc-van-phong" },
                    { label: "Laptop chính hãng", href: "/san-pham?category=laptop" },
                    { label: "Linh kiện máy tính", href: "/san-pham?category=linh-kien" },
                    { label: "Màn hình Gaming / Đồ họa", href: "/san-pham?category=man-hinh" },
                    { label: "Gaming Gear & Phụ kiện", href: "/san-pham?category=gaming-gear" },
                    { label: "Khuyến mãi Hot Sale", href: "/san-pham?sale=1" },
                    { label: "Tin tức công nghệ", href: "/tin-tuc" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setDrawerOpen(false)}
                      className="px-2.5 py-1.5 rounded-DEFAULT text-[13.5px] leading-5 font-medium text-light-on-surface hover:bg-light-surface hover:text-electric-blue transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <div className="my-2 border-t border-light-outline-variant" />

                <Link
                  href="/build-pc"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-DEFAULT bg-electric-blue text-pure-white font-body font-semibold text-[13px] leading-none hover:bg-dark-primary-container transition-colors"
                >
                  <Wrench className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>BUILD PC NGAY</span>
                </Link>

                <div className="mt-2 pt-2 border-t border-light-outline-variant flex flex-col gap-2">
                  {hydrated && user ? (
                    <div className="px-2.5 py-2 rounded-DEFAULT bg-light-surface border border-light-outline-variant flex items-center justify-between gap-2">
                      <Link
                        href="/tai-khoan"
                        onClick={() => setDrawerOpen(false)}
                        className="flex items-center gap-2 min-w-0"
                      >
                        <span className="w-8 h-8 rounded-full bg-electric-blue text-pure-white font-body text-[12px] font-bold flex items-center justify-center shrink-0">
                          {getInitials(user.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="font-body font-semibold text-[13px] leading-tight text-light-on-surface truncate">
                            {getShortName(user.name)}
                          </p>
                          <p className="font-body text-[11px] leading-tight text-light-on-surface-variant truncate">
                            {user.tier}
                          </p>
                        </div>
                      </Link>
                      <button
                        type="button"
                        aria-label="Đăng xuất"
                        onClick={() => {
                          logout();
                          setDrawerOpen(false);
                        }}
                        className="p-1.5 rounded text-error hover:bg-error/10 shrink-0"
                      >
                        <LogOut className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <Link
                      href="/dang-nhap"
                      onClick={() => setDrawerOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-DEFAULT border border-electric-blue text-electric-blue font-body font-semibold text-[13px] leading-none hover:bg-light-primary-container/25 transition-colors"
                    >
                      <User className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Đăng nhập / Đăng ký</span>
                    </Link>
                  )}

                  <div className="grid grid-cols-2 gap-1">
                    {[
                      { label: "Tài khoản & Đơn", href: "/tai-khoan" },
                      { label: "Tra cứu đơn", href: "/tra-cuu-don-hang" },
                      { label: "Trả góp 0%", href: "/huong-dan-mua-hang" },
                      { label: "Bảo hành & CH", href: "/bao-hanh-cua-hang" },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setDrawerOpen(false)}
                        className="px-2 py-1.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-center text-[12px] leading-4 font-medium text-light-on-surface-variant hover:border-electric-blue hover:text-electric-blue transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
