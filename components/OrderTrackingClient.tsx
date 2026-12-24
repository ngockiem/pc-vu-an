"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  MapPin,
  Package,
  Search,
  Truck,
} from "lucide-react";
import { cn, formatVND } from "@/lib/utils";
import { SmoothImage } from "./SmoothImage";
import { useStore } from "./StoreProvider";

const TIMELINE_STEPS = [
  "Xác nhận đơn",
  "Lắp ráp PC",
  "Stress Test QC",
  "Đang giao 2H",
  "Hoàn tất",
];

export function OrderTrackingClient() {
  const searchParams = useSearchParams();
  const { orders } = useStore();
  const initialCode = searchParams.get("code") || orders[0]?.id || "VA-20261223";

  const [codeInput, setCodeInput] = useState(initialCode);
  const [phoneInput, setPhoneInput] = useState("");
  const [activeCode, setActiveCode] = useState(initialCode);

  const matched =
    orders.find((o) => o.id.toUpperCase() === activeCode.trim().toUpperCase()) ||
    orders.find((o) => phoneInput.trim() && o.phone.includes(phoneInput.trim())) ||
    orders[0];

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setActiveCode(codeInput.trim());
  }

  return (
    <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-lg">
      <nav aria-label="Breadcrumb" className="mb-4 font-body text-label-md text-light-on-surface-variant flex items-center gap-2">
        <Link href="/" className="hover:text-electric-blue">
          Trang chủ
        </Link>
        <span>/</span>
        <span className="text-light-on-surface font-medium">Tra cứu đơn hàng</span>
      </nav>

      {/* Lookup Header */}
      <div className="rounded-md bg-deep-navy text-pure-white p-5 sm:p-gutter-lg mb-gutter-lg border border-dark-outline">
        <h1 className="font-headline text-[22px] sm:text-headline-lg mb-2">
          TRA CỨU ĐƠN HÀNG
        </h1>
        <p className="font-body text-body-md text-dark-on-surface-variant mb-4">
          Theo dõi trực tiếp trạng thái lắp ráp, kiểm tra kỹ thuật và giao nhận của đơn hàng PC Vũ An.
        </p>

        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <input
            type="text"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value)}
            placeholder="Mã đơn hàng (VD: VA-20261223)"
            aria-label="Mã đơn hàng"
            className="sm:col-span-5 px-3.5 py-2.5 rounded bg-pure-white text-light-on-surface font-body text-body-md focus:outline-none"
          />
          <input
            type="tel"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder="Số điện thoại đặt hàng"
            aria-label="Số điện thoại"
            className="sm:col-span-4 px-3.5 py-2.5 rounded bg-pure-white text-light-on-surface font-body text-body-md focus:outline-none"
          />
          <button
            type="submit"
            className="sm:col-span-3 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container transition-colors"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>TRA CỨU</span>
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-label text-label-sm text-dark-on-surface-variant">Đơn hàng gần đây:</span>
          {orders.slice(0, 4).map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => {
                setCodeInput(o.id);
                setActiveCode(o.id);
              }}
              className={cn(
                "px-2.5 py-1 rounded font-label text-label-sm border transition-colors",
                matched?.id === o.id
                  ? "bg-electric-blue border-electric-blue text-pure-white"
                  : "border-dark-outline text-dark-on-surface-variant hover:text-pure-white"
              )}
            >
              #{o.id} · {o.statusLabel}
            </button>
          ))}
        </div>
      </div>

      {matched && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          {/* Left 8 cols */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            {/* Progress Card */}
            <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-light-outline-variant">
                <div>
                  <h2 className="font-headline text-title-lg text-light-on-surface tabular-nums">
                    Đơn hàng #{matched.id}
                  </h2>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    Đặt lúc: {matched.createdAt}
                  </p>
                </div>
                <span className="px-3 py-1 rounded bg-light-primary-container text-dark-primary-container font-label text-label-sm font-semibold">
                  {matched.statusLabel}
                </span>
              </div>

              {/* 5-step progress */}
              <div className="py-6 grid grid-cols-5 gap-2">
                {TIMELINE_STEPS.map((label, idx) => {
                  const done = idx <= matched.stepIndex;
                  return (
                    <div key={label} className="flex flex-col items-center text-center gap-1.5">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center font-label text-label-sm font-bold border-2 transition-colors",
                          done
                            ? "bg-electric-blue border-electric-blue text-pure-white"
                            : "bg-pure-white border-light-outline text-light-on-surface-variant"
                        )}
                      >
                        {done ? <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> : idx + 1}
                      </div>
                      <span
                        className={cn(
                          "font-label text-[11px] sm:text-label-sm leading-tight",
                          done ? "text-light-on-surface font-semibold" : "text-light-on-surface-variant"
                        )}
                      >
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Activity log */}
              <div className="pt-4 border-t border-light-outline-variant">
                <h3 className="font-headline text-title-md text-light-on-surface mb-3">
                  Nhật ký hành trình đơn hàng
                </h3>
                <div className="flex flex-col gap-3">
                  {matched.timeline.map((log, i) => (
                    <div key={`${log.time}-${i}`} className="flex gap-3">
                      <span className="w-2.5 h-2.5 mt-1.5 rounded-full bg-electric-blue shrink-0" />
                      <div>
                        <p className="font-headline text-label-lg text-light-on-surface">
                          {log.title}
                        </p>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {log.detail}
                        </p>
                        <p className="font-label text-[11px] text-light-on-surface-variant mt-0.5">
                          {log.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Items List */}
            <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant">
              <h2 className="inline-flex items-center gap-2 font-headline text-title-lg text-light-on-surface mb-4">
                <Package className="w-5 h-5 text-electric-blue" aria-hidden="true" />
                <span>Sản phẩm trong đơn hàng ({matched.items.length})</span>
              </h2>
              <div className="flex flex-col divide-y divide-light-outline-variant">
                {matched.items.map((item) => (
                  <div key={`${item.productId}-${item.variantLabel ?? ""}`} className="py-3 first:pt-0 last:pb-0 flex items-center gap-3">
                    <div className="relative w-16 h-16 rounded border border-light-outline-variant bg-pure-white shrink-0 overflow-hidden">
                      <SmoothImage
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/san-pham/${item.slug}`}
                        className="font-headline text-body-md text-light-on-surface hover:text-electric-blue line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      {item.variantLabel && (
                        <p className="font-label text-label-sm text-light-on-surface-variant">
                          {item.variantLabel}
                        </p>
                      )}
                      <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        SL: {item.quantity}
                      </p>
                    </div>
                    <span className="font-headline text-title-md text-error tabular-nums shrink-0">
                      {formatVND(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 4 cols */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-2.5">
              <h2 className="inline-flex items-center gap-2 font-headline text-title-md text-light-on-surface">
                <Truck className="w-4 h-4 text-electric-blue" aria-hidden="true" />
                <span>Thông tin nhận hàng</span>
              </h2>
              <p className="font-headline text-label-lg text-light-on-surface">{matched.customerName}</p>
              <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                {matched.phone}
              </p>
              <p className="inline-flex items-start gap-1.5 font-body text-body-md text-light-on-surface-variant">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-electric-blue" aria-hidden="true" />
                <span>{matched.address}</span>
              </p>
              <p className="font-label text-label-sm text-success font-semibold pt-1">
                Dự kiến giao: {matched.estimatedDelivery}
              </p>
            </div>

            <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-2.5">
              <h2 className="inline-flex items-center gap-2 font-headline text-title-md text-light-on-surface">
                <CreditCard className="w-4 h-4 text-electric-blue" aria-hidden="true" />
                <span>Chi tiết thanh toán</span>
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {matched.paymentMethod}
              </p>
              <div className="flex justify-between font-body text-body-md text-light-on-surface-variant pt-1">
                <span>Phí giao hàng</span>
                <span className="text-success font-semibold">
                  {matched.shippingFee === 0 ? "Miễn phí" : formatVND(matched.shippingFee)}
                </span>
              </div>
              {matched.discount > 0 && (
                <div className="flex justify-between font-body text-body-md text-success">
                  <span>Giảm giá</span>
                  <span className="tabular-nums">-{formatVND(matched.discount)}</span>
                </div>
              )}
              <div className="pt-2.5 border-t border-light-outline-variant flex items-baseline justify-between">
                <span className="font-headline text-title-md text-light-on-surface">Tổng cộng</span>
                <span className="font-headline text-title-lg text-error tabular-nums">
                  {formatVND(matched.total)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
