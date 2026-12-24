"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  Minus,
  Plus,
  ShoppingCart,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import { PARTNER_VOUCHERS, SHOWROOMS, type OrderRecord } from "@/lib/data";
import { cn, formatVND } from "@/lib/utils";
import { CustomSelect } from "./CustomSelect";
import { SmoothImage } from "./SmoothImage";
import { useStore } from "./StoreProvider";

const PAYMENT_OPTIONS = [
  { id: "vnpay", label: "Chuyển khoản / VNPAY QR (Khuyên dùng)", desc: "Xác nhận tự động, ưu tiên lắp ráp & giao 2H." },
  { id: "cod", label: "Thanh toán khi nhận hàng (COD)", desc: "Kiểm tra hàng trước khi thanh toán cho nhân viên." },
  { id: "installment", label: "Trả góp 0% qua thẻ tín dụng", desc: "Kỳ hạn linh hoạt 3 / 6 / 12 tháng." },
  { id: "momo", label: "Ví điện tử MoMo", desc: "Thanh toán nhanh trên ứng dụng điện thoại." },
];

export function CartClient() {
  const { cart, updateCartQty, removeFromCart, placeOrder, pushToast } = useStore();

  const [deliveryMethod, setDeliveryMethod] = useState<"shipping" | "pickup">("shipping");
  const [pickupBranch, setPickupBranch] = useState(SHOWROOMS[0].id);
  const [paymentId, setPaymentId] = useState("vnpay");
  const [fullName, setFullName] = useState("Nguyễn Minh Khang");
  const [phone, setPhone] = useState("0908123456");
  const [address, setAddress] = useState("456 Nguyễn Đình Chiểu, Phường Bàn Cờ, TP.HCM");
  const [note, setNote] = useState("");
  const [voucherInput, setVoucherInput] = useState("");
  const [appliedVoucher, setAppliedVoucher] = useState<string | null>(null);
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const voucherData = appliedVoucher ? PARTNER_VOUCHERS[appliedVoucher] : null;
  const discount =
    voucherData && subtotal >= voucherData.minOrder ? voucherData.amount : 0;
  const shippingFee = deliveryMethod === "pickup" || subtotal >= 5000000 || subtotal === 0 ? 0 : 40000;
  const grandTotal = Math.max(0, subtotal - discount + shippingFee);

  function handleApplyVoucher() {
    const code = voucherInput.trim().toUpperCase();
    if (!code) return;
    const found = PARTNER_VOUCHERS[code];
    if (!found) {
      pushToast("Mã giảm giá không hợp lệ (Thử: VUAN500, GAMING200, FREESHIP)", "error");
      return;
    }
    if (subtotal < found.minOrder) {
      pushToast(`Mã ${code} áp dụng cho đơn từ ${formatVND(found.minOrder)}`, "error");
      return;
    }
    setAppliedVoucher(code);
    pushToast(`Đã áp dụng mã ${code}: ${found.label}`);
  }

  function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (cart.length === 0) {
      pushToast("Giỏ hàng đang trống", "error");
      return;
    }
    if (!fullName.trim() || !phone.trim()) {
      pushToast("Vui lòng nhập đầy đủ họ tên và số điện thoại", "error");
      return;
    }
    if (deliveryMethod === "shipping" && !address.trim()) {
      pushToast("Vui lòng nhập địa chỉ giao hàng", "error");
      return;
    }

    const id = `VA-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${Math.floor(10 + Math.random() * 89)}`;
    const branch = SHOWROOMS.find((s) => s.id === pickupBranch) ?? SHOWROOMS[0];
    const payLabel = PAYMENT_OPTIONS.find((p) => p.id === paymentId)?.label ?? "COD";

    const newOrder: OrderRecord = {
      id,
      createdAt: `${new Date().toLocaleDateString("vi-VN")} · Vừa xong`,
      status: "confirmed",
      statusLabel: "Đã xác nhận đơn hàng",
      stepIndex: 0,
      estimatedDelivery:
        deliveryMethod === "pickup" ? "Sẵn sàng sau 90 phút" : "Trong vòng 2H (nội thành)",
      customerName: fullName.trim(),
      phone: phone.trim(),
      address:
        deliveryMethod === "pickup"
          ? `${branch.address} (Nhận tại Showroom)`
          : address.trim(),
      deliveryMethod,
      paymentMethod: payLabel,
      shippingFee,
      discount,
      total: grandTotal,
      items: cart.map((i) => ({
        productId: i.productId,
        slug: i.slug,
        name: i.name,
        image: i.image,
        variantLabel: i.variantLabel,
        price: i.price,
        quantity: i.quantity,
      })),
      timeline: [
        {
          time: "Vừa xong",
          title: "Đã tiếp nhận đơn hàng mới",
          detail: note ? `Ghi chú: ${note}` : "Hệ thống PC Vũ An đã ghi nhận và chuẩn bị xử lý.",
          done: true,
        },
      ],
    };

    placeOrder(newOrder);
    setSubmittedOrderId(id);
    pushToast(`Đặt hàng thành công! Mã đơn: #${id}`);
  }

  if (submittedOrderId) {
    return (
      <div className="max-w-3xl mx-auto px-gutter-md lg:px-page-margin py-16 text-center">
        <div className="p-8 rounded-md bg-pure-white border border-light-outline-variant flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-success/15 text-success flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <h1 className="font-headline text-headline-md text-light-on-surface">
            ĐẶT HÀNG THÀNH CÔNG
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant">
            Cảm ơn bạn đã đặt hàng demo tại PC Vũ An. Mã đơn hàng của bạn là{" "}
            <strong className="text-electric-blue tabular-nums">#{submittedOrderId}</strong>.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href={`/tra-cuu-don-hang?code=${encodeURIComponent(submittedOrderId)}`}
              className="px-5 py-2.5 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container"
            >
              Tra cứu đơn hàng ngay
            </Link>
            <Link
              href="/san-pham"
              className="px-5 py-2.5 rounded-DEFAULT border border-light-outline text-light-on-surface font-body text-label-lg hover:border-electric-blue"
            >
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-lg">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 font-body text-label-md text-light-on-surface-variant flex items-center gap-2">
        <Link href="/" className="hover:text-electric-blue">
          Trang chủ
        </Link>
        <span>/</span>
        <span className="text-light-on-surface font-medium">Giỏ hàng &amp; Đặt hàng</span>
      </nav>

      {/* Header & Stepper */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-gutter-lg">
        <h1 className="font-headline text-[24px] sm:text-headline-lg text-light-on-surface">
          GIỎ HÀNG &amp; ĐẶT HÀNG
        </h1>
        <div className="flex items-center gap-2 sm:gap-4 font-label text-label-sm">
          {[
            { num: 1, label: "Giỏ hàng", active: true },
            { num: 2, label: "Thông tin giao hàng", active: cart.length > 0 },
            { num: 3, label: "Xác nhận", active: false },
          ].map((s, idx) => (
            <div key={s.num} className="flex items-center gap-2">
              {idx > 0 && <span className="w-6 h-px bg-light-outline" aria-hidden="true" />}
              <span
                className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center font-semibold tabular-nums",
                  s.active
                    ? "bg-electric-blue text-pure-white"
                    : "bg-light-surface-container-high text-light-on-surface-variant"
                )}
              >
                {s.num}
              </span>
              <span className="hidden sm:inline text-light-on-surface">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="p-12 rounded-md bg-pure-white border border-light-outline-variant text-center flex flex-col items-center gap-4">
          <ShoppingCart className="w-12 h-12 text-light-on-surface-variant/60" aria-hidden="true" />
          <p className="font-headline text-title-lg text-light-on-surface">
            Giỏ hàng của bạn đang trống
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Khám phá ngay PC Gaming, Laptop chính hãng hoặc tự xây dựng cấu hình theo nhu cầu.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/san-pham"
              className="px-5 py-2.5 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg"
            >
              Xem sản phẩm
            </Link>
            <Link
              href="/build-pc"
              className="px-5 py-2.5 rounded-DEFAULT border border-electric-blue text-electric-blue font-headline text-label-lg"
            >
              Tự Build PC
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          {/* Left Column */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            {/* Cart Items */}
            <div className="p-4 sm:p-5 rounded-md bg-pure-white border border-light-outline-variant">
              <h2 className="font-headline text-title-lg text-light-on-surface mb-4">
                Sản phẩm trong giỏ ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <div className="flex flex-col divide-y divide-light-outline-variant">
                {cart.map((item) => (
                  <div key={item.key} className="py-4 first:pt-0 last:pb-0 flex gap-3 sm:gap-4 items-start">
                    <Link
                      href={`/san-pham/${item.slug}`}
                      className="relative w-20 h-20 rounded border border-light-outline-variant bg-pure-white shrink-0 overflow-hidden"
                    >
                      <SmoothImage
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-contain p-1.5"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/san-pham/${item.slug}`}
                        className="font-headline text-body-md sm:text-title-md text-light-on-surface hover:text-electric-blue line-clamp-2"
                      >
                        {item.name}
                      </Link>
                      {item.variantLabel && (
                        <p className="font-label text-label-sm text-light-on-surface-variant mt-0.5">
                          {item.variantLabel}
                        </p>
                      )}
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-DEFAULT border border-light-outline">
                          <button
                            type="button"
                            aria-label="Giảm số lượng"
                            onClick={() => updateCartQty(item.key, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-light-surface"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center font-headline text-label-lg tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Tăng số lượng"
                            onClick={() => updateCartQty(item.key, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-light-surface"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-headline text-title-md text-error tabular-nums">
                            {formatVND(item.price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            aria-label={`Xóa ${item.name}`}
                            onClick={() => removeFromCart(item.key)}
                            className="p-1.5 rounded text-light-on-surface-variant hover:text-error hover:bg-error/10"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Info */}
            <div className="p-4 sm:p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-4">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Thông tin người nhận &amp; Giao hàng
              </h2>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("shipping")}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 p-3 rounded-DEFAULT border font-headline text-label-lg transition-colors",
                    deliveryMethod === "shipping"
                      ? "border-electric-blue bg-light-primary-container/40 text-dark-primary-container"
                      : "border-light-outline text-light-on-surface-variant hover:border-electric-blue"
                  )}
                >
                  <Truck className="w-4 h-4" aria-hidden="true" />
                  <span>Giao hàng tận nơi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("pickup")}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 p-3 rounded-DEFAULT border font-headline text-label-lg transition-colors",
                    deliveryMethod === "pickup"
                      ? "border-electric-blue bg-light-primary-container/40 text-dark-primary-container"
                      : "border-light-outline text-light-on-surface-variant hover:border-electric-blue"
                  )}
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Nhận tại Showroom</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="checkout-name" className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                    Họ và tên *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md focus:border-electric-blue focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                    Số điện thoại *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md focus:border-electric-blue focus:outline-none"
                  />
                </div>
              </div>

              {deliveryMethod === "shipping" ? (
                <div>
                  <label htmlFor="checkout-address" className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                    Địa chỉ giao hàng chi tiết *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md focus:border-electric-blue focus:outline-none"
                  />
                </div>
              ) : (
                <div>
                  <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                    Chọn showroom nhận hàng
                  </label>
                  <CustomSelect
                    value={pickupBranch}
                    onChange={setPickupBranch}
                    options={SHOWROOMS.map((s) => ({
                      value: s.id,
                      label: `${s.city} — ${s.address}`,
                    }))}
                  />
                </div>
              )}

              <div>
                <label htmlFor="checkout-note" className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                  Ghi chú đơn hàng (tùy chọn)
                </label>
                <textarea
                  id="checkout-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ví dụ: Giao giờ hành chính, xuất hóa đơn VAT công ty..."
                  className="w-full px-3 py-2 rounded-DEFAULT border border-light-outline font-body text-body-md focus:border-electric-blue focus:outline-none"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="p-4 sm:p-5 rounded-md bg-pure-white border border-light-outline-variant">
              <h2 className="inline-flex items-center gap-2 font-headline text-title-lg text-light-on-surface mb-3">
                <CreditCard className="w-5 h-5 text-electric-blue" aria-hidden="true" />
                <span>Phương thức thanh toán</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PAYMENT_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={cn(
                      "p-3 rounded-DEFAULT border cursor-pointer flex items-start gap-2.5 transition-colors",
                      paymentId === opt.id
                        ? "border-electric-blue bg-light-primary-container/30"
                        : "border-light-outline hover:border-electric-blue/60"
                    )}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      checked={paymentId === opt.id}
                      onChange={() => setPaymentId(opt.id)}
                      className="mt-1 accent-electric-blue"
                    />
                    <div>
                      <p className="font-headline text-label-lg text-light-on-surface">{opt.label}</p>
                      <p className="font-body text-label-sm text-light-on-surface-variant">
                        {opt.desc}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 flex flex-col gap-4">
              {/* Voucher */}
              <div className="p-4 rounded-md bg-pure-white border border-light-outline-variant">
                <h2 className="inline-flex items-center gap-1.5 font-headline text-title-md text-light-on-surface mb-2.5">
                  <Tag className="w-4 h-4 text-electric-blue" aria-hidden="true" />
                  <span>Mã giảm giá PC Vũ An</span>
                </h2>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={voucherInput}
                    onChange={(e) => setVoucherInput(e.target.value)}
                    placeholder="Nhập mã (VD: VUAN500)"
                    className="flex-1 min-w-0 px-3 py-2 rounded-DEFAULT border border-light-outline font-body text-body-md uppercase focus:border-electric-blue focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyVoucher}
                    className="px-4 py-2 rounded-DEFAULT bg-deep-navy text-pure-white font-label text-label-md hover:bg-electric-blue transition-colors shrink-0"
                  >
                    Áp dụng
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setVoucherInput("VUAN500");
                    const found = PARTNER_VOUCHERS["VUAN500"];
                    if (found && subtotal >= found.minOrder) {
                      setAppliedVoucher("VUAN500");
                      pushToast(`Đã áp dụng mã VUAN500: ${found.label}`);
                    } else if (found) {
                      pushToast(`Mã VUAN500 áp dụng cho đơn từ ${formatVND(found.minOrder)}`, "error");
                    }
                  }}
                  className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-electric-blue/30 bg-light-primary-container/30 font-label text-label-sm text-dark-primary-container hover:bg-light-primary-container/60 transition-colors"
                >
                  <span>Dùng mã VUAN500 (-500.000₫)</span>
                </button>
              </div>

              {/* Totals */}
              <div className="p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-3">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Tóm tắt đơn hàng
                </h2>
                <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
                  <span>
                    Tạm tính ({cart.reduce((s, i) => s + i.quantity, 0)} sản phẩm)
                  </span>
                  <span className="tabular-nums text-light-on-surface">{formatVND(subtotal)}</span>
                </div>
                <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
                  <span>Giảm giá voucher</span>
                  <span className={cn("tabular-nums", discount > 0 ? "text-success font-semibold" : "text-light-on-surface")}>
                    {discount > 0 ? `-${formatVND(discount)}` : "0₫"}
                  </span>
                </div>
                <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
                  <span>Phí vận chuyển</span>
                  <span className="tabular-nums text-success font-semibold">
                    {shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee)}
                  </span>
                </div>
                <div className="pt-3 border-t border-light-outline-variant flex items-baseline justify-between">
                  <span className="font-headline text-title-md text-light-on-surface">Tổng thanh toán</span>
                  <span className="font-headline text-[24px] text-error tabular-nums">
                    {formatVND(grandTotal)}
                  </span>
                </div>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  Đã bao gồm VAT · Trả góp 0% từ{" "}
                  <strong className="text-dark-primary-container tabular-nums">
                    {formatVND(Math.round(grandTotal / 12))}/tháng
                  </strong>
                </p>
                <button
                  type="submit"
                  className="mt-1 w-full py-3 rounded bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container transition-colors"
                >
                  HOÀN TẤT ĐẶT HÀNG
                </button>
                <p className="inline-flex items-center justify-center gap-1.5 font-label text-label-sm text-light-on-surface-variant">
                  <Lock className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
                  <span>Thanh toán bảo mật SSL · Đổi mới 15 ngày</span>
                </p>
              </div>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
}
