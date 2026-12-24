import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderTrackingClient } from "@/components/OrderTrackingClient";
import { TrustBar } from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Tra cứu đơn hàng",
  description: "Kiểm tra trạng thái lắp ráp, kiểm thử Stress Test và giao hàng 2H tại PC Vũ An.",
};

export default function OrderTrackingPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-12 font-body text-light-on-surface-variant">
            Đang tải công cụ tra cứu...
          </div>
        }
      >
        <OrderTrackingClient />
      </Suspense>
      <TrustBar />
    </>
  );
}
