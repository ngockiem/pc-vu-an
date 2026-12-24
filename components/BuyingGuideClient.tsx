"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Calculator,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { GUIDE_FAQS } from "@/lib/data";
import { cn, formatVND } from "@/lib/utils";
import { Accordion } from "./Accordion";

const BUY_STEPS = [
  { step: "01", title: "Chọn sản phẩm phù hợp", desc: "Tìm kiếm hoặc dùng công cụ Build PC để chọn cấu hình tối ưu nhu cầu." },
  { step: "02", title: "Đặt hàng & Xác nhận", desc: "Điền thông tin nhận hàng; kỹ thuật viên gọi xác nhận cấu hình trong 15 phút." },
  { step: "03", title: "Thanh toán linh hoạt", desc: "Hỗ trợ COD, chuyển khoản VNPAY QR, ví MoMo hoặc trả góp 0% lãi suất." },
  { step: "04", title: "Giao nhanh 2H & Lắp đặt", desc: "Giao hàng hỏa tốc TP.HCM & Bình Dương, kiểm thử Stress Test trước khi bàn giao." },
];

export function BuyingGuideClient() {
  const [price, setPrice] = useState(35490000);
  const [downPct, setDownPct] = useState(30);
  const [months, setMonths] = useState(6);

  const downAmount = Math.round((price * downPct) / 100);
  const loanAmount = Math.max(0, price - downAmount);
  const monthly = months > 0 ? Math.round(loanAmount / months) : 0;

  return (
    <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-lg flex flex-col gap-section-sm">
      {/* Header */}
      <div>
        <nav aria-label="Breadcrumb" className="mb-4 font-body text-label-md text-light-on-surface-variant flex items-center gap-2">
          <Link href="/" className="hover:text-electric-blue">
            Trang chủ
          </Link>
          <span>/</span>
          <span className="text-light-on-surface font-medium">Hướng dẫn mua hàng &amp; Trả góp</span>
        </nav>

        <div className="rounded-md bg-deep-navy text-pure-white p-5 sm:p-gutter-lg border border-dark-outline">
          <h1 className="font-headline text-[22px] sm:text-headline-lg">
            HƯỚNG DẪN MUA HÀNG &amp; TRẢ GÓP 0%
          </h1>
          <p className="mt-1.5 font-body text-body-md text-dark-on-surface-variant max-w-2xl">
            Quy trình mua sắm minh bạch, giao hàng nhanh 2H và công cụ dự toán trả góp lãi suất 0% tại PC Vũ An.
          </p>
        </div>
      </div>

      {/* 4 Steps */}
      <section id="buy-guide-section">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BUY_STEPS.map((s) => (
            <div
              key={s.step}
              className="p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-2"
            >
              <span className="font-headline text-headline-md text-electric-blue tabular-nums">
                {s.step}
              </span>
              <h2 className="font-headline text-title-md text-light-on-surface">{s.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Payments + Shipping */}
        <div className="mt-gutter-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
          <div className="lg:col-span-7 p-5 sm:p-gutter-lg rounded-md bg-pure-white border border-light-outline-variant">
            <h2 className="inline-flex items-center gap-2 font-headline text-title-lg text-light-on-surface mb-4">
              <CreditCard className="w-5 h-5 text-electric-blue" aria-hidden="true" />
              <span>Hình thức thanh toán được hỗ trợ</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-body-md">
              {[
                { name: "Thanh toán khi nhận hàng (COD)", desc: "Kiểm tra hàng hóa đầy đủ trước khi thanh toán." },
                { name: "Chuyển khoản ngân hàng / VNPAY QR", desc: "Xác nhận tức thì, miễn phí giao dịch." },
                { name: "Thẻ tín dụng (VISA / Mastercard / JCB)", desc: "Hỗ trợ trả góp 0% kỳ hạn 3–12 tháng." },
                { name: "Ví MoMo / Công ty tài chính", desc: "Duyệt hồ sơ CCCD nhanh gọn tại quầy." },
              ].map((item) => (
                <div key={item.name} className="p-3.5 rounded bg-light-surface border border-light-outline-variant">
                  <p className="font-headline text-label-lg text-light-on-surface">{item.name}</p>
                  <p className="mt-1 font-body text-label-sm text-light-on-surface-variant">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-5 sm:p-gutter-lg rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-3">
            <h2 className="inline-flex items-center gap-2 font-headline text-title-lg text-light-on-surface">
              <Truck className="w-5 h-5 text-electric-blue" aria-hidden="true" />
              <span>Chính sách giao hàng &amp; Lắp đặt</span>
            </h2>
            <ul className="flex flex-col gap-2.5 font-body text-body-md text-light-on-surface-variant">
              {[
                "Miễn phí giao hàng toàn quốc cho đơn từ 5.000.000₫.",
                "Giao hỏa tốc 2H nội thành TP.HCM & Bình Dương.",
                "Đóng gói xốp chống sốc đa lớp bảo vệ GPU & kính cường lực.",
                "Hỗ trợ kiểm tra nguồn, cài đặt cơ bản tận nơi khi yêu cầu.",
              ].map((t) => (
                <li key={t} className="inline-flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Installment Calculator */}
      <section id="installment-section" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <div className="lg:col-span-7 p-5 sm:p-gutter-lg rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-5">
            <div>
              <h2 className="inline-flex items-center gap-2 font-headline text-[20px] sm:text-headline-md text-light-on-surface">
                <Calculator className="w-5 h-5 text-electric-blue" aria-hidden="true" />
                <span>TRẢ GÓP 0% LÃI SUẤT — DỰ TOÁN KHOẢN GÓP</span>
              </h2>
              <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
                Điều chỉnh giá trị sản phẩm, mức trả trước và kỳ hạn để xem ước tính hàng tháng.
              </p>
            </div>

            <div>
              <label htmlFor="calc-price" className="block font-headline text-label-lg text-light-on-surface mb-1.5">
                Giá trị sản phẩm (₫)
              </label>
              <input
                id="calc-price"
                type="number"
                min={1000000}
                step={500000}
                value={price}
                onChange={(e) => setPrice(Math.max(1000000, Number(e.target.value) || 0))}
                className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline font-headline text-title-md tabular-nums focus:border-electric-blue focus:outline-none"
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {[15000000, 25000000, 35490000, 50000000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setPrice(preset)}
                    className={cn(
                      "px-2.5 py-1 rounded border font-label text-label-sm tabular-nums transition-colors",
                      price === preset
                        ? "bg-electric-blue text-pure-white border-electric-blue"
                        : "bg-light-surface text-light-on-surface-variant border-light-outline hover:border-electric-blue"
                    )}
                  >
                    {formatVND(preset)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="font-headline text-label-lg text-light-on-surface">Trả trước</span>
                <span className="font-headline text-label-lg text-electric-blue tabular-nums">{downPct}%</span>
              </div>
              <div className="grid grid-cols-4 gap-2 mb-2.5">
                {[0, 20, 30, 50].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setDownPct(pct)}
                    className={cn(
                      "py-2 rounded border font-headline text-label-md tabular-nums transition-colors",
                      downPct === pct
                        ? "bg-electric-blue text-pure-white border-electric-blue"
                        : "bg-pure-white text-light-on-surface border-light-outline hover:border-electric-blue"
                    )}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={0}
                max={70}
                step={10}
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                className="w-full accent-electric-blue"
              />
            </div>

            <div>
              <p className="font-headline text-label-lg text-light-on-surface mb-2">Kỳ hạn trả góp (lãi suất 0%)</p>
              <div className="grid grid-cols-4 gap-2">
                {[3, 6, 9, 12].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={cn(
                      "py-2.5 rounded-DEFAULT border font-headline text-label-lg tabular-nums transition-colors",
                      months === m
                        ? "bg-electric-blue text-pure-white border-electric-blue"
                        : "bg-pure-white text-light-on-surface border-light-outline hover:border-electric-blue"
                    )}
                  >
                    {m} tháng
                  </button>
                ))}
              </div>
            </div>

            {/* Live Result */}
            <div className="p-4 sm:p-5 rounded-md bg-deep-navy text-pure-white grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <p className="font-label text-label-sm text-dark-on-surface-variant">Số tiền trả trước</p>
                <p className="font-headline text-title-lg tabular-nums mt-0.5">{formatVND(downAmount)}</p>
              </div>
              <div>
                <p className="font-label text-label-sm text-dark-on-surface-variant">Khoản trả góp còn lại</p>
                <p className="font-headline text-title-lg tabular-nums mt-0.5">{formatVND(loanAmount)}</p>
              </div>
              <div>
                <p className="font-label text-label-sm text-tech-cyan">Góp mỗi tháng (0% lãi)</p>
                <p className="font-headline text-[24px] text-tech-cyan tabular-nums leading-tight mt-0.5">
                  {formatVND(monthly)}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant">
              <h3 className="inline-flex items-center gap-2 font-headline text-title-md text-light-on-surface mb-2">
                <CreditCard className="w-4 h-4 text-electric-blue" aria-hidden="true" />
                <span>Trả góp qua thẻ tín dụng ngân hàng</span>
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                <li>• Không cần chứng minh thu nhập hay giấy tờ phức tạp.</li>
                <li>• Hỗ trợ hơn 25 ngân hàng lớn tại Việt Nam.</li>
                <li>• Thanh toán trực tuyến hoặc quẹt thẻ tại showroom.</li>
              </ul>
            </div>

            <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant">
              <h3 className="inline-flex items-center gap-2 font-headline text-title-md text-light-on-surface mb-2">
                <ShieldCheck className="w-4 h-4 text-electric-blue" aria-hidden="true" />
                <span>Trả góp qua HD Saison / Home Credit</span>
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                <li>• Chỉ cần CCCD gắn chip chính chủ (từ 18 tuổi).</li>
                <li>• Duyệt hồ sơ nhanh 15–20 phút tại cửa hàng.</li>
                <li>• Trả trước linh hoạt chỉ từ 20% giá trị máy.</li>
              </ul>
            </div>

            <Link
              href="/san-pham"
              className="inline-flex items-center justify-center gap-2 py-3 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container transition-colors"
            >
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              <span>Chọn sản phẩm ngay</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="font-headline text-[20px] sm:text-headline-md text-light-on-surface mb-4">
          Câu hỏi thường gặp khi mua hàng &amp; trả góp
        </h2>
        <Accordion items={GUIDE_FAQS} />
      </section>
    </div>
  );
}
