"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  RefreshCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  PROMO_IMAGE_ASSETS,
  SERIAL_DATABASE,
  SHOWROOMS,
  WARRANTY_FAQS,
  WARRANTY_TABLE,
} from "@/lib/data";
import { Accordion } from "./Accordion";
import { SmoothImage } from "./SmoothImage";

const COMMITMENTS = [
  { icon: RefreshCcw, title: "1 đổi 1 trong 15 ngày", desc: "Đổi mới ngay nếu phát sinh lỗi kỹ thuật từ nhà sản xuất." },
  { icon: ShieldCheck, title: "Bảo hành tới 36 tháng", desc: "Theo đúng tiêu chuẩn hãng từng linh kiện riêng biệt." },
  { icon: Wrench, title: "Cho mượn linh kiện", desc: "Hỗ trợ linh kiện thay thế trong thời gian chờ bảo hành hãng." },
  { icon: Sparkles, title: "Vệ sinh PC trọn đời", desc: "Miễn phí thổi bụi & tra keo tản nhiệt định kỳ tại showroom." },
];

export function WarrantyClient() {
  const [serial, setSerial] = useState("PCVA-5070-2026");
  const [result, setResult] = useState<{
    found: boolean;
    code: string;
    data?: (typeof SERIAL_DATABASE)[string];
  } | null>({
    found: true,
    code: "PCVA-5070-2026",
    data: SERIAL_DATABASE["PCVA-5070-2026"],
  });

  function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    const key = serial.trim().toUpperCase();
    const data = SERIAL_DATABASE[key];
    setResult({ found: Boolean(data), code: key, data });
  }

  return (
    <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-lg flex flex-col gap-section-sm">
      <div>
        <nav aria-label="Breadcrumb" className="mb-4 font-body text-label-md text-light-on-surface-variant flex items-center gap-2">
          <Link href="/" className="hover:text-electric-blue">
            Trang chủ
          </Link>
          <span>/</span>
          <span className="text-light-on-surface font-medium">Bảo hành &amp; Cửa hàng</span>
        </nav>

        <div className="rounded-md bg-deep-navy text-pure-white p-5 sm:p-gutter-lg border border-dark-outline">
          <h1 className="font-headline text-[22px] sm:text-headline-lg">
            CHÍNH SÁCH BẢO HÀNH &amp; HỆ THỐNG CỬA HÀNG
          </h1>
          <p className="mt-1.5 font-body text-body-md text-dark-on-surface-variant max-w-2xl">
            Cam kết bảo hành minh bạch theo số Serial từng linh kiện, hỗ trợ kỹ thuật trọn đời tại 2 chi nhánh TP.HCM &amp; Bình Dương.
          </p>
        </div>
      </div>

      {/* 4 Commitments */}
      <section id="warranty-section" className="flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMMITMENTS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-2"
            >
              <div className="w-10 h-10 rounded-md bg-light-primary-container/60 text-dark-primary-container flex items-center justify-center">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-headline text-title-md text-light-on-surface">{title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{desc}</p>
            </div>
          ))}
        </div>

        {/* Table + Serial Check */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <div className="lg:col-span-7 p-5 rounded-md bg-pure-white border border-light-outline-variant">
            <h2 className="font-headline text-title-lg text-light-on-surface mb-4">
              Thời hạn bảo hành theo nhóm sản phẩm
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-surface text-light-on-surface font-headline text-label-lg">
                    <th className="py-3 px-3 border-b border-light-outline-variant">Nhóm sản phẩm</th>
                    <th className="py-3 px-3 border-b border-light-outline-variant">Thời hạn</th>
                    <th className="py-3 px-3 border-b border-light-outline-variant">Ghi chú</th>
                  </tr>
                </thead>
                <tbody className="font-body text-body-md">
                  {WARRANTY_TABLE.map((row) => (
                    <tr key={row.group} className="border-b border-light-outline-variant/60 last:border-0">
                      <td className="py-3 px-3 text-light-on-surface font-medium">{row.group}</td>
                      <td className="py-3 px-3 text-electric-blue font-semibold whitespace-nowrap">{row.duration}</td>
                      <td className="py-3 px-3 text-light-on-surface-variant">{row.policy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative aspect-video w-full rounded-md overflow-hidden border border-light-outline-variant">
              <SmoothImage
                src={PROMO_IMAGE_ASSETS.technicianService}
                alt="Kỹ thuật viên bảo hành và lắp ráp tại PC Vũ An"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-3">
              <div>
                <h2 className="font-headline text-title-md text-light-on-surface">
                  Kiểm tra thời hạn bảo hành
                </h2>
                <p className="mt-1 font-body text-label-md text-light-on-surface-variant">
                  Nhập số Serial sản phẩm hoặc số điện thoại mua hàng để tra cứu bảo hành điện tử.
                </p>
              </div>
              <form onSubmit={handleLookup} className="flex gap-2">
                <input
                  type="text"
                  value={serial}
                  onChange={(e) => setSerial(e.target.value)}
                  placeholder="Nhập mã Serial..."
                  aria-label="Mã Serial bảo hành"
                  className="flex-1 min-w-0 px-3 py-2 rounded-DEFAULT border border-light-outline font-body text-body-md uppercase focus:border-electric-blue focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-DEFAULT bg-electric-blue text-pure-white font-label text-label-md hover:bg-dark-primary-container shrink-0"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>Tra cứu</span>
                </button>
              </form>
              <p className="font-label text-[11px] text-light-on-surface-variant">
                Mã mẫu: <strong>PCVA-5070-2026</strong>, <strong>RTX5070TI-8821</strong>, <strong>TUF-F16-9942</strong>
              </p>

              {result && (
                <div className="p-3.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-md">
                  {result.found && result.data ? (
                    <div className="flex flex-col gap-1">
                      <span className="inline-flex items-center gap-1.5 text-success font-headline text-label-lg">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        {result.data.status}
                      </span>
                      <p className="font-medium text-light-on-surface">{result.data.product}</p>
                      <p className="text-label-sm text-light-on-surface-variant">
                        Hạn bảo hành: <strong className="tabular-nums">{result.data.expires}</strong> · {result.data.branch}
                      </p>
                    </div>
                  ) : (
                    <p className="text-error font-medium">
                      Không tìm thấy mã Serial &ldquo;{result.code}&rdquo; trong dữ liệu demo.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Warranty FAQ */}
        <div>
          <h2 className="font-headline text-[20px] sm:text-headline-md text-light-on-surface mb-4">
            Câu hỏi thường gặp về bảo hành
          </h2>
          <Accordion items={WARRANTY_FAQS} />
        </div>
      </section>

      {/* Store Locations */}
      <section id="stores-section" className="scroll-mt-24">
        <h2 className="font-headline text-[20px] sm:text-headline-md text-light-on-surface mb-4">
          HỆ THỐNG SHOWROOM &amp; TRUNG TÂM BẢO HÀNH
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {SHOWROOMS.map((s) => (
            <div
              key={s.id}
              className="p-5 sm:p-gutter-lg rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-3"
            >
              <span className="w-fit px-2.5 py-0.5 rounded bg-light-primary-container text-dark-primary-container font-label text-label-sm font-semibold">
                {s.city}
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">{s.name}</h3>
              <div className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                <p className="inline-flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-electric-blue shrink-0 mt-1" aria-hidden="true" />
                  <span>{s.address}</span>
                </p>
                <p className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                  <span>{s.hours}</span>
                </p>
                <p className="inline-flex items-center gap-2">
                  <Phone className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{s.hotline}</span>
                </p>
              </div>
              <ul className="pt-2 border-t border-light-outline-variant flex flex-col gap-1.5 font-body text-label-md text-light-on-surface">
                {s.services.map((srv) => (
                  <li key={srv} className="inline-flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{srv}</span>
                  </li>
                ))}
              </ul>
              <a
                href={s.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-1.5 px-4 py-2 rounded-DEFAULT border border-electric-blue text-electric-blue font-label text-label-md hover:bg-light-primary-container/30 transition-colors"
              >
                <span>Xem chỉ đường Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
