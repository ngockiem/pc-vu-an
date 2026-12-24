"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PRODUCTS, type Product } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";

interface TabDef {
  key: string;
  label: string;
}

const PC_TABS: TabDef[] = [
  { key: "all", label: "Tất cả" },
  { key: "gaming", label: "PC Gaming" },
  { key: "office", label: "PC Văn phòng" },
  { key: "workstation", label: "PC Workstation" },
  { key: "oem", label: "PC Đồng bộ" },
];

const LAPTOP_TABS: TabDef[] = [
  { key: "all", label: "Tất cả" },
  { key: "gaming", label: "Gaming Laptop" },
  { key: "office", label: "Office Laptop" },
  { key: "creator", label: "Creator Laptop" },
  { key: "thin", label: "Thin & Light" },
];

const COMP_TABS: TabDef[] = [
  { key: "all", label: "Tất cả" },
  { key: "cpu", label: "CPU" },
  { key: "vga", label: "VGA" },
  { key: "mainboard", label: "Mainboard" },
  { key: "ram", label: "RAM" },
  { key: "ssd", label: "SSD" },
  { key: "hdd", label: "HDD" },
  { key: "psu", label: "PSU" },
  { key: "cooling", label: "Cooling" },
];

const GEAR_TABS: TabDef[] = [
  { key: "all", label: "Tất cả" },
  { key: "monitor", label: "Màn hình" },
  { key: "keyboard", label: "Bàn phím" },
  { key: "mouse", label: "Chuột" },
  { key: "headset", label: "Tai nghe" },
  { key: "accessory", label: "Gaming Gear" },
];

function matchPcTab(p: Product, tab: string) {
  if (tab === "all") return true;
  if (tab === "gaming") return p.id === "pc-black-5060" || p.id === "pc-glacier-5070";
  if (tab === "office") return p.category === "pc-van-phong";
  if (tab === "workstation") return p.id === "pc-ws-5080";
  if (tab === "oem") return false;
  return true;
}

function matchLaptopTab(p: Product, tab: string) {
  if (tab === "all") return true;
  if (tab === "gaming") return p.id === "laptop-asus-tuf-f16";
  if (tab === "creator") return p.id === "laptop-rog-zephyrus-g16";
  if (tab === "office") return p.id === "laptop-lenovo-tb14";
  if (tab === "thin") return p.id === "laptop-asus-zenbook-14";
  return true;
}

function matchCompTab(p: Product, tab: string) {
  if (tab === "all") {
    return [
      "cpu-amd-r7-9700x",
      "vga-msi-rtx-5070-ti",
      "mb-asus-b760f",
      "ssd-samsung-990-evo-1tb",
    ].includes(p.id);
  }
  const n = p.name.toLowerCase();
  if (tab === "cpu") return n.includes("cpu ");
  if (tab === "vga") return n.includes("vga") || n.includes("rtx");
  if (tab === "mainboard") return n.includes("mainboard");
  if (tab === "ram") return n.includes("ram ");
  if (tab === "ssd") return n.includes("ssd ");
  if (tab === "psu") return n.includes("nguồn") || n.includes("psu");
  return false;
}

function matchGearTab(p: Product, tab: string) {
  if (tab === "all") {
    return [
      "mon-lg-27gs75q",
      "gear-logi-gpro-tkl",
      "gear-razer-viper-v3-pro",
      "acc-hub-usbc-9in1",
    ].includes(p.id);
  }
  if (tab === "monitor") return p.category === "man-hinh";
  if (tab === "keyboard") return p.id === "gear-logi-gpro-tkl";
  if (tab === "mouse") return p.id === "gear-razer-viper-v3-pro";
  if (tab === "headset") return p.id === "gear-hyperx-cloud-3-wireless";
  if (tab === "accessory") return p.category === "phu-kien";
  return true;
}

function TabbedGrid({
  items,
  emptyHref,
  emptyLabel,
}: {
  items: Product[];
  emptyHref: string;
  emptyLabel: string;
}) {
  if (items.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-light-outline bg-pure-white/70 p-gutter-lg text-center">
        <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-sm">
          Sản phẩm thuộc nhóm này đang được cập nhật trên kệ trưng bày.
        </p>
        <Link
          href={emptyHref}
          className="inline-flex items-center px-gutter-md py-gutter-xs rounded bg-electric-blue text-pure-white font-body text-label-lg hover:bg-dark-primary-container transition-colors"
        >
          {emptyLabel}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md items-stretch">
      {items.slice(0, 4).map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export function HomeDesktopPcsSection() {
  const [tab, setTab] = useState("all");
  const allPcs = useMemo(
    () =>
      PRODUCTS.filter((p) =>
        ["pc-black-5060", "pc-glacier-5070", "pc-office-i3", "pc-ws-5080"].includes(p.id)
      ),
    []
  );
  const items = useMemo(() => allPcs.filter((p) => matchPcTab(p, tab)), [allPcs, tab]);

  return (
    <section
      id="desktop-pcs"
      className="bg-pure-white py-section-sm border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <h2 className="border-l-4 border-electric-blue pl-gutter-sm font-headline text-[22px] sm:text-headline-md text-light-on-surface">
              MÁY TÍNH ĐỂ BÀN
            </h2>
            <span className="hidden sm:inline-block font-label text-label-sm text-light-on-surface-variant">
              Bảo hành 36 tháng · Cài sẵn Windows &amp; Driver
            </span>
          </div>
          <div
            className="flex flex-wrap items-center gap-gutter-xs"
            role="tablist"
            aria-label="Phân loại máy tính để bàn"
          >
            {PC_TABS.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.key)}
                  className={cn(
                    "px-gutter-md py-gutter-xs rounded font-body text-label-lg transition-colors",
                    active
                      ? "bg-electric-blue text-pure-white"
                      : "bg-light-surface text-light-on-surface hover:bg-light-primary-container"
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
        <TabbedGrid
          items={items}
          emptyHref="/build-pc"
          emptyLabel="Tự Build PC theo nhu cầu"
        />
      </div>
    </section>
  );
}

export function HomeLaptopsSection() {
  const [tab, setTab] = useState("all");
  const allLaptops = useMemo(() => PRODUCTS.filter((p) => p.category === "laptop"), []);
  const items = useMemo(() => allLaptops.filter((p) => matchLaptopTab(p, tab)), [allLaptops, tab]);

  return (
    <section
      id="laptops"
      className="bg-light-surface py-section-sm border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md mb-gutter-lg">
          <h2 className="border-l-4 border-electric-blue pl-gutter-sm font-headline text-[22px] sm:text-headline-md text-light-on-surface">
            LAPTOP CHÍNH HÃNG
          </h2>
          <div
            className="flex flex-wrap items-center gap-gutter-xs"
            role="tablist"
            aria-label="Phân loại Laptop"
          >
            {LAPTOP_TABS.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.key)}
                  className={cn(
                    "px-gutter-md py-gutter-xs rounded font-body text-label-lg transition-colors",
                    active
                      ? "bg-electric-blue text-pure-white"
                      : "bg-pure-white border border-light-outline-variant text-light-on-surface hover:border-electric-blue"
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
        <TabbedGrid
          items={items}
          emptyHref="/san-pham?category=laptop"
          emptyLabel="Xem tất cả Laptop"
        />
      </div>
    </section>
  );
}

export function HomeComponentsSection() {
  const [tab, setTab] = useState("all");
  const allComponents = useMemo(() => PRODUCTS.filter((p) => p.category === "linh-kien"), []);
  const items = useMemo(
    () => allComponents.filter((p) => matchCompTab(p, tab)),
    [allComponents, tab]
  );

  return (
    <section
      id="components"
      className="bg-pure-white py-section-sm border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md mb-gutter-lg">
          <h2 className="border-l-4 border-electric-blue pl-gutter-sm font-headline text-[22px] sm:text-headline-md text-light-on-surface">
            LINH KIỆN MÁY TÍNH
          </h2>
          <div
            className="flex flex-wrap items-center gap-gutter-xs"
            role="tablist"
            aria-label="Danh mục linh kiện"
          >
            {COMP_TABS.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.key)}
                  className={cn(
                    "px-gutter-sm py-gutter-xs rounded font-body text-label-lg transition-colors",
                    active
                      ? "bg-electric-blue text-pure-white"
                      : "bg-light-surface text-light-on-surface hover:bg-light-primary-container"
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
        <TabbedGrid
          items={items}
          emptyHref="/san-pham?category=linh-kien"
          emptyLabel="Xem tất cả linh kiện"
        />
      </div>
    </section>
  );
}

export function HomeGearSection() {
  const [tab, setTab] = useState("all");
  const allGear = useMemo(
    () =>
      PRODUCTS.filter((p) =>
        ["man-hinh", "gaming-gear", "phu-kien"].includes(p.category)
      ),
    []
  );
  const items = useMemo(() => allGear.filter((p) => matchGearTab(p, tab)), [allGear, tab]);

  return (
    <section
      id="gear"
      className="bg-light-surface py-section-sm border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md mb-gutter-lg">
          <h2 className="border-l-4 border-electric-blue pl-gutter-sm font-headline text-[22px] sm:text-headline-md text-light-on-surface">
            THIẾT BỊ &amp; PHỤ KIỆN
          </h2>
          <div
            className="flex flex-wrap items-center gap-gutter-xs"
            role="tablist"
            aria-label="Danh mục thiết bị và phụ kiện"
          >
            {GEAR_TABS.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.key)}
                  className={cn(
                    "px-gutter-md py-gutter-xs rounded font-body text-label-lg transition-colors",
                    active
                      ? "bg-electric-blue text-pure-white"
                      : "bg-pure-white border border-light-outline-variant text-light-on-surface hover:border-electric-blue"
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
        <TabbedGrid
          items={items}
          emptyHref="/san-pham?category=gaming-gear"
          emptyLabel="Xem tất cả thiết bị & phụ kiện"
        />
      </div>
    </section>
  );
}
