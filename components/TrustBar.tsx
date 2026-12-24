import { BadgeCheck, Headphones, Shield, Truck } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: BadgeCheck,
    title: "Sản phẩm chính hãng",
    description: "100% hàng mới nguyên seal, đầy đủ hóa đơn VAT.",
  },
  {
    icon: Shield,
    title: "Bảo hành uy tín",
    description: "Đổi mới 15 ngày đầu, bảo hành chính hãng 36 tháng.",
  },
  {
    icon: Headphones,
    title: "Tư vấn kỹ thuật",
    description: "Kỹ thuật viên hỗ trợ build cấu hình & cài đặt miễn phí.",
  },
  {
    icon: Truck,
    title: "Giao hàng toàn quốc",
    description: "Giao hỏa tốc nội thành 2H, đóng gói chống sốc an toàn.",
  },
];

export function TrustBar() {
  return (
    <section
      id="support"
      aria-label="Cam kết dịch vụ PC Vũ An"
      className="bg-light-surface py-gutter-xl border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {TRUST_ITEMS.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="p-gutter-md rounded-md bg-pure-white border border-light-outline-variant flex items-start gap-gutter-sm"
          >
            <div className="w-10 h-10 rounded-md bg-light-primary-container/50 text-dark-primary-container flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-headline text-title-md text-light-on-surface">{title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
