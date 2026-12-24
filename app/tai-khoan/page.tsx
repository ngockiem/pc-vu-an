import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountClient } from "@/components/AccountClient";
import { TrustBar } from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Tài khoản & Lịch sử đơn hàng",
  description: "Quản lý đơn hàng, cấu hình PC đã lưu và sản phẩm yêu thích tại PC Vũ An.",
};

export default function AccountPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-12 font-body text-light-on-surface-variant">
            Đang tải thông tin tài khoản...
          </div>
        }
      >
        <AccountClient />
      </Suspense>
      <TrustBar />
    </>
  );
}
