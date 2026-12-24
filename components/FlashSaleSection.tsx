"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "./ProductCard";

export function FlashSaleSection() {
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 18 * 60 + 45);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 6 * 3600));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const deals = PRODUCTS.filter((p) => p.isHotDeal).slice(0, 5);

  return (
    <section
      id="hot-deals"
      aria-label="Ưu đãi nổi bật"
      className="bg-light-surface py-section-sm border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <h2 className="border-l-4 border-electric-blue pl-gutter-sm inline-flex items-center gap-gutter-xs font-headline text-[22px] sm:text-headline-md text-light-on-surface uppercase">
              <Zap className="w-6 h-6 text-warning fill-warning shrink-0" aria-hidden="true" />
              <span>ƯU ĐÃI NỔI BẬT</span>
            </h2>
            <div className="inline-flex items-center gap-gutter-xs font-label text-label-md tabular-nums">
              <span className="text-light-on-surface-variant hidden sm:inline">Kết thúc sau:</span>
              <span className="px-gutter-sm py-gutter-xs rounded bg-deep-navy text-pure-white font-semibold">
                {hours}
              </span>
              <span className="text-light-on-surface">:</span>
              <span className="px-gutter-sm py-gutter-xs rounded bg-deep-navy text-pure-white font-semibold">
                {minutes}
              </span>
              <span className="text-light-on-surface">:</span>
              <span className="px-gutter-sm py-gutter-xs rounded bg-deep-navy text-pure-white font-semibold">
                {seconds}
              </span>
            </div>
          </div>

          <Link
            href="/san-pham?sale=1"
            className="font-body text-label-lg text-dark-primary-container hover:underline whitespace-nowrap"
          >
            Xem tất cả ưu đãi
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-gutter-md items-stretch">
          {deals.map((p) => (
            <ProductCard key={p.id} product={p} variant="deal" />
          ))}
        </div>
      </div>
    </section>
  );
}
