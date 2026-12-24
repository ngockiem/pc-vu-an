"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronUp } from "lucide-react";

export function SiteFooter() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 360);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer id="footer" className="bg-deep-navy text-dark-on-surface pt-section-sm pb-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-dark-outline-variant">
            {/* Brand Info */}
            <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
              <Link href="/" className="flex items-center gap-gutter-sm w-fit">
                <Image
                  src="/icon.png"
                  alt="PC Vũ An"
                  width={32}
                  height={32}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-[7px]"
                />
                <span className="font-headline text-title-lg text-pure-white">PC VŨ AN</span>
              </Link>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Hệ thống bán lẻ máy tính để bàn, PC Gaming, Laptop, linh kiện chính hãng và phụ kiện công nghệ.
              </p>
              <p className="font-body text-body-md text-pure-white pt-1">
                Hotline: <strong className="text-tech-cyan tabular-nums">1900 0000</strong> (08:30 – 21:00)
              </p>
              <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
                Trụ sở TP.HCM: 128 Lý Thường Kiệt, Phường Diên Hồng, TP. Hồ Chí Minh
                <br />
                Trụ sở Bình Dương: 268 Đại lộ Bình Dương, Phường Phú Lợi, Bình Dương
              </p>
            </div>

            {/* Categories */}
            <div className="lg:col-span-2">
              <h3 className="font-headline text-title-md text-pure-white mb-gutter-sm">Danh mục</h3>
              <ul className="flex flex-col gap-2 font-body text-body-md text-dark-on-surface-variant">
                <li>
                  <Link href="/san-pham?category=pc-gaming" className="hover:text-pure-white transition-colors">
                    PC Gaming &amp; Văn phòng
                  </Link>
                </li>
                <li>
                  <Link href="/san-pham?category=laptop" className="hover:text-pure-white transition-colors">
                    Laptop chính hãng
                  </Link>
                </li>
                <li>
                  <Link href="/san-pham?category=linh-kien" className="hover:text-pure-white transition-colors">
                    Linh kiện máy tính
                  </Link>
                </li>
                <li>
                  <Link href="/san-pham?category=man-hinh" className="hover:text-pure-white transition-colors">
                    Màn hình &amp; Gaming Gear
                  </Link>
                </li>
                <li>
                  <Link href="/build-pc" className="hover:text-pure-white transition-colors">
                    Build PC theo yêu cầu
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div className="lg:col-span-3">
              <h3 className="font-headline text-title-md text-pure-white mb-gutter-sm">
                Hỗ trợ &amp; Chính sách
              </h3>
              <ul className="flex flex-col gap-2 font-body text-body-md text-dark-on-surface-variant">
                <li>
                  <Link href="/bao-hanh-cua-hang" className="hover:text-pure-white transition-colors">
                    Chính sách bảo hành
                  </Link>
                </li>
                <li>
                  <Link href="/bao-hanh-cua-hang#stores-section" className="hover:text-pure-white transition-colors">
                    Hệ thống cửa hàng
                  </Link>
                </li>
                <li>
                  <Link href="/huong-dan-mua-hang" className="hover:text-pure-white transition-colors">
                    Hướng dẫn mua hàng &amp; Trả góp
                  </Link>
                </li>
                <li>
                  <Link href="/tra-cuu-don-hang" className="hover:text-pure-white transition-colors">
                    Tra cứu đơn hàng
                  </Link>
                </li>
                <li>
                  <Link href="/tin-tuc" className="hover:text-pure-white transition-colors">
                    Tin tức &amp; Tư vấn công nghệ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Payments & Social */}
            <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-md text-pure-white">Thanh toán hỗ trợ</h3>
              <div className="flex flex-wrap gap-1.5 font-label text-label-sm">
                <span className="px-2.5 py-1 rounded bg-dark-surface-container border border-dark-outline text-pure-white">
                  VISA
                </span>
                <span className="px-2.5 py-1 rounded bg-dark-surface-container border border-dark-outline text-pure-white">
                  Mastercard
                </span>
                <span className="px-2.5 py-1 rounded bg-dark-surface-container border border-dark-outline text-pure-white">
                  VNPAY
                </span>
                <span className="px-2.5 py-1 rounded bg-dark-surface-container border border-dark-outline text-pure-white">
                  MoMo
                </span>
                <span className="px-2.5 py-1 rounded bg-dark-surface-container border border-dark-outline text-tech-cyan">
                  Trả góp 0%
                </span>
              </div>
              <div className="flex items-center gap-gutter-md pt-2 font-label text-label-md text-dark-on-surface-variant">
                <a href="#top" className="hover:text-pure-white transition-colors">
                  Facebook
                </a>
                <a href="#top" className="hover:text-pure-white transition-colors">
                  YouTube
                </a>
                <a href="#top" className="hover:text-pure-white transition-colors">
                  TikTok
                </a>
              </div>
            </div>
          </div>

          <div className="pt-gutter-md sm:pr-24 flex flex-col sm:flex-row items-center justify-between gap-2 font-label text-label-sm text-dark-on-surface-variant text-center sm:text-left">
            <p>© 2026 PC Vũ An. Hệ thống bán lẻ Máy tính &amp; Linh kiện chính hãng.</p>
            <p>Email: lienhe@nklamweb.com</p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            aria-label="Lên đầu trang"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1 px-3 py-2.5 rounded-md bg-deep-navy text-pure-white border border-dark-outline shadow-lg hover:bg-electric-blue hover:border-electric-blue transition-colors"
          >
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline font-label text-label-sm font-semibold tracking-wide uppercase">
              Top
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
