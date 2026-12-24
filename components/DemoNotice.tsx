import { ExternalLink, Info } from "lucide-react";

export function DemoNotice() {
  return (
    <div
      role="note"
      aria-label="Thông báo bản quyền website demo"
      className="demo-notice w-full text-center text-[11px] sm:text-[13px] leading-tight sm:leading-snug px-2.5 py-1.5 sm:px-3 sm:py-2"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 sm:gap-2">
        <Info className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-tech-cyan shrink-0" aria-hidden="true" />
        <span className="truncate sm:whitespace-normal">
          <span className="hidden sm:inline">Đây là giao diện website demo sản phẩm của </span>
          <span className="sm:hidden">Website demo của </span>
          <a
            href="https://nklamweb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 sm:gap-1 font-semibold text-tech-cyan hover:text-pure-white underline underline-offset-2 transition-colors whitespace-nowrap"
          >
            NK làm web
            <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" aria-hidden="true" />
          </a>
          <span className="hidden sm:inline">. Dữ liệu và đơn hàng hiển thị chỉ mang tính chất minh họa.</span>
          <span className="sm:hidden"> · Dữ liệu minh họa</span>
        </span>
      </div>
    </div>
  );
}
