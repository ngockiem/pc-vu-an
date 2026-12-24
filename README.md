# PC Vũ An — Website Thương Mại Điện Tử (Bản Demo)

> **Lưu ý:** Đây là **trang web mẫu (demo)** thuộc bộ sản phẩm của **[NK làm web](https://nklamweb.com)**. Toàn bộ thông tin liên hệ (hotline `1900 0000`, email `lienhe@nklamweb.com`), sản phẩm, giá bán, đơn hàng và tài khoản trên website chỉ mang tính chất minh họa.

---

## 1. Tổng quan dự án

**PC Vũ An** là giao diện website bán lẻ máy tính để bàn, PC Gaming, Workstation, Laptop, linh kiện và phụ kiện công nghệ được xây dựng bằng **Next.js (App Router)**, **TypeScript** và **Tailwind CSS v4**. Giao diện được thiết kế chuẩn responsive, tối ưu trải nghiệm trên cả máy tính lẫn thiết bị di động.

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
- Thanh thông báo bản quyền demo cố định trên cùng của mọi trang, dẫn tới **[NK làm web](https://nklamweb.com)**.
- Header cố định (`sticky`) với mega menu đồng bộ font **Be Vietnam Pro**, thanh tìm kiếm gợi ý trực tiếp và menu di động dạng ngăn kéo trượt từ bên phải gọn trong một màn hình.
- Hiệu ứng chuyển động mượt mà và tối ưu hiển thị hình ảnh (fade-in, lazy-load dưới màn hình đầu, ưu tiên tải ảnh Hero).

---

## 3. Công nghệ sử dụng

- **Framework:** Next.js 15 (App Router)
- **Ngôn ngữ:** TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, `tailwind-merge`)
- **Animation:** `motion` (`motion/react`)
- **Icons:** `lucide-react`
- **Fonts:** `Space Grotesk`, `Be Vietnam Pro`, `Inter`
- **Lưu trữ phía client:** `localStorage` (giỏ hàng, yêu thích, cấu hình Build PC, trạng thái đăng nhập demo)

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

### Kiểm tra lint & build
```bash
npm run lint
npm run build
```

---

## 5. Bản quyền & Liên hệ

Sản phẩm giao diện mẫu thuộc hệ sinh thái **[NK làm web](https://nklamweb.com)** — Thiết kế website chuẩn SEO, tốc độ cao và tối ưu chuyển đổi.
- Website: [https://nklamweb.com](https://nklamweb.com)
- Email demo: `lienhe@nklamweb.com`
- Hotline demo: `1900 0000`
