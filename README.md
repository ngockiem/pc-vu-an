# PC Vũ An — Website Thương Mại Điện Tử (Bản Demo)

> **Lưu ý:** Đây là **trang web mẫu (demo)** thuộc bộ sản phẩm của **[NK làm web](https://nklamweb.com)**. Toàn bộ thông tin liên hệ (hotline `1900 0000`, email `lienhe@nklamweb.com`), sản phẩm, giá bán, đơn hàng và tài khoản trên website chỉ mang tính chất minh họa.

Website demo trực tuyến: **https://pc-vu-an.nklamweb.com**

---

## 1. Tổng quan dự án

**PC Vũ An** là giao diện website bán lẻ máy tính để bàn, PC Gaming, Workstation, Laptop, linh kiện và phụ kiện công nghệ được xây dựng bằng **Next.js (App Router)**, **TypeScript** và **Tailwind CSS v4**. Dự án tối ưu cả trải nghiệm desktop lẫn di động và sẵn sàng xuất tĩnh (**Static Export**) để triển khai miễn phí trên **GitHub Pages**.

---

## 2. Các trang & tính năng chính

| Trang | Đường dẫn | Mô tả |
| --- | --- | --- |
| Trang chủ | `/` | Hero slider, Flash Sale kèm đếm ngược, danh mục nổi bật, khu vực trưng bày sản phẩm theo tab, tin tức công nghệ. |
| Danh mục sản phẩm | `/san-pham` | Lọc theo danh mục, nhu cầu, thương hiệu, khoảng giá (đồng bộ trực tiếp query URL), sắp xếp & phân trang. |
| Chi tiết sản phẩm | `/san-pham/[slug]` | Gallery ảnh, chọn cấu hình RAM/SSD & gói bảo hành, nút mua/thêm giỏ tối ưu mobile, tab **Mô tả / Thông số / Đánh giá** (tính số đánh giá thực tế), cấu hình tóm tắt dễ đọc. |
| Build PC theo yêu cầu | `/build-pc` | Chọn linh kiện tương thích, ước tính tổng giá cấu hình & thêm vào giỏ hàng. |
| Giỏ hàng | `/gio-hang` | Quản lý số lượng, áp mã ưu đãi demo, tính tổng tiền & form đặt hàng nhanh (lưu `localStorage`). |
| Tra cứu đơn hàng | `/tra-cuu-don-hang` | Tra cứu trạng thái đơn hàng mẫu theo mã đơn hoặc số điện thoại. |
| Bảo hành & Cửa hàng | `/bao-hanh-cua-hang` | Kiểm tra bảo hành theo serial demo và danh sách showroom. |
| Hướng dẫn mua hàng & Trả góp | `/huong-dan-mua-hang` | Công cụ tính trả góp 0% trực quan và hướng dẫn mua hàng. |
| Tin tức công nghệ | `/tin-tuc`, `/tin-tuc/[slug]` | Danh sách và nội dung chi tiết bài viết tư vấn cấu hình, benchmark phần cứng. |
| Đăng nhập & Tài khoản | `/dang-nhap`, `/tai-khoan` | Luồng đăng nhập demo, hiển thị avatar 2 ký tự và tên viết tắt trên header. |

Các tính năng dùng chung nổi bật:
- Thanh thông báo bản quyền demo (`.demo-notice`) cố định trên cùng của mọi trang, dẫn tới **[NK làm web](https://nklamweb.com)**.
- Header `sticky top-0` với mega menu đồng bộ font **Be Vietnam Pro**, thanh tìm kiếm gợi ý trực tiếp và menu di động dạng ngăn kéo trượt từ bên phải gọn trong một màn hình.
- Tối ưu ảnh mượt mà với `SmoothImage` (fade-in, lazy-load dưới màn hình đầu, `priority` cho Hero) và hỗ trợ custom image loader khi xuất tĩnh.

---

## 3. Công nghệ sử dụng

- **Framework:** Next.js 15.5.7 (App Router)
- **Ngôn ngữ:** TypeScript 5.8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, `tailwind-merge` với cấu hình `extendTailwindMerge`)
- **Animation:** `motion` (`motion/react`)
- **Icons:** `lucide-react`
- **Fonts:** `Space Grotesk`, `Be Vietnam Pro`, `Inter` (qua `next/font/google`)
- **Lưu trữ phía client:** `localStorage` (giỏ hàng, yêu thích, cấu hình Build PC, trạng thái đăng nhập demo)
- **Triển khai:** GitHub Actions + GitHub Pages (Static Export)

---

## 4. Hướng dẫn chạy local

### Cài đặt phụ thuộc
```bash
npm install
```

### Chạy môi trường phát triển
```bash
npm run dev
```
Mở trình duyệt tại `http://localhost:3000`.

### Kiểm tra lint & build tiêu chuẩn
```bash
npm run lint
npm run build
```

### Build xuất tĩnh cho GitHub Pages
```bash
npm run build:gh-pages
```
Lệnh này thiết lập `GITHUB_PAGES=true`, kích hoạt `output: "export"`, `trailingSlash: true` và custom image loader (`lib/image-loader.ts`), sau đó xuất toàn bộ website tĩnh ra thư mục `out/` (kèm `out/CNAME` và `out/.nojekyll`).

> **Ghi chú:** Chế độ `npm run dev` / `npm run build` thông thường **không** bị ảnh hưởng và vẫn giữ nguyên tính năng tối ưu ảnh AVIF/WebP của Next.js.

---

## 5. Hướng dẫn deploy GitHub Pages & cấu hình Cloudflare DNS

### Bước 1: Bật GitHub Pages trong repository
1. Push mã nguồn lên nhánh **`main`**.
2. Vào **Settings → Pages** trên GitHub.
3. Ở mục **Build and deployment → Source**, chọn **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` sẽ tự động chạy mỗi khi có push lên `main` (đã bật `enablement: true` ở bước `actions/configure-pages@v5`).
5. Workflow chủ động không dùng `cache: "npm"` để tránh lỗi `Dependencies lock file is not found` khi repository chưa commit `package-lock.json` (tự động dùng `npm ci` nếu có `package-lock.json`, ngược lại dùng `npm install`).

### Bước 2: Cấu hình tên miền tùy chỉnh (`pc-vu-an.nklamweb.com`)
- File `CNAME` (ở gốc và `public/CNAME`) chứa **tên miền thuần** `pc-vu-an.nklamweb.com` (**không** thêm `https://` vì GitHub Pages chỉ chấp nhận tên miền thuần trong file `CNAME`; giao thức HTTPS được kích hoạt qua tùy chọn **Enforce HTTPS**).
- Vào **Settings → Pages → Custom domain**, nhập `pc-vu-an.nklamweb.com` và nhấn **Save**.

### Bước 3: Cấu hình DNS trên Cloudflare
1. Đăng nhập Cloudflare → chọn domain **`nklamweb.com`** → mục **DNS → Records**.
2. Tạo bản ghi **CNAME**:
   - **Type:** `CNAME`
   - **Name:** `pc-vu-an`
   - **Target:** `<ten-user-hoac-org-github>.github.io`
   - **Proxy status:** **DNS only (tắt đám mây màu cam)** để GitHub Pages có thể xác thực tên miền và cấp chứng chỉ SSL.
3. Quay lại **Settings → Pages** trên GitHub, chờ trạng thái **DNS check successful**.
4. Tích chọn **Enforce HTTPS** để website truy cập an toàn tại `https://pc-vu-an.nklamweb.com`.
5. *(Tùy chọn)* Sau khi HTTPS hoạt động ổn định, bạn có thể giữ nguyên **DNS only** (khuyến nghị cho GitHub Pages) hoặc bật Proxy kèm chế độ SSL **Full (strict)** trên Cloudflare.

---

## 6. Bản quyền & Liên hệ

Sản phẩm giao diện mẫu thuộc hệ sinh thái **[NK làm web](https://nklamweb.com)** — Thiết kế website chuẩn SEO, tốc độ cao và tối ưu chuyển đổi.
- Website: [https://nklamweb.com](https://nklamweb.com)
- Email demo: `lienhe@nklamweb.com`
- Hotline demo: `1900 0000`
