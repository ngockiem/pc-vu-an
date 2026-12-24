"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Cpu,
  Heart,
  LogIn,
  LogOut,
  Package,
  User,
} from "lucide-react";
import { BUILDER_PARTS, PRODUCTS } from "@/lib/data";
import { cn, formatVND, getInitials, getShortName } from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { useStore } from "./StoreProvider";

type AccountTab = "orders" | "builds" | "wishlist" | "profile";

export function AccountClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") || "orders";
  const [tab, setTab] = useState<AccountTab>(
    ["orders", "builds", "wishlist", "profile"].includes(tabParam)
      ? (tabParam as AccountTab)
      : "orders"
  );

  useEffect(() => {
    if (["orders", "builds", "wishlist", "profile"].includes(tabParam)) {
      setTab(tabParam as AccountTab);
    }
  }, [tabParam]);

  const { hydrated, user, logout, updateProfile, orders, savedBuilds, wishlist, loadBuild } =
    useStore();
  const [profileName, setProfileName] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profileAddress, setProfileAddress] = useState("");

  useEffect(() => {
    if (!user) return;
    setProfileName(user.name);
    setProfilePhone(user.phone);
    setProfileEmail(user.email);
    setProfileAddress(user.address);
  }, [user]);

  const wishedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    updateProfile({
      name: profileName.trim() || user?.name || "",
      phone: profilePhone.trim(),
      email: profileEmail.trim(),
      address: profileAddress.trim(),
    });
  }

  if (hydrated && !user) {
    return (
      <div className="max-w-xl mx-auto px-gutter-md lg:px-page-margin py-16">
        <div className="p-8 rounded-md bg-pure-white border border-light-outline-variant text-center flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-light-primary-container text-electric-blue flex items-center justify-center">
            <User className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Bạn chưa đăng nhập
            </h1>
            <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
              Đăng nhập để xem lịch sử đơn hàng, cấu hình Build PC đã lưu và danh sách yêu thích.
            </p>
          </div>
          <Link
            href="/dang-nhap?next=/tai-khoan"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container transition-colors"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Đăng nhập ngay</span>
          </Link>
        </div>
      </div>
    );
  }

  const displayName = user?.name || profileName || "Khách hàng";
  const initials = getInitials(displayName);
  const shortName = getShortName(displayName);

  return (
    <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-lg">
      <nav aria-label="Breadcrumb" className="mb-4 font-body text-label-md text-light-on-surface-variant flex items-center gap-2">
        <Link href="/" className="hover:text-electric-blue">
          Trang chủ
        </Link>
        <span>/</span>
        <span className="text-light-on-surface font-medium">Tài khoản</span>
      </nav>

      {/* Member Header */}
      <div className="rounded-md bg-deep-navy text-pure-white p-5 sm:p-gutter-lg mb-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-dark-outline">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-electric-blue text-pure-white flex items-center justify-center font-headline text-headline-md shrink-0">
            {initials}
          </div>
          <div>
            <h1 className="font-headline text-[22px] sm:text-headline-md">
              {displayName}{" "}
              <span className="font-body text-body-md text-tech-cyan">({shortName})</span>
            </h1>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Thành viên PC Vũ An · {user?.tier || "Gold Member"}
            </p>
            <button
              type="button"
              onClick={logout}
              className="mt-1.5 inline-flex items-center gap-1.5 font-label text-label-sm text-dark-on-surface-variant hover:text-pure-white transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="px-4 py-2 rounded bg-dark-surface-container border border-dark-outline">
            <p className="font-headline text-title-lg text-tech-cyan tabular-nums">{orders.length}</p>
            <p className="font-label text-[11px] text-dark-on-surface-variant">Đơn hàng</p>
          </div>
          <div className="px-4 py-2 rounded bg-dark-surface-container border border-dark-outline">
            <p className="font-headline text-title-lg text-tech-cyan tabular-nums">{savedBuilds.length}</p>
            <p className="font-label text-[11px] text-dark-on-surface-variant">Cấu hình</p>
          </div>
          <div className="px-4 py-2 rounded bg-dark-surface-container border border-dark-outline">
            <p className="font-headline text-title-lg text-tech-cyan tabular-nums">{wishlist.length}</p>
            <p className="font-label text-[11px] text-dark-on-surface-variant">Yêu thích</p>
          </div>
        </div>
      </div>

      {/* Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <aside className="lg:col-span-3">
          <div className="p-2 rounded-md bg-pure-white border border-light-outline-variant flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
            {[
              { key: "orders" as const, label: "Lịch sử đơn hàng", icon: Package },
              { key: "builds" as const, label: `Cấu hình đã lưu (${savedBuilds.length})`, icon: Cpu },
              { key: "wishlist" as const, label: `Yêu thích (${wishlist.length})`, icon: Heart },
              { key: "profile" as const, label: "Thông tin cá nhân", icon: User },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                  "flex items-center gap-2.5 px-3.5 py-2.5 rounded-DEFAULT font-body text-label-lg whitespace-nowrap text-left transition-colors",
                  tab === key
                    ? "bg-electric-blue text-pure-white"
                    : "text-light-on-surface-variant hover:bg-light-surface hover:text-light-on-surface"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {tab === "orders" && (
            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Lịch sử đơn hàng
              </h2>
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 sm:p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-light-outline-variant">
                    <div>
                      <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                        Đơn hàng #{order.id}
                      </span>
                      <span className="ml-2 font-label text-label-sm text-light-on-surface-variant">
                        {order.createdAt}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-light-primary-container text-dark-primary-container font-label text-label-sm font-semibold">
                      {order.statusLabel}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {order.items.map((i) => `${i.name} (×${i.quantity})`).join(" · ")}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="font-headline text-title-lg text-error tabular-nums">
                      {formatVND(order.total)}
                    </span>
                    <Link
                      href={`/tra-cuu-don-hang?code=${encodeURIComponent(order.id)}`}
                      className="px-3.5 py-2 rounded-DEFAULT border border-electric-blue text-electric-blue font-label text-label-md hover:bg-light-primary-container/30"
                    >
                      Xem hành trình
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "builds" && (
            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Cấu hình Build PC đã lưu ({savedBuilds.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedBuilds.map((b) => {
                  const partObjects = Object.values(b.parts)
                    .map((id) => BUILDER_PARTS.find((p) => p.id === id))
                    .filter(Boolean);
                  const total = partObjects.reduce((s, p) => s + (p?.price ?? 0), 0);
                  return (
                    <div
                      key={b.id}
                      className="p-5 rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="px-2 py-0.5 rounded bg-light-surface text-electric-blue font-label text-[11px] font-semibold">
                            {b.tag}
                          </span>
                          <h3 className="mt-1 font-headline text-title-md text-light-on-surface">
                            {b.name}
                          </h3>
                        </div>
                        <span className="font-label text-[11px] text-light-on-surface-variant">
                          {b.updatedAt}
                        </span>
                      </div>
                      <ul className="font-body text-label-md text-light-on-surface-variant flex flex-col gap-1">
                        {partObjects.slice(0, 4).map((p) => (
                          <li key={p?.id} className="truncate">
                            • {p?.name}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                        <span className="font-headline text-title-lg text-error tabular-nums">
                          {formatVND(total)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            loadBuild(b.parts);
                            router.push("/build-pc");
                          }}
                          className="px-3.5 py-2 rounded-DEFAULT bg-electric-blue text-pure-white font-label text-label-md hover:bg-dark-primary-container"
                        >
                          Mở trong Build PC
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === "wishlist" && (
            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Sản phẩm yêu thích ({wishedProducts.length})
              </h2>
              {wishedProducts.length === 0 ? (
                <div className="p-8 rounded-md bg-pure-white border border-light-outline-variant text-center">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Bạn chưa lưu sản phẩm yêu thích nào.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-gutter-md">
                  {wishedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "profile" && (
            <form
              onSubmit={handleSaveProfile}
              className="p-5 sm:p-gutter-lg rounded-md bg-pure-white border border-light-outline-variant flex flex-col gap-4"
            >
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Thông tin cá nhân &amp; Sổ địa chỉ
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="acc-name" className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                    Họ và tên
                  </label>
                  <input
                    id="acc-name"
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md focus:border-electric-blue focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="acc-phone" className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                    Số điện thoại
                  </label>
                  <input
                    id="acc-phone"
                    type="tel"
                    value={profilePhone}
                    onChange={(e) => setProfilePhone(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md focus:border-electric-blue focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="acc-email" className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                  Email
                </label>
                <input
                  id="acc-email"
                  type="email"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md focus:border-electric-blue focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="acc-address" className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                  Địa chỉ mặc định
                </label>
                <input
                  id="acc-address"
                  type="text"
                  value={profileAddress}
                  onChange={(e) => setProfileAddress(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md focus:border-electric-blue focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-fit inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Lưu thay đổi</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
