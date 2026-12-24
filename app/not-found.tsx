import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-gutter-md lg:px-page-margin py-20 text-center">
      <div className="p-10 rounded-md bg-pure-white border border-light-outline-variant flex flex-col items-center gap-4">
        <span className="font-headline text-[48px] leading-none text-electric-blue tabular-nums">
          404
        </span>
        <h1 className="font-headline text-headline-md text-light-on-surface">
          Không tìm thấy trang bạn yêu cầu
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Đường dẫn có thể đã được thay đổi hoặc sản phẩm tạm ngừng hiển thị.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container transition-colors"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>Quay về Trang chủ</span>
        </Link>
      </div>
    </div>
  );
}
