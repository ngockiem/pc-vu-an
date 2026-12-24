import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginClient } from "@/components/LoginClient";
import { TrustBar } from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Đăng nhập & Đăng ký",
  description:
    "Đăng nhập tài khoản thành viên PC Vũ An để quản lý đơn hàng, lưu cấu hình Build PC và nhận ưu đãi độc quyền.",
};

export default function LoginPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-12 font-body text-light-on-surface-variant">
            Đang tải trang đăng nhập...
          </div>
        }
      >
        <LoginClient />
      </Suspense>
      <TrustBar />
    </>
  );
}
