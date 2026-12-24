import type { Metadata } from "next";
import { BuyingGuideClient } from "@/components/BuyingGuideClient";
import { TrustBar } from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Hướng dẫn mua hàng & Trả góp 0%",
  description:
    "Quy trình mua hàng, phương thức thanh toán, chính sách giao nhanh 2H và công cụ dự toán trả góp 0% tại PC Vũ An.",
};

export default function BuyingGuidePage() {
  return (
    <>
      <BuyingGuideClient />
      <TrustBar />
    </>
  );
}
