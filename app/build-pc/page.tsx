import type { Metadata } from "next";
import { PcBuilderClient } from "@/components/PcBuilderClient";
import { TrustBar } from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Xây dựng cấu hình PC",
  description:
    "Tự chọn linh kiện PC Gaming & Workstation với công cụ kiểm tra tương thích CPU, Mainboard, RAM và công suất nguồn tại PC Vũ An.",
};

export default function BuildPcPage() {
  return (
    <>
      <PcBuilderClient />
      <TrustBar />
    </>
  );
}
