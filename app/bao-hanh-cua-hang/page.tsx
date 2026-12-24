import type { Metadata } from "next";
import { WarrantyClient } from "@/components/WarrantyClient";
import { TrustBar } from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Chính sách bảo hành & Hệ thống cửa hàng",
  description:
    "Tra cứu thời hạn bảo hành theo Serial, chính sách 1 đổi 1 15 ngày và địa chỉ showroom PC Vũ An tại TP.HCM & Bình Dương.",
};

export default function WarrantyPage() {
  return (
    <>
      <WarrantyClient />
      <TrustBar />
    </>
  );
}
