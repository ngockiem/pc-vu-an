# Tài liệu Hướng dẫn Gắn Ảnh & Quản lý Asset Retina (3x) — PC Vũ An

Tài liệu này tổng hợp toàn bộ **59 ảnh xuất chuẩn Retina (≥3x)** nằm trong thư mục `images/export/` và ánh xạ chi tiết vị trí gắn vào các màn hình Desktop (`1280px`) và Mobile (`390px`) của hệ thống **PC Vũ An**.

---

## 1. Quy chuẩn hiển thị & Xuất ảnh Retina (Apple Display)

- **Tỷ lệ độ phân giải**: Mọi ảnh đều được xuất ở kích thước tối thiểu **3x kích thước CSS hiển thị** (ví dụ: khung `358×358px` trên mobile xuất tối thiểu `1200×1200px` hoặc `1440×1075px`; banner `1280px` xuất `3840×2144px`).
- **Định dạng & Chất lượng**: `JPEG` tối ưu (`quality=95`), giữ sắc nét khi hiển thị trên màn hình Apple Retina (`@2x`, `@3x`).
- **Quy tắc CSS Container**:
  - **Ảnh sản phẩm nền trắng / studio** (`prod_*`, ảnh chi tiết linh kiện): dùng `object-contain` trên nền `bg-pure-white` (`#FFFFFF`) để không cắt mất chi tiết góc máy/cổng kết nối.
  - **Ảnh banner, danh mục, setup, tin tức, kỹ thuật viên**: dùng `object-cover` kèm `aspect-video` (`16:9`) hoặc `aspect-[4/3]`.

---

## 2. Bảng ánh xạ Ảnh Banner, Dịch vụ & Tin tức

| Tên file (`images/export/`) | Tên Node trên Canvas | Kích thước (px) | Trang & Vị trí gắn |
| :--- | :--- | :--- | :--- |
| `hero_main_banner_background.jpg` | Hero Banner — Main Showroom Background | `3840 × 2144` | Home (Slide 1 Hero Banner) |
| `hero_laptop_banner_background.jpg` | Hero Banner — Laptop & Ultrabook | `3840 × 2144` | Home (Slide 2 Hero Banner), Catalog |
| `hero_components_banner_background.jpg` | Hero Banner — PC Components Showcase | `3840 × 2144` | Home (Slide 3 Hero Banner), Catalog |
| `vietnam_pc_technician_service.jpg` | PC Assembly & Warranty Technician | `2400 × 1340` | Warranty & Store Locations, Home Services |
| `custom_pc_builder_showcase.jpg` | Custom PC Builder Showcase | `2000 × 1493` | Home (PC Builder Banner), PC Builder |
| `office_workstation_pc_setup.jpg` | Office & Business PC Setup | `1800 × 1005` | Home (Danh mục PC Văn phòng / Setup) |
| `news_pc_gaming_build_guide.jpg` | News — PC Gaming 2K 4K Build Guide | `2100 × 1172` | Home (Bài nổi bật), Article Detail |
| `news_rtx_5070_ti_review.jpg` | News — RTX 5070 Ti Performance Review | `1800 × 1344` | Home (List tin tức), Article Detail (Liên quan) |
| `news_cpu_comparison_ryzen_core.jpg` | News — CPU Comparison Ryzen vs Core | `1800 × 1344` | Home (List tin tức), Article Detail (Liên quan) |

---

## 3. Bảng ánh xạ Ảnh Danh mục (9 Danh mục)

| Tên file (`images/export/`) | Tên Node trên Canvas | Kích thước (px) | Danh mục tương ứng |
| :--- | :--- | :--- | :--- |
| `category_desktop_pc.jpg` | Category — Desktop PC | `1200 × 896` | PC Gaming & Máy tính để bàn |
| `category_laptop_notebook.jpg` | Category — Laptop & Ultrabook | `1200 × 896` | Laptop Chính hãng |
| `category_pc_components.jpg` | Category — PC Components | `1200 × 896` | Linh kiện máy tính |
| `category_processor_cpu.jpg` | Category — Processor (CPU) | `1200 × 896` | Bộ vi xử lý (CPU) |
| `category_graphics_card_vga.jpg` | Category — Graphics Card (VGA) | `1200 × 896` | Card đồ họa (VGA) |
| `category_memory_ram_ssd.jpg` | Category — RAM & NVMe SSD | `1200 × 896` | RAM DDR5 & Ổ cứng SSD NVMe |
| `category_gaming_monitors.jpg` | Category — Gaming Monitors | `1200 × 896` | Màn hình Gaming 2K / 4K |
| `category_gaming_gear.jpg` | Category — Gaming Gear | `1200 × 896` | Bàn phím, Chuột, Tai nghe |
| `category_pc_accessories.jpg` | Category — PC Accessories | `1200 × 896` | Phụ kiện & Hub chuyển đổi |

---

## 4. Bảng ánh xạ Ảnh Sản phẩm Chính & Ảnh Chi tiết Gallery

| Sản phẩm | Ảnh chính (`images/export/`) | Ảnh chi tiết / Góc phụ (`images/export/`) |
| :--- | :--- | :--- |
| **PC Gaming Vũ An Glacier White (Ryzen 5 9600X / RTX 5070)** | `glacier_white_gaming_pc_front.jpg` (`1608×1200`) | `glacier_white_gaming_pc_setup.jpg` (`1440×1075`), `aio_liquid_cooling_system.jpg` (`1440×1075`), `rtx_5070_graphics_card.jpg` (`1200×1200`), `glacier_white_gaming_pc_interior_detail.jpg` (`1440×1075`), `glacier_white_gaming_pc_rear_ports.jpg` (`1440×1075`) |
| **PC Gaming Intel Core i5 RTX 5060** | `black_gaming_pc_core_i5_rtx_5060.jpg` (`1440×1075`) | `black_gaming_pc_interior_detail.jpg` (`1440×1075`) |
| **PC Workstation Ryzen 9 RTX 5080** | `workstation_pc_ryzen_9_rtx_5080.jpg` (`1440×1075`) | `workstation_pc_interior_detail.jpg` (`1440×1075`) |
| **PC Office Intel Core i3 Gen 14** | `office_mini_pc_desktop.jpg` (`1440×1075`) | `office_mini_pc_rear_ports.jpg` (`1440×1075`) |
| **ASUS TUF Gaming F16 FX607JV** | `asus_tuf_gaming_f16_laptop.jpg` (`1200×1200`) | `asus_tuf_f16_keyboard_ports_detail.jpg` (`1200×1200`) |
| **ASUS ROG Zephyrus G16 OLED** | `rog_zephyrus_gaming_laptop.jpg` (`1440×1075`) | `rog_zephyrus_side_profile_detail.jpg` (`1440×1075`) |
| **ASUS Zenbook 14 OLED UX3405** | `asus_zenbook_ultrabook_laptop.jpg` (`1440×1075`) | `asus_zenbook_oled_angle_detail.jpg` (`1440×1075`) |
| **Lenovo ThinkBook 14 G7 IML** | `lenovo_thinkbook_business_laptop.jpg` (`1440×1075`) | `lenovo_thinkbook_keyboard_detail.jpg` (`1440×1075`) |
| **VGA MSI GeForce RTX 5070 Ti Gaming Trio OC** | `rtx_5070_graphics_card.jpg` (`1200×1200`) | `rtx_5070_backplate_ports_detail.jpg` (`1200×1200`) |
| **Màn hình LG UltraGear 27GS75Q 27" 2K** | `lg_ultragear_27_2k_monitor.jpg` (`1200×1200`) | `lg_ultragear_27_rear_stand_detail.jpg` (`1200×1200`) |
| **Bàn phím cơ Logitech G Pro X TKL** | `logitech_g_pro_mechanical_keyboard.jpg` (`1200×1200`) | `logitech_g_pro_switches_closeup.jpg` (`1200×1200`) |
| **Chuột Razer Viper V3 Pro Wireless** | `razer_viper_v3_gaming_mouse.jpg` (`1200×1200`) | — |
| **CPU AMD Ryzen 7 9700X (AM5)** | `amd_ryzen_7_9700x_processor.jpg` (`1200×1200`) | — |
| **Mainboard ASUS ROG STRIX B760-F DDR5** | `b760_gaming_motherboard.jpg` (`1200×1200`) | — |
| **SSD Samsung 990 EVO Plus 1TB NVMe** | `samsung_990_evo_nvme_ssd.jpg` (`1200×1200`) | — |
| **RAM Corsair Dominator Titanium 32GB DDR5** *(Trang 2)* | `corsair_dominator_ddr5_ram.jpg` (`1200×1200`) | `corsair_dominator_ddr5_heatsink_detail.jpg` (`1200×1200`) |
| **Nguồn ASUS ROG Strix 850W Gold ATX 3.1** *(Trang 2)* | `rog_strix_850w_atx31_psu.jpg` (`1200×1200`) | `rog_strix_850w_modular_ports_detail.jpg` (`1200×1200`) |
| **Tai nghe HyperX Cloud III Wireless** *(Trang 2)* | `hyperx_cloud_iii_wireless_headset.jpg` (`1200×1200`) | `hyperx_cloud_iii_mic_earcup_detail.jpg` (`1200×1200`) |
| **Màn hình Dell UltraSharp U2724DE 27" QHD** *(Trang 3)* | `dell_ultrasharp_27_qhd_monitor.jpg` (`1200×1200`) | `dell_ultrasharp_27_thunderbolt_ports_detail.jpg` (`1200×1200`) |
| **Vỏ Case NZXT H6 Flow Dual-Chamber** *(Trang 3)* | `nzxt_h6_flow_dual_chamber_case.jpg` (`1440×1075`) | `nzxt_h6_flow_airflow_interior_detail.jpg` (`1440×1075`) |
| **CPU Intel Core Ultra 7 265K (LGA 1851)** *(Trang 3)* | `intel_core_ultra_7_265k_processor.jpg` (`1200×1200`) | `intel_core_ultra_7_265k_box_die_detail.jpg` (`1200×1200`) |

---

## 5. Hướng dẫn gắn vào HTML / CMS

1. **Đường dẫn trong HTML tĩnh**:
   - Từ màn hình trong `screens/<ten-man-hinh>/`: dùng `../../images/export/<ten_file>.jpg` (hoặc đồng bộ `../../images/<ten_file>.jpg`).
2. **Thư viện ảnh trang Chi tiết sản phẩm**:
   - Khung ảnh chính (`#pdp-main-img`) luôn hiển thị ảnh đầu tiên.
   - Mỗi nút thumbnail dùng thuộc tính `data-gallery-src="../../images/export/<ten_file>.jpg"` để chuyển mượt sang các góc chụp nội thất, cổng I/O, và cận cảnh linh kiện.
