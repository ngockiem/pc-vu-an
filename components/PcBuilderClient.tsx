"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  CheckCircle2,
  Plus,
  RotateCcw,
  Save,
  ShoppingCart,
  Trash2,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import {
  BUILDER_PARTS,
  BUILDER_SLOTS,
  type BuilderSlotKey,
} from "@/lib/data";
import { formatVND } from "@/lib/utils";
import { SmoothImage } from "./SmoothImage";
import { useStore } from "./StoreProvider";

export function PcBuilderClient() {
  const router = useRouter();
  const {
    buildSlots,
    setBuildPart,
    resetBuild,
    saveCurrentBuild,
    addToCart,
    pushToast,
  } = useStore();

  const [pickingSlot, setPickingSlot] = useState<BuilderSlotKey | null>(null);
  const [buildName, setBuildName] = useState("Cấu hình Gaming 2K của tôi");

  const selectedParts = useMemo(() => {
    return BUILDER_SLOTS.map((slot) => {
      const partId = buildSlots[slot.key];
      const part = BUILDER_PARTS.find((p) => p.id === partId);
      return { slot, part };
    });
  }, [buildSlots]);

  const totalCost = useMemo(
    () => selectedParts.reduce((sum, item) => sum + (item.part?.price ?? 0), 0),
    [selectedParts]
  );

  const estimatedWatts = useMemo(() => {
    const base = 40;
    const sum = selectedParts.reduce((acc, item) => acc + (item.part?.wattage ?? 0), 0);
    return base + sum;
  }, [selectedParts]);

  const compatibility = useMemo(() => {
    const cpu = selectedParts.find((s) => s.slot.key === "cpu")?.part;
    const mb = selectedParts.find((s) => s.slot.key === "mainboard")?.part;
    const psu = selectedParts.find((s) => s.slot.key === "psu")?.part;
    const ram = selectedParts.find((s) => s.slot.key === "ram")?.part;

    const issues: string[] = [];
    if (cpu && mb && cpu.socket && mb.socket && cpu.socket !== mb.socket) {
      issues.push(
        `Socket không khớp: ${cpu.name} (${cpu.socket}) không gắn vừa ${mb.name} (${mb.socket}).`
      );
    }
    if (mb && ram && mb.ramType && ram.ramType && mb.ramType !== ram.ramType) {
      issues.push(`Chuẩn RAM không tương thích: Mainboard dùng ${mb.ramType}, RAM đang chọn là ${ram.ramType}.`);
    }
    if (psu && psu.psuWatts && psu.psuWatts < estimatedWatts + 150) {
      issues.push(
        `Nguồn ${psu.psuWatts}W hơi sát so với công suất khuyến nghị (~${estimatedWatts + 180}W). Nên nâng lên 750W–850W.`
      );
    }
    return {
      ok: issues.length === 0,
      issues,
    };
  }, [selectedParts, estimatedWatts]);

  function handleAddBuildToCart() {
    const chosen = selectedParts.filter((s) => s.part);
    if (chosen.length === 0) {
      pushToast("Vui lòng chọn ít nhất 1 linh kiện trước khi thêm vào giỏ", "error");
      return;
    }
    for (const item of chosen) {
      if (!item.part) continue;
      addToCart({
        productId: item.part.id,
        slug: "pc-gaming-vu-an-glacier-white-ryzen-5-9600x-rtx-5070",
        name: item.part.name,
        image: item.part.image,
        price: item.part.price,
        variantLabel: `Build PC · ${item.slot.shortLabel}`,
      });
    }
    router.push("/gio-hang");
  }

  const slotParts = pickingSlot
    ? BUILDER_PARTS.filter((p) => p.slot === pickingSlot)
    : [];

  return (
    <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-lg">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 font-body text-label-md text-light-on-surface-variant flex items-center gap-2">
        <Link href="/" className="hover:text-electric-blue">
          Trang chủ
        </Link>
        <span>/</span>
        <span className="text-light-on-surface font-medium">Xây dựng cấu hình PC</span>
      </nav>

      {/* Header */}
      <div className="rounded-md bg-deep-navy text-pure-white p-5 sm:p-gutter-lg mb-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-dark-outline">
        <div>
          <span className="border-l-2 border-tech-cyan pl-gutter-sm inline-flex items-center gap-1.5 font-label text-label-sm sm:text-label-md uppercase tracking-wider text-tech-cyan mb-2">
            <Wrench className="w-4 h-4" aria-hidden="true" />
            <span>Kiểm tra tương thích tự động · Lắp ráp &amp; cài đặt miễn phí</span>
          </span>
          <h1 className="font-headline text-[22px] sm:text-headline-lg tracking-tight leading-snug">
            XÂY DỰNG <span className="text-tech-cyan">CẤU HÌNH PC</span> CHUẨN KỸ THUẬT
          </h1>
          <p className="mt-1 font-body text-body-md text-dark-on-surface-variant max-w-2xl">
            Tự chọn từng linh kiện chính hãng theo ngân sách, hệ thống tự động đối chiếu socket, công suất nguồn và tính giá ưu đãi trọn bộ.
          </p>
        </div>

        <button
          type="button"
          onClick={resetBuild}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-DEFAULT border border-dark-outline text-pure-white hover:border-tech-cyan font-body text-label-lg shrink-0"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Làm mới cấu hình</span>
        </button>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        {/* Slots */}
        <div className="lg:col-span-8 flex flex-col gap-3">
          {selectedParts.map(({ slot, part }) => (
            <div
              key={slot.key}
              className="p-4 rounded-md bg-pure-white border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
            >
              <div className="sm:w-44 shrink-0">
                <p className="font-headline text-title-md text-light-on-surface">{slot.label}</p>
                <span className="font-label text-[11px] text-light-on-surface-variant">
                  {slot.required ? "Bắt buộc" : "Tùy chọn"}
                </span>
              </div>

              {part ? (
                <div className="flex-1 flex items-center gap-3 min-w-0">
                  <div className="relative w-16 h-16 rounded border border-light-outline-variant bg-pure-white shrink-0 overflow-hidden">
                    <SmoothImage
                      src={part.image}
                      alt={part.name}
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-headline text-body-md sm:text-title-md text-light-on-surface truncate">
                      {part.name}
                    </h2>
                    <p className="font-body text-label-sm text-light-on-surface-variant truncate">
                      {part.specText}
                    </p>
                    <p className="font-headline text-title-md text-error tabular-nums mt-0.5">
                      {formatVND(part.price)}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex-1 font-body text-body-md text-light-on-surface-variant">
                  Chưa chọn {slot.shortLabel.toLowerCase()}
                </div>
              )}

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setPickingSlot(slot.key)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-DEFAULT bg-electric-blue text-pure-white font-body text-label-md hover:bg-dark-primary-container transition-colors"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>{part ? "Đổi linh kiện" : "Chọn"}</span>
                </button>
                {part && (
                  <button
                    type="button"
                    aria-label={`Xóa ${slot.shortLabel}`}
                    onClick={() => setBuildPart(slot.key, undefined)}
                    className="p-2 rounded-DEFAULT border border-light-outline text-light-on-surface-variant hover:text-error hover:border-error/40"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Summary Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 flex flex-col gap-4">
            {/* Compatibility Box */}
            <div
              className={`p-4 rounded-md border ${
                compatibility.ok
                  ? "bg-success/10 border-success/30 text-light-on-surface"
                  : "bg-warning/15 border-warning/40 text-light-on-surface"
              }`}
            >
              <div className="flex items-center gap-2 font-headline text-title-md mb-1.5">
                {compatibility.ok ? (
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-warning shrink-0" aria-hidden="true" />
                )}
                <span>Kiểm tra tương thích</span>
              </div>
              {compatibility.ok ? (
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Tất cả linh kiện đã chọn đều tương thích socket, chuẩn RAM và công suất nguồn.
                </p>
              ) : (
                <ul className="flex flex-col gap-1.5 font-body text-label-md text-light-on-surface">
                  {compatibility.issues.map((msg) => (
                    <li key={msg}>• {msg}</li>
                  ))}
                </ul>
              )}
              <div className="mt-3 pt-2.5 border-t border-black/10 flex items-center justify-between font-label text-label-sm">
                <span className="inline-flex items-center gap-1 text-light-on-surface-variant">
                  <Zap className="w-4 h-4 text-electric-blue" aria-hidden="true" />
                  Công suất ước tính:
                </span>
                <strong className="tabular-nums text-light-on-surface">~{estimatedWatts}W</strong>
              </div>
            </div>

            {/* Cost Summary */}
            <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-4">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Tổng hợp chi phí
              </h2>
              <div className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant pb-3 border-b border-light-outline-variant">
                <div className="flex justify-between">
                  <span>Số linh kiện đã chọn</span>
                  <strong className="text-light-on-surface tabular-nums">
                    {selectedParts.filter((s) => s.part).length} / {BUILDER_SLOTS.length} món
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Công lắp ráp &amp; cài đặt</span>
                  <strong className="text-success">Miễn phí</strong>
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Tổng tạm tính
                </span>
                <span className="font-headline text-[26px] text-error tabular-nums">
                  {formatVND(totalCost)}
                </span>
              </div>
              <p className="font-body text-label-md text-light-on-surface-variant">
                Trả góp 0% từ{" "}
                <strong className="text-electric-blue tabular-nums">
                  {formatVND(Math.round(totalCost / 12))}/tháng
                </strong>
                .
              </p>

              <button
                type="button"
                onClick={handleAddBuildToCart}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container transition-colors"
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                <span>THÊM TẤT CẢ VÀO GIỎ HÀNG</span>
              </button>

              <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2">
                <label htmlFor="build-name-input" className="font-label text-label-sm text-light-on-surface-variant">
                  Lưu cấu hình vào tài khoản
                </label>
                <div className="flex gap-2">
                  <input
                    id="build-name-input"
                    type="text"
                    value={buildName}
                    onChange={(e) => setBuildName(e.target.value)}
                    placeholder="Tên cấu hình..."
                    className="flex-1 min-w-0 px-3 py-2 rounded-DEFAULT border border-light-outline font-body text-body-md focus:border-electric-blue focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => saveCurrentBuild(buildName)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-DEFAULT border border-electric-blue text-electric-blue font-label text-label-md hover:bg-light-primary-container/30 shrink-0"
                  >
                    <Save className="w-4 h-4" aria-hidden="true" />
                    <span>Lưu</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Picker Modal */}
      <AnimatePresence>
        {pickingSlot && (
          <div className="fixed inset-0 z-[75] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPickingSlot(null)}
              className="absolute inset-0 bg-deep-navy/65 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              className="relative w-full max-w-2xl max-h-[82vh] bg-pure-white rounded-md shadow-2xl border border-light-outline flex flex-col overflow-hidden"
            >
              <div className="px-5 py-3.5 bg-deep-navy text-pure-white flex items-center justify-between">
                <h2 className="font-headline text-title-lg">
                  Chọn {BUILDER_SLOTS.find((s) => s.key === pickingSlot)?.label}
                </h2>
                <button
                  type="button"
                  aria-label="Đóng cửa sổ chọn linh kiện"
                  onClick={() => setPickingSlot(null)}
                  className="p-1.5 rounded hover:bg-dark-surface-container"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-4 overflow-y-auto flex flex-col gap-3">
                {slotParts.map((part) => (
                  <div
                    key={part.id}
                    className="p-3 rounded-md border border-light-outline-variant hover:border-electric-blue flex items-center gap-3 transition-colors"
                  >
                    <div className="relative w-16 h-16 rounded border border-light-outline-variant bg-pure-white shrink-0 overflow-hidden">
                      <SmoothImage
                        src={part.image}
                        alt={part.name}
                        fill
                        sizes="64px"
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-headline text-title-md text-light-on-surface truncate">
                        {part.name}
                      </p>
                      <p className="font-body text-label-sm text-light-on-surface-variant">
                        {part.specText}
                      </p>
                      <p className="font-headline text-title-md text-error tabular-nums mt-0.5">
                        {formatVND(part.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBuildPart(pickingSlot, part.id);
                        setPickingSlot(null);
                      }}
                      className="px-4 py-2 rounded-DEFAULT bg-electric-blue text-pure-white font-body text-label-md hover:bg-dark-primary-container shrink-0"
                    >
                      Chọn
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
