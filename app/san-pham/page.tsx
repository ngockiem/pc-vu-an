import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogClient } from "@/components/CatalogClient";
import { TrustBar } from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Danh mục sản phẩm",
  description:
    "Khám phá toàn bộ PC Gaming, PC Văn phòng, Laptop chính hãng, Linh kiện máy tính, Màn hình và Gaming Gear tại PC Vũ An.",
};

export default function CatalogPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-12 font-body text-light-on-surface-variant">
            Đang tải danh mục sản phẩm...
          </div>
        }
      >
        <CatalogClient />
      </Suspense>
      <TrustBar />
    </>
  );
}
