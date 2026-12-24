import type { Metadata } from "next";
import { CartClient } from "@/components/CartClient";
import { TrustBar } from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Giỏ hàng & Đặt hàng",
  description: "Hoàn tất đơn hàng PC Gaming, Laptop & Linh kiện chính hãng tại PC Vũ An.",
};

export default function CartPage() {
  return (
    <>
      <CartClient />
      <TrustBar />
    </>
  );
}
