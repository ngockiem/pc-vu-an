export type ProductCategory =
  | "pc-gaming"
  | "pc-van-phong"
  | "laptop"
  | "linh-kien"
  | "man-hinh"
  | "gaming-gear"
  | "phu-kien";

export type UsageTag = "gaming" | "van-phong" | "do-hoa" | "hoc-tap" | "creator";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductVariantOption {
  id: string;
  label: string;
  deltaPrice: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  shortName: string;
  brand: string;
  category: ProductCategory;
  categoryLabel: string;
  usage: UsageTag[];
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewsCount: number;
  soldCount: number;
  stockStatus: string;
  warranty: string;
  badge?: string;
  isHotDeal?: boolean;
  dealRemaining?: number;
  dealTotal?: number;
  image: string;
  gallery: string[];
  imageFit: "contain" | "cover";
  shortSpecs: string[];
  specs: ProductSpec[];
  description: {
    lead: string;
    highlights: { title: string; body: string; image?: string }[];
  };
  gifts: string[];
  ramSsdOptions?: ProductVariantOption[];
  warrantyOptions?: ProductVariantOption[];
  reviews?: {
    author: string;
    date: string;
    rating: number;
    comment: string;
    verified: boolean;
  }[];
  pageNumber: 1 | 2 | 3;
}

export interface CategoryItem {
  id: string;
  slug: string;
  label: string;
  image: string;
  href: string;
  count: string;
}

export interface HeroSlide {
  id: number;
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  meta?: string[];
  image: string;
  alt: string;
  thumbTitle: string;
  thumbSubtitle: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  lead: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
  featuredProductSlug: string;
}

export interface BuilderPart {
  id: string;
  slot: BuilderSlotKey;
  name: string;
  brand: string;
  price: number;
  image: string;
  specText: string;
  socket?: "AM5" | "LGA1700" | "LGA1851";
  ramType?: "DDR5" | "DDR4";
  wattage?: number;
  psuWatts?: number;
  formFactor?: "ATX" | "mATX";
}

export type BuilderSlotKey =
  | "cpu"
  | "mainboard"
  | "vga"
  | "ram"
  | "ssd"
  | "psu"
  | "case"
  | "cooling"
  | "monitor";

export interface BuilderSlotMeta {
  key: BuilderSlotKey;
  label: string;
  shortLabel: string;
  required: boolean;
}

export interface SavedBuild {
  id: string;
  name: string;
  tag: string;
  updatedAt: string;
  parts: Partial<Record<BuilderSlotKey, string>>;
}

export interface OrderItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  variantLabel?: string;
  price: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: "confirmed" | "assembling" | "qc" | "shipping" | "delivered";
  statusLabel: string;
  stepIndex: number;
  estimatedDelivery: string;
  customerName: string;
  phone: string;
  address: string;
  deliveryMethod: "shipping" | "pickup";
  paymentMethod: string;
  shippingFee: number;
  discount: number;
  total: number;
  items: OrderItem[];
  timeline: {
    time: string;
    title: string;
    detail: string;
    done: boolean;
  }[];
}

export interface Showroom {
  id: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  hotline: string;
  services: string[];
  mapUrl: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    eyebrow: "Chiến dịch Gaming 2026",
    titleLine1: "NÂNG TẦM TRẢI NGHIỆM",
    titleHighlight: "GAMING ĐỈNH CAO",
    description:
      "Khám phá những bộ PC Gaming lắp ráp sẵn chuẩn kỹ thuật, tối ưu hiệu năng 2K/4K cùng chế độ bảo hành chính hãng đến 36 tháng.",
    primaryCta: { label: "KHÁM PHÁ NGAY", href: "/san-pham?category=pc-gaming" },
    secondaryCta: { label: "Tự Build Cấu Hình", href: "/build-pc" },
    meta: [
      "Trả góp 0% lãi suất",
      "Bảo hành 36 tháng",
      "Giao nhanh nội thành 2H",
    ],
    image: "/images/hero_banner_main_showroom_background.webp",
    alt: "Bộ PC Gaming cao cấp với tản nhiệt nước và màn hình cong tại showroom PC Vũ An",
    thumbTitle: "PC Gaming Hiệu Năng Cao",
    thumbSubtitle: "RTX 50 Series · Trả góp 0%",
  },
  {
    id: 1,
    eyebrow: "Laptop Chính Hãng · Trả Góp 0%",
    titleLine1: "CÔNG NGHỆ MẠNH MẼ",
    titleHighlight: "CHO MỌI HÀNH TRÌNH",
    description:
      "Laptop chính hãng, hiệu năng mạnh mẽ, đáp ứng mọi nhu cầu từ Gaming, Sáng tạo nội dung đến Văn phòng di động.",
    primaryCta: { label: "XEM LAPTOP", href: "/san-pham?category=laptop" },
    secondaryCta: { label: "Tính trả góp 0%", href: "/huong-dan-mua-hang#installment-section" },
    image: "/images/hero_banner_laptop_ultrabook.webp",
    alt: "Laptop hiệu năng cao chính hãng ASUS, Lenovo tại PC Vũ An",
    thumbTitle: "Laptop Chính Hãng 2026",
    thumbSubtitle: "Gaming, Văn phòng & Creator",
  },
  {
    id: 2,
    eyebrow: "Linh Kiện Phần Cứng Mới Nhất",
    titleLine1: "NÂNG CẤP SỨC MẠNH",
    titleHighlight: "HỆ THỐNG CỦA BẠN",
    description:
      "CPU, GPU và linh kiện máy tính từ những thương hiệu hàng đầu: ASUS, MSI, NVIDIA, AMD, Kingston, Samsung.",
    primaryCta: { label: "KHÁM PHÁ LINH KIỆN", href: "/san-pham?category=linh-kien" },
    secondaryCta: { label: "Kiểm tra tương thích", href: "/build-pc" },
    image: "/images/hero_banner_pc_components_showcase.webp",
    alt: "Card đồ họa và bo mạch chủ cao cấp tại PC Vũ An",
    thumbTitle: "Nâng Cấp Linh Kiện PC",
    thumbSubtitle: "CPU, VGA, Mainboard, SSD",
  },
];

export const QUICK_CATEGORIES: CategoryItem[] = [
  {
    id: "pc-gaming",
    slug: "pc-gaming",
    label: "PC Gaming",
    image: "/images/category_desktop_pc.webp",
    href: "/san-pham?category=pc-gaming",
    count: "24+ cấu hình",
  },
  {
    id: "pc-van-phong",
    slug: "pc-van-phong",
    label: "PC Văn phòng",
    image: "/images/office_business_pc_setup.webp",
    href: "/san-pham?category=pc-van-phong",
    count: "12+ cấu hình",
  },
  {
    id: "laptop",
    slug: "laptop",
    label: "Laptop",
    image: "/images/category_laptop_ultrabook.webp",
    href: "/san-pham?category=laptop",
    count: "36+ mẫu",
  },
  {
    id: "cpu",
    slug: "cpu",
    label: "CPU",
    image: "/images/category_processor_cpu.webp",
    href: "/san-pham?category=linh-kien&q=CPU",
    count: "AMD & Intel",
  },
  {
    id: "vga",
    slug: "vga",
    label: "VGA",
    image: "/images/category_graphics_card_vga.webp",
    href: "/san-pham?category=linh-kien&q=VGA",
    count: "RTX 50 Series",
  },
  {
    id: "ram-ssd",
    slug: "ram-ssd",
    label: "RAM & SSD",
    image: "/images/category_ram_nvme_ssd.webp",
    href: "/san-pham?category=linh-kien&q=RAM",
    count: "DDR5 & NVMe",
  },
  {
    id: "man-hinh",
    slug: "man-hinh",
    label: "Màn hình",
    image: "/images/category_gaming_monitors.webp",
    href: "/san-pham?category=man-hinh",
    count: "2K / 4K 180Hz",
  },
  {
    id: "gaming-gear",
    slug: "gaming-gear",
    label: "Gaming Gear",
    image: "/images/category_gaming_gear.webp",
    href: "/san-pham?category=gaming-gear",
    count: "Phím, Chuột, Tai nghe",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "pc-glacier-5070",
    slug: "pc-gaming-vu-an-glacier-white-ryzen-5-9600x-rtx-5070",
    sku: "PC-VA-GLACIER-5070",
    name: "PC Gaming PC Vũ An Glacier Ryzen 5 9600X / RTX 5070 12GB White",
    shortName: "PC Gaming Ryzen 5 RTX 5070 White",
    brand: "PC Vũ An",
    category: "pc-gaming",
    categoryLabel: "PC Gaming",
    usage: ["gaming", "creator", "do-hoa"],
    price: 35490000,
    oldPrice: 38490000,
    discountPercent: 8,
    rating: 4.9,
    reviewsCount: 42,
    soldCount: 128,
    stockStatus: "Còn hàng tại 2 showroom",
    warranty: "36 tháng chính hãng",
    badge: "Bán chạy",
    isHotDeal: false,
    image: "/images/glacier_white_gaming_pc_front_view.webp",
    gallery: [
      "/images/glacier_white_gaming_pc_front_view.webp",
      "/images/glacier_white_gaming_pc_full_setup.webp",
      "/images/aio_liquid_cooling_system.webp",
      "/images/rtx_5070_series_graphics_card.webp",
      "/images/glacier_white_gaming_pc_interior_hardware.webp",
      "/images/glacier_white_gaming_pc_rear_i_o_ports.webp",
    ],
    imageFit: "cover",
    shortSpecs: ["Ryzen 5 9600X", "RTX 5070 12GB", "32GB DDR5", "SSD 1TB Gen4"],
    specs: [
      { label: "CPU", value: "AMD Ryzen 5 9600X (6 Nhân / 12 Luồng, Boost 5.4GHz, AM5)" },
      { label: "Mainboard", value: "ASUS ROG STRIX B650-A Gaming Wi-Fi DDR5" },
      { label: "Card đồ họa (VGA)", value: "NVIDIA GeForce RTX 5070 12GB GDDR7 White OC" },
      { label: "RAM", value: "32GB (2×16GB) DDR5-6000MHz RGB White" },
      { label: "Ổ cứng SSD", value: "Samsung 990 EVO Plus 1TB NVMe PCIe Gen4" },
      { label: "Tản nhiệt", value: "Tản nước AIO 240mm ARGB White" },
      { label: "Nguồn (PSU)", value: "750W 80 Plus Gold ATX 3.1 Full Modular" },
      { label: "Vỏ Case", value: "Kính cường lực bể cá Glacier White" },
      { label: "Bảo hành", value: "36 tháng chính hãng từng linh kiện · Giao nhanh 2H" },
    ],
    description: {
      lead: "Phiên bản Glacier White kết hợp sức mạnh kiến trúc AMD Zen 5 và RTX 5070 GDDR7, lắp ráp thẩm mỹ với toàn bộ linh kiện tông trắng đồng bộ, đi dây chuẩn showroom và kiểm thử Stress Test 100% trước khi bàn giao.",
      highlights: [
        {
          title: "Hiệu năng Gaming 2K vượt trội trong thiết kế Glacier White",
          body: "Tối ưu mức FPS ổn định 120–165+ trên màn hình QHD 2K trong các tựa game AAA như Black Myth: Wukong, Cyberpunk 2077 và hỗ trợ DLSS 4 Multi Frame Generation mượt mà.",
          image: "/images/glacier_white_gaming_pc_full_setup.webp",
        },
        {
          title: "Tản nhiệt nước AIO 240mm mát mẻ",
          body: "Hệ thống bơm kép yên tĩnh kết hợp 2 quạt ARGB PWM giữ nhiệt độ CPU Ryzen 5 9600X dưới 68°C khi tải nặng liên tục.",
          image: "/images/aio_liquid_cooling_system.webp",
        },
        {
          title: "Đi dây gọn gàng, sẵn sàng nâng cấp",
          body: "Toàn bộ cáp nguồn bọc dù trắng được giấu mặt sau gọn gàng, tối ưu luồng gió và chừa sẵn khe M.2 NVMe cùng RAM để mở rộng trong tương lai.",
          image: "/images/glacier_white_gaming_pc_interior_hardware.webp",
        },
      ],
    },
    gifts: [
      "Tặng bộ phím chuột không dây trị giá 790.000₫",
      "Miễn phí cài đặt Windows, driver & kiểm thử nhiệt độ",
      "Miễn phí vệ sinh PC & tra keo tản nhiệt trọn đời",
      "Hỗ trợ trả góp 0% lãi suất qua thẻ tín dụng",
    ],
    ramSsdOptions: [
      { id: "32g-1tb", label: "32GB DDR5 / SSD 1TB (Mặc định)", deltaPrice: 0 },
      { id: "32g-2tb", label: "32GB DDR5 / SSD 2TB Gen4", deltaPrice: 2100000 },
      { id: "64g-2tb", label: "64GB DDR5 / SSD 2TB Gen4", deltaPrice: 4900000 },
    ],
    warrantyOptions: [
      { id: "std-36", label: "Bảo hành chuẩn 36 tháng", deltaPrice: 0 },
      { id: "pro-onsite", label: "Bảo hành tận nơi 12 tháng (+)", deltaPrice: 990000 },
    ],
    reviews: [
      {
        author: "Trần Quốc Bảo",
        date: "20/12/2026",
        rating: 5,
        comment: "Máy build cực kỳ đẹp, đi dây trắng tinh tế. Test Cyberpunk 2K Ultra chạy êm ru, giao nhanh đúng 2 tiếng ở Q10.",
        verified: true,
      },
      {
        author: "Lê Minh Đức",
        date: "14/12/2026",
        rating: 5,
        comment: "Kỹ thuật viên tư vấn rất có tâm, gửi video stress test trước khi giao. Nhiệt độ GPU chỉ 62°C.",
        verified: true,
      },
    ],
    pageNumber: 1,
  },
  {
    id: "pc-black-5060",
    slug: "pc-gaming-intel-core-i5-rtx-5060",
    sku: "PC-VA-BLACK-5060",
    name: "PC Gaming Intel Core i5 RTX 5060",
    shortName: "PC Gaming Core i5 RTX 5060",
    brand: "PC Vũ An",
    category: "pc-gaming",
    categoryLabel: "PC Gaming",
    usage: ["gaming", "hoc-tap"],
    price: 19990000,
    oldPrice: 21990000,
    discountPercent: 9,
    rating: 4.8,
    reviewsCount: 64,
    soldCount: 215,
    stockStatus: "Sẵn hàng giao 2H",
    warranty: "36 tháng chính hãng",
    badge: "Giá tốt",
    image: "/images/black_gaming_pc_core_i5_rtx_5060.webp",
    gallery: [
      "/images/black_gaming_pc_core_i5_rtx_5060.webp",
      "/images/black_gaming_pc_interior_hardware.webp",
    ],
    imageFit: "cover",
    shortSpecs: ["Core i5-14400F", "RTX 5060 8GB", "16GB DDR5", "SSD 512GB"],
    specs: [
      { label: "CPU", value: "Intel Core i5-14400F (10 Nhân / 16 Luồng, Boost 4.7GHz)" },
      { label: "Mainboard", value: "Chipset B760M DDR5" },
      { label: "VGA", value: "NVIDIA GeForce RTX 5060 8GB GDDR7" },
      { label: "RAM", value: "16GB DDR5 Bus 5600MHz" },
      { label: "SSD", value: "512GB NVMe PCIe Gen4" },
      { label: "Nguồn", value: "650W 80 Plus Bronze" },
    ],
    description: {
      lead: "Cấu hình gaming quốc dân tầm giá dưới 20 triệu, cân mượt toàn bộ game Esports và AAA ở độ phân giải Full HD 1080p High/Ultra.",
      highlights: [
        {
          title: "Cân bằng tối ưu CPU & GPU",
          body: "Intel Core i5-14400F 10 nhân kết hợp RTX 5060 thế hệ mới mang lại FPS cao và ổn định cho Valorant, CS2, GTA V và FC Online.",
          image: "/images/black_gaming_pc_interior_hardware.webp",
        },
      ],
    },
    gifts: [
      "Tặng lót chuột Gaming size XL",
      "Miễn phí lắp ráp & cài đặt phần mềm cơ bản",
    ],
    ramSsdOptions: [
      { id: "16g-512", label: "16GB DDR5 / SSD 512GB", deltaPrice: 0 },
      { id: "32g-1tb", label: "32GB DDR5 / SSD 1TB", deltaPrice: 2400000 },
    ],
    pageNumber: 1,
  },
  {
    id: "pc-ws-5080",
    slug: "pc-workstation-ryzen-9-rtx-5080",
    sku: "PC-VA-WS-5080",
    name: "PC Workstation Ryzen 9 RTX 5080",
    shortName: "PC Workstation Ryzen 9 RTX 5080",
    brand: "PC Vũ An",
    category: "pc-gaming",
    categoryLabel: "PC Gaming & Workstation",
    usage: ["do-hoa", "creator", "gaming"],
    price: 58990000,
    oldPrice: 62990000,
    discountPercent: 6,
    rating: 5.0,
    reviewsCount: 19,
    soldCount: 47,
    stockStatus: "Còn hàng",
    warranty: "36 tháng (Hỗ trợ tận nơi DN)",
    badge: "Workstation",
    image: "/images/workstation_pc_ryzen_9_rtx_5080.webp",
    gallery: [
      "/images/workstation_pc_ryzen_9_rtx_5080.webp",
      "/images/workstation_pc_interior_hardware.webp",
    ],
    imageFit: "cover",
    shortSpecs: ["Ryzen 9 9950X", "RTX 5080 16GB", "64GB DDR5", "SSD 2TB Gen4"],
    specs: [
      { label: "CPU", value: "AMD Ryzen 9 9950X (16 Nhân / 32 Luồng)" },
      { label: "Mainboard", value: "Chipset X870E Cao cấp" },
      { label: "VGA", value: "NVIDIA GeForce RTX 5080 16GB GDDR7" },
      { label: "RAM", value: "64GB DDR5-6000MHz" },
      { label: "SSD", value: "2TB NVMe PCIe Gen4" },
      { label: "Tản nhiệt", value: "AIO 360mm hiệu suất cao" },
      { label: "Nguồn", value: "1000W 80+ Gold ATX 3.1" },
    ],
    description: {
      lead: "Cỗ máy đồ họa 3D, Render Blender, dựng phim 4K/8K và huấn luyện AI cục bộ dành cho studio chuyên nghiệp và doanh nghiệp.",
      highlights: [
        {
          title: "Sức mạnh đa nhân & VRAM 16GB GDDR7",
          body: "Đáp ứng hoàn hảo workflow Unreal Engine 5, Lumion, Premiere Pro, DaVinci Resolve và Stable Diffusion/LLM nội bộ.",
          image: "/images/workstation_pc_interior_hardware.webp",
        },
      ],
    },
    gifts: [
      "Hỗ trợ bảo hành tận nơi cho doanh nghiệp trong 12 tháng",
      "Miễn phí xuất hóa đơn VAT nhanh chóng",
    ],
    pageNumber: 1,
  },
  {
    id: "pc-office-i3",
    slug: "pc-office-intel-core-i3-gen-14",
    sku: "PC-VA-OFFICE-I3",
    name: "PC Office Intel Core i3 Gen 14",
    shortName: "PC Office Intel Core i3 Gen 14",
    brand: "PC Vũ An",
    category: "pc-van-phong",
    categoryLabel: "PC Văn phòng",
    usage: ["van-phong", "hoc-tap"],
    price: 9490000,
    oldPrice: 10490000,
    discountPercent: 10,
    rating: 4.8,
    reviewsCount: 53,
    soldCount: 184,
    stockStatus: "Sẵn hàng số lượng lớn",
    warranty: "36 tháng",
    badge: "Văn phòng",
    image: "/images/office_mini_pc_desktop.webp",
    gallery: [
      "/images/office_mini_pc_desktop.webp",
      "/images/office_mini_pc_rear_i_o_ports.webp",
      "/images/office_business_pc_setup.webp",
    ],
    imageFit: "cover",
    shortSpecs: ["Core i3-14100", "16GB DDR4", "SSD 500GB NVMe", "Mini Tower"],
    specs: [
      { label: "CPU", value: "Intel Core i3-14100 (4 Nhân / 8 Luồng)" },
      { label: "Mainboard", value: "H610M chính hãng" },
      { label: "RAM", value: "16GB DDR4 3200MHz" },
      { label: "SSD", value: "500GB NVMe PCIe" },
      { label: "Vỏ case", value: "Mini Tower gọn nhẹ, tiết kiệm diện tích" },
      { label: "Nguồn", value: "450W công suất thực" },
    ],
    description: {
      lead: "Thiết kế nhỏ gọn, vận hành êm ái và tiết kiệm điện năng — lựa chọn tin cậy cho doanh nghiệp, kế toán và học tập tại nhà.",
      highlights: [
        {
          title: "Đầy đủ cổng kết nối cho văn phòng hiện đại",
          body: "Hỗ trợ xuất 2 màn hình đồng thời, cổng USB tốc độ cao, LAN Gigabit ổn định cho làm việc trực tuyến.",
          image: "/images/office_mini_pc_rear_i_o_ports.webp",
        },
      ],
    },
    gifts: ["Tặng bộ phím chuột văn phòng có dây", "Chiết khấu tốt khi mua số lượng ≥ 5 bộ"],
    pageNumber: 1,
  },
  {
    id: "laptop-asus-tuf-f16",
    slug: "asus-tuf-gaming-f16-fx607jv",
    sku: "LT-ASUS-TUF-F16",
    name: "ASUS TUF Gaming F16 FX607JV",
    shortName: "ASUS TUF Gaming F16",
    brand: "ASUS",
    category: "laptop",
    categoryLabel: "Laptop",
    usage: ["gaming", "hoc-tap", "do-hoa"],
    price: 29490000,
    oldPrice: 32990000,
    discountPercent: 11,
    rating: 4.9,
    reviewsCount: 38,
    soldCount: 92,
    stockStatus: "Còn hàng",
    warranty: "24 tháng chính hãng ASUS VN",
    badge: "Flash Sale",
    isHotDeal: true,
    dealRemaining: 4,
    dealTotal: 10,
    image: "/images/asus_tuf_gaming_f16_laptop.webp",
    gallery: [
      "/images/asus_tuf_gaming_f16_laptop.webp",
      "/images/asus_tuf_gaming_f16_keyboard_ports.webp",
    ],
    imageFit: "contain",
    shortSpecs: ["Core i7-13650HX", "RTX 4060 8GB", "16GB DDR5", '16" 165Hz'],
    specs: [
      { label: "CPU", value: "Intel Core i7-13650HX" },
      { label: "GPU", value: "NVIDIA GeForce RTX 4060 8GB GDDR6" },
      { label: "RAM", value: "16GB DDR5" },
      { label: "SSD", value: "512GB NVMe PCIe Gen4" },
      { label: "Màn hình", value: '16" FHD+ 165Hz 100% sRGB' },
      { label: "Pin", value: "90Wh bền bỉ" },
    ],
    description: {
      lead: "Laptop gaming màn hình 16 inch tỉ lệ 16:10 độ bền chuẩn quân đội MIL-STD-810H, cân mượt cả học tập kỹ thuật lẫn chiến game AAA.",
      highlights: [
        {
          title: "Bàn phím đầy đủ phím số & cổng kết nối phong phú",
          body: "Trang bị Thunderbolt 4, HDMI 2.1, LAN RJ45 và khe nâng cấp RAM/SSD dễ dàng.",
          image: "/images/asus_tuf_gaming_f16_keyboard_ports.webp",
        },
      ],
    },
    gifts: ["Tặng balo ASUS TUF Gaming chính hãng", "Tặng chuột Gaming không dây"],
    pageNumber: 1,
  },
  {
    id: "laptop-rog-zephyrus-g16",
    slug: "asus-rog-zephyrus-g16-oled",
    sku: "LT-ROG-G16-OLED",
    name: "ASUS ROG Zephyrus G16 OLED",
    shortName: "ASUS ROG Zephyrus G16",
    brand: "ASUS",
    category: "laptop",
    categoryLabel: "Laptop",
    usage: ["gaming", "creator", "do-hoa"],
    price: 48990000,
    oldPrice: 52990000,
    discountPercent: 8,
    rating: 5.0,
    reviewsCount: 22,
    soldCount: 41,
    stockStatus: "Còn hàng",
    warranty: "24 tháng chính hãng",
    badge: "OLED 240Hz",
    image: "/images/rog_zephyrus_gaming_laptop.webp",
    gallery: [
      "/images/rog_zephyrus_gaming_laptop.webp",
      "/images/rog_zephyrus_slim_side_profile.webp",
    ],
    imageFit: "contain",
    shortSpecs: ["Ultra 9 185H", "RTX 4070 8GB", "32GB LPDDR5X", '2.5K OLED 240Hz'],
    specs: [
      { label: "CPU", value: "Intel Core Ultra 9 185H" },
      { label: "GPU", value: "NVIDIA GeForce RTX 4070 8GB" },
      { label: "RAM", value: "32GB LPDDR5X" },
      { label: "SSD", value: "1TB NVMe PCIe Gen4" },
      { label: "Màn hình", value: '16" 2.5K OLED 240Hz Nebula' },
      { label: "Thiết kế", value: "Khung nhôm CNC nguyên khối mỏng 14.9mm" },
    ],
    description: {
      lead: "Biểu tượng mỏng nhẹ quyền lực cho game thủ & nhà sáng tạo nội dung cần màn hình OLED chuẩn màu rực rỡ.",
      highlights: [
        {
          title: "Khung nhôm CNC siêu mỏng 14.9mm",
          body: "Dễ dàng mang theo di chuyển mỗi ngày nhưng vẫn sở hữu hệ thống tản nhiệt buồng hơi tối ưu.",
          image: "/images/rog_zephyrus_slim_side_profile.webp",
        },
      ],
    },
    gifts: ["Tặng túi chống sốc cao cấp ROG", "Hỗ trợ trả góp 0%"],
    pageNumber: 1,
  },
  {
    id: "laptop-lenovo-tb14",
    slug: "lenovo-thinkbook-14-g7-iml",
    sku: "LT-LENOVO-TB14G7",
    name: "Lenovo ThinkBook 14 G7 IML",
    shortName: "Lenovo ThinkBook 14 G7",
    brand: "Lenovo",
    category: "laptop",
    categoryLabel: "Laptop",
    usage: ["van-phong", "hoc-tap"],
    price: 18490000,
    oldPrice: 20290000,
    discountPercent: 9,
    rating: 4.8,
    reviewsCount: 47,
    soldCount: 156,
    stockStatus: "Sẵn hàng",
    warranty: "24 tháng Lenovo Premier",
    badge: "Doanh nhân",
    image: "/images/lenovo_thinkbook_business_laptop.webp",
    gallery: [
      "/images/lenovo_thinkbook_business_laptop.webp",
      "/images/lenovo_thinkbook_keyboard_fingerprint.webp",
    ],
    imageFit: "contain",
    shortSpecs: ["Ultra 5 125U", "16GB DDR5", "SSD 512GB", "1.38kg"],
    specs: [
      { label: "CPU", value: "Intel Core Ultra 5 125U" },
      { label: "RAM", value: "16GB DDR5 (Hỗ trợ nâng cấp)" },
      { label: "SSD", value: "512GB NVMe" },
      { label: "Màn hình", value: '14" WUXGA IPS chống chói' },
      { label: "Bảo mật", value: "Vân tay tích hợp nút nguồn & màn che webcam" },
      { label: "Trọng lượng", value: "1.38 kg" },
    ],
    description: {
      lead: "Laptop doanh nhân bền bỉ với vỏ kim loại xám 2 tông màu thanh lịch, gõ phím êm và bảo mật vân tay một chạm.",
      highlights: [
        {
          title: "Bàn phím ThinkBook gõ êm & cảm biến vân tay",
          body: "Tối ưu cho nhân viên văn phòng, sinh viên kinh tế thường xuyên soạn thảo văn bản.",
          image: "/images/lenovo_thinkbook_keyboard_fingerprint.webp",
        },
      ],
    },
    gifts: ["Tặng balo Lenovo chính hãng", "Cài sẵn bộ ứng dụng văn phòng cơ bản"],
    pageNumber: 1,
  },
  {
    id: "laptop-asus-zenbook-14",
    slug: "asus-zenbook-14-oled-ux3405",
    sku: "LT-ASUS-UX3405",
    name: "ASUS Zenbook 14 OLED UX3405",
    shortName: "ASUS Zenbook 14 OLED",
    brand: "ASUS",
    category: "laptop",
    categoryLabel: "Laptop",
    usage: ["van-phong", "creator", "hoc-tap"],
    price: 24990000,
    oldPrice: 27490000,
    discountPercent: 9,
    rating: 4.9,
    reviewsCount: 31,
    soldCount: 83,
    stockStatus: "Còn hàng",
    warranty: "24 tháng chính hãng",
    badge: "Mỏng nhẹ 1.2kg",
    image: "/images/asus_zenbook_ultrabook_laptop.webp",
    gallery: [
      "/images/asus_zenbook_ultrabook_laptop.webp",
      "/images/asus_zenbook_oled_chassis_detail.webp",
    ],
    imageFit: "contain",
    shortSpecs: ["Ultra 5 125H", "16GB LPDDR5X", "Lumina OLED", "1.2kg · Pin 75Wh"],
    specs: [
      { label: "CPU", value: "Intel Core Ultra 5 125H" },
      { label: "RAM", value: "16GB LPDDR5X" },
      { label: "SSD", value: "512GB NVMe PCIe" },
      { label: "Màn hình", value: '14" Lumina OLED 100% DCI-P3' },
      { label: "Pin", value: "75Wh dùng cả ngày làm việc" },
      { label: "Trọng lượng", value: "1.2 kg" },
    ],
    description: {
      lead: "Ultrabook pin lâu chuẩn OLED sống động chỉ nặng 1.2kg, dành cho người dùng di động cao cấp.",
      highlights: [
        {
          title: "Khung máy sang trọng, siêu gọn nhẹ",
          body: "Độ mỏng ấn tượng dễ dàng bỏ gọn vào túi xách công sở.",
          image: "/images/asus_zenbook_oled_chassis_detail.webp",
        },
      ],
    },
    gifts: ["Tặng túi chống sốc da", "Tặng chuột Bluetooth không dây"],
    pageNumber: 1,
  },
  {
    id: "vga-msi-rtx-5070-ti",
    slug: "vga-msi-geforce-rtx-5070-ti-gaming-trio-oc-16gb",
    sku: "VGA-MSI-5070TI",
    name: "VGA MSI GeForce RTX 5070 Ti Gaming Trio OC 16GB",
    shortName: "VGA MSI RTX 5070 Ti Gaming Trio OC",
    brand: "MSI",
    category: "linh-kien",
    categoryLabel: "Linh kiện",
    usage: ["gaming", "do-hoa", "creator"],
    price: 24990000,
    oldPrice: 26990000,
    discountPercent: 7,
    rating: 4.9,
    reviewsCount: 28,
    soldCount: 74,
    stockStatus: "Còn hàng",
    warranty: "36 tháng chính hãng",
    badge: "Flash Sale",
    isHotDeal: true,
    dealRemaining: 3,
    dealTotal: 8,
    image: "/images/rtx_5070_series_graphics_card.webp",
    gallery: [
      "/images/rtx_5070_series_graphics_card.webp",
      "/images/rtx_5070_series_backplate_ports.webp",
    ],
    imageFit: "contain",
    shortSpecs: ["16GB GDDR7", "256-bit", "TRI FROZR 4", "PSU 750W ATX 3.1"],
    specs: [
      { label: "Bộ nhớ VRAM", value: "16GB GDDR7 (256-bit)" },
      { label: "Tản nhiệt", value: "3 quạt TRI FROZR 4 siêu mát & êm" },
      { label: "Cổng xuất hình", value: "3× DisplayPort 2.1b, 1× HDMI 2.1b" },
      { label: "Nguồn đề xuất", value: "750W chuẩn ATX 3.1 trở lên" },
    ],
    description: {
      lead: "Card đồ họa RTX 50 Series chiến game 2K/4K mượt mà, xử lý đồ họa AI tốc độ cao với bộ nhớ 16GB GDDR7 thế hệ mới.",
      highlights: [
        {
          title: "Backplate kim loại cứng cáp & cổng DisplayPort 2.1b",
          body: "Hỗ trợ xuất màn hình tần số quét cao và tản nhiệt mặt sau hiệu quả.",
          image: "/images/rtx_5070_series_backplate_ports.webp",
        },
      ],
    },
    gifts: ["Tặng giá đỡ chống xệ VGA MSI chính hãng"],
    pageNumber: 1,
  },
  {
    id: "cpu-amd-r7-9700x",
    slug: "cpu-amd-ryzen-7-9700x-am5",
    sku: "CPU-AMD-9700X",
    name: "CPU AMD Ryzen 7 9700X (Socket AM5)",
    shortName: "CPU AMD Ryzen 7 9700X (AM5)",
    brand: "AMD",
    category: "linh-kien",
    categoryLabel: "Linh kiện",
    usage: ["gaming", "do-hoa", "creator"],
    price: 9290000,
    oldPrice: 9990000,
    discountPercent: 7,
    rating: 4.9,
    reviewsCount: 34,
    soldCount: 112,
    stockStatus: "Sẵn hàng",
    warranty: "36 tháng chính hãng",
    image: "/images/amd_ryzen_7_9700x_processor.webp",
    gallery: ["/images/amd_ryzen_7_9700x_processor.webp"],
    imageFit: "contain",
    shortSpecs: ["8 Nhân / 16 Luồng", "3.8 – 5.5GHz", "TDP 65W", "Zen 5 (4nm)"],
    specs: [
      { label: "Nhân / Luồng", value: "8 Nhân / 16 Luồng" },
      { label: "Xung nhịp", value: "3.8GHz cơ bản – 5.5GHz Boost" },
      { label: "Bộ nhớ đệm L3", value: "32MB" },
      { label: "TDP", value: "65W cực mát" },
      { label: "Socket", value: "AM5 (Kiến trúc Zen 5, tiến trình 4nm)" },
    ],
    description: {
      lead: "CPU Zen 5 tối ưu hiệu năng trên mỗi watt điện, mạnh mẽ cho cả gaming cạnh tranh lẫn render đa nhiệm.",
      highlights: [],
    },
    gifts: ["Miễn phí lắp đặt & cập nhật BIOS khi mua kèm Mainboard"],
    pageNumber: 1,
  },
  {
    id: "mb-asus-b760f",
    slug: "mainboard-asus-rog-strix-b760-f-gaming-wifi-ddr5",
    sku: "MB-ASUS-B760F",
    name: "Mainboard ASUS ROG STRIX B760-F GAMING WIFI DDR5",
    shortName: "Mainboard ASUS ROG STRIX B760-F DDR5",
    brand: "ASUS",
    category: "linh-kien",
    categoryLabel: "Linh kiện",
    usage: ["gaming", "do-hoa"],
    price: 5890000,
    oldPrice: 6490000,
    discountPercent: 9,
    rating: 4.8,
    reviewsCount: 25,
    soldCount: 89,
    stockStatus: "Sẵn hàng",
    warranty: "36 tháng chính hãng",
    image: "/images/b760_gaming_motherboard.webp",
    gallery: ["/images/b760_gaming_motherboard.webp"],
    imageFit: "contain",
    shortSpecs: ["LGA 1700 · ATX", "4 khe DDR5", "3× M.2 Gen4", "Wi-Fi 6E"],
    specs: [
      { label: "Socket / Form", value: "LGA 1700 · Chuẩn ATX" },
      { label: "RAM", value: "4 khe DDR5 (tối đa 192GB)" },
      { label: "Lưu trữ", value: "3 khe M.2 NVMe PCIe 4.0" },
      { label: "Mạng", value: "Wi-Fi 6E & LAN 2.5Gb" },
    ],
    description: {
      lead: "Bo mạch chủ ROG Strix B760-F với VRM khỏe, tản nhiệt dày dặn và kết nối Wi-Fi 6E tốc độ cao cho dàn PC Intel.",
      highlights: [],
    },
    gifts: ["Miễn phí lắp đặt vào thùng máy tại showroom"],
    pageNumber: 1,
  },
  {
    id: "ssd-samsung-990-evo-1tb",
    slug: "ssd-samsung-990-evo-plus-1tb-nvme-m2",
    sku: "SSD-SAM-990EVO-1TB",
    name: "SSD Samsung 990 EVO Plus 1TB NVMe M.2",
    shortName: "SSD Samsung 990 EVO Plus 1TB",
    brand: "Samsung",
    category: "linh-kien",
    categoryLabel: "Linh kiện",
    usage: ["gaming", "van-phong", "creator", "hoc-tap"],
    price: 2190000,
    oldPrice: 2590000,
    discountPercent: 15,
    rating: 4.9,
    reviewsCount: 96,
    soldCount: 340,
    stockStatus: "Sẵn hàng",
    warranty: "60 tháng chính hãng",
    badge: "Flash Sale",
    isHotDeal: true,
    dealRemaining: 12,
    dealTotal: 25,
    image: "/images/samsung_990_evo_nvme_ssd.webp",
    gallery: ["/images/samsung_990_evo_nvme_ssd.webp"],
    imageFit: "contain",
    shortSpecs: ["Đọc 7.150 MB/s", "Ghi 6.300 MB/s", "PCIe Gen4 x4", "BH 60 tháng"],
    specs: [
      { label: "Chuẩn giao tiếp", value: "PCIe Gen4 x4 / Gen5 x2" },
      { label: "Tốc độ đọc", value: "Lên đến 7.150 MB/s" },
      { label: "Tốc độ ghi", value: "Lên đến 6.300 MB/s" },
      { label: "Kích thước", value: "M.2 2280" },
    ],
    description: {
      lead: "Ổ cứng SSD NVMe quốc dân từ Samsung cho tốc độ khởi động Windows, mở project nặng và load map game tức thì.",
      highlights: [],
    },
    gifts: ["Hỗ trợ clone Windows & lắp đặt miễn phí tại cửa hàng"],
    pageNumber: 1,
  },
  {
    id: "mon-lg-27gs75q",
    slug: "man-hinh-lg-ultragear-27gs75q-27-ips-2k-180hz",
    sku: "MON-LG-27GS75Q",
    name: 'Màn hình LG UltraGear 27GS75Q 27" IPS 2K 180Hz',
    shortName: 'Màn hình LG UltraGear 27GS75Q 27" 2K',
    brand: "LG",
    category: "man-hinh",
    categoryLabel: "Màn hình",
    usage: ["gaming", "creator", "do-hoa"],
    price: 6490000,
    oldPrice: 7490000,
    discountPercent: 13,
    rating: 4.9,
    reviewsCount: 58,
    soldCount: 163,
    stockStatus: "Sẵn hàng",
    warranty: "24 tháng chính hãng LG",
    badge: "Flash Sale",
    isHotDeal: true,
    dealRemaining: 6,
    dealTotal: 15,
    image: "/images/lg_ultragear_27_2k_monitor.webp",
    gallery: [
      "/images/lg_ultragear_27_2k_monitor.webp",
      "/images/lg_ultragear_27_rear_ergonomic_stand.webp",
    ],
    imageFit: "contain",
    shortSpecs: ['27" QHD 2K', "IPS 1ms GtG", "180Hz (OC 200Hz)", "99% sRGB"],
    specs: [
      { label: "Kích thước / Độ phân giải", value: "27 inch QHD (2560×1440)" },
      { label: "Tấm nền", value: "IPS · Phản hồi 1ms GtG" },
      { label: "Tần số quét", value: "180Hz (OC 200Hz)" },
      { label: "Độ phủ màu", value: "99% sRGB · Hỗ trợ HDR10" },
      { label: "Chân đế", value: "Công thái học nâng hạ, xoay dọc Pivot" },
    ],
    description: {
      lead: "Màn hình gaming 2K IPS bán chạy hàng đầu với tốc độ quét 180Hz siêu mượt và chân đế xoay dọc đa dụng.",
      highlights: [
        {
          title: "Chân đế công thái học nâng hạ xoay dọc",
          body: "Tùy chỉnh góc nhìn linh hoạt phù hợp cả chơi game lẫn làm việc đa màn hình.",
          image: "/images/lg_ultragear_27_rear_ergonomic_stand.webp",
        },
      ],
    },
    gifts: ["Miễn phí test điểm ảnh chết trực tiếp tại showroom"],
    pageNumber: 1,
  },
  {
    id: "gear-logi-gpro-tkl",
    slug: "ban-phim-co-logitech-g-pro-x-tkl",
    sku: "GEAR-LOGI-GPRO",
    name: "Bàn phím cơ Logitech G Pro X TKL",
    shortName: "Bàn phím cơ Logitech G Pro X TKL",
    brand: "Logitech",
    category: "gaming-gear",
    categoryLabel: "Gaming Gear",
    usage: ["gaming", "van-phong"],
    price: 3290000,
    oldPrice: 3890000,
    discountPercent: 15,
    rating: 4.8,
    reviewsCount: 41,
    soldCount: 129,
    stockStatus: "Sẵn hàng",
    warranty: "24 tháng chính hãng",
    badge: "Flash Sale",
    isHotDeal: true,
    dealRemaining: 7,
    dealTotal: 15,
    image: "/images/logitech_g_pro_mechanical_keyboard.webp",
    gallery: [
      "/images/logitech_g_pro_mechanical_keyboard.webp",
      "/images/logitech_g_pro_mechanical_switches_macro.webp",
    ],
    imageFit: "contain",
    shortSpecs: ["Layout TKL", "Switch GX Tactile", "Lightspeed", "Keycap PBT"],
    specs: [
      { label: "Layout", value: "Tenkeyless (87 phím)" },
      { label: "Switch", value: "Logitech GX Brown / Tactile" },
      { label: "Kết nối", value: "Lightspeed Wireless / Bluetooth / USB-C" },
      { label: "Keycap", value: "PBT Double-shot bền màu" },
    ],
    description: {
      lead: "Bàn phím cơ thi đấu eSports không dây độ trễ siêu thấp từ Logitech G, thiết kế nhỏ gọn chừa nhiều không gian di chuột.",
      highlights: [
        {
          title: "Switch cơ học phản hồi rõ nét",
          body: "Đảm bảo cảm giác nhấn chuẩn xác trong từng pha xử lý nhanh.",
          image: "/images/logitech_g_pro_mechanical_switches_macro.webp",
        },
      ],
    },
    gifts: ["Kèm túi đựng du lịch chính hãng trong hộp"],
    pageNumber: 1,
  },
  {
    id: "gear-razer-viper-v3-pro",
    slug: "chuot-razer-viper-v3-pro-wireless",
    sku: "GEAR-RAZER-VIPER3",
    name: "Chuột Razer Viper V3 Pro Wireless",
    shortName: "Chuột Razer Viper V3 Pro Wireless",
    brand: "Razer",
    category: "gaming-gear",
    categoryLabel: "Gaming Gear",
    usage: ["gaming"],
    price: 3890000,
    oldPrice: 4190000,
    discountPercent: 7,
    rating: 4.9,
    reviewsCount: 33,
    soldCount: 88,
    stockStatus: "Sẵn hàng",
    warranty: "24 tháng chính hãng",
    image: "/images/razer_viper_v3_pro_gaming_mouse.webp",
    gallery: ["/images/razer_viper_v3_pro_gaming_mouse.webp"],
    imageFit: "contain",
    shortSpecs: ["Siêu nhẹ 54g", "Focus Pro 35K", "Polling 8000Hz", "Pin 95H"],
    specs: [
      { label: "Trọng lượng", value: "54g siêu nhẹ" },
      { label: "Cảm biến", value: "Razer Focus Pro 35K Optical Gen-2" },
      { label: "Polling Rate", value: "Lên đến 8000Hz không dây" },
      { label: "Pin", value: "Lên đến 95 giờ sử dụng" },
    ],
    description: {
      lead: "Chuột không dây eSports đỉnh cao được tin dùng bởi các tuyển thủ FPS chuyên nghiệp trên toàn thế giới.",
      highlights: [],
    },
    gifts: ["Kèm HyperPolling Wireless Dongle 8K"],
    pageNumber: 1,
  },
  {
    id: "acc-hub-usbc-9in1",
    slug: "hub-usb-c-9-in-1-hdmi-4k60hz-pd-100w",
    sku: "ACC-HUB-9IN1-PD",
    name: "Hub USB-C 9-in-1 HDMI 4K60Hz PD 100W",
    shortName: "Hub USB-C 9-in-1 HDMI 4K",
    brand: "UGREEN",
    category: "phu-kien",
    categoryLabel: "Phụ kiện",
    usage: ["van-phong", "hoc-tap", "creator"],
    price: 1190000,
    oldPrice: 1450000,
    discountPercent: 18,
    rating: 4.8,
    reviewsCount: 52,
    soldCount: 194,
    stockStatus: "Sẵn hàng",
    warranty: "18 tháng đổi mới",
    image: "/images/category_pc_accessories.webp",
    gallery: ["/images/category_pc_accessories.webp"],
    imageFit: "cover",
    shortSpecs: ["HDMI 4K60Hz", "Sạc PD 100W", "LAN Gigabit", "Vỏ nhôm CNC"],
    specs: [
      { label: "Cổng kết nối", value: "HDMI 4K60Hz, 3× USB 3.0, SD/TF, LAN 1Gbps, PD 100W" },
      { label: "Chất liệu", value: "Hợp kim nhôm tản nhiệt tốt" },
      { label: "Tương thích", value: "Windows, macOS, iPadOS" },
    ],
    description: {
      lead: "Phụ kiện mở rộng kết nối gọn nhẹ lý tưởng cho Ultrabook, MacBook và laptop doanh nhân.",
      highlights: [],
    },
    gifts: [],
    pageNumber: 1,
  },
  // PAGE 2 PRODUCTS
  {
    id: "ram-corsair-dominator-32g",
    slug: "ram-corsair-dominator-titanium-32gb-ddr5-6000-rgb",
    sku: "RAM-COR-DOM-32G",
    name: "RAM Corsair Dominator Titanium 32GB (2×16GB) DDR5-6000 RGB",
    shortName: "RAM Corsair Dominator 32GB DDR5",
    brand: "Corsair",
    category: "linh-kien",
    categoryLabel: "Linh kiện",
    usage: ["gaming", "creator", "do-hoa"],
    price: 4890000,
    oldPrice: 5390000,
    discountPercent: 9,
    rating: 4.9,
    reviewsCount: 27,
    soldCount: 72,
    stockStatus: "Sẵn hàng",
    warranty: "36 tháng chính hãng",
    badge: "Trang 2",
    image: "/images/page_2_corsair_dominator_titanium_ddr5_ram.webp",
    gallery: [
      "/images/page_2_corsair_dominator_titanium_ddr5_ram.webp",
      "/images/page_2_corsair_dominator_ddr5_rgb_bar_detail.webp",
    ],
    imageFit: "contain",
    shortSpecs: ["32GB (2×16GB)", "DDR5-6000 CL30", "Tản nhôm đúc", "LED DHX RGB"],
    specs: [
      { label: "Dung lượng", value: "32GB (2×16GB) Dual Channel" },
      { label: "Bus / Độ trễ", value: "DDR5 6000MT/s CL30" },
      { label: "Tản nhiệt", value: "Nhôm đúc nguyên khối DHX" },
      { label: "LED", value: "Thanh LED RGB tháo rời tùy biến" },
    ],
    description: {
      lead: "Kit RAM DDR5 đầu bảng của Corsair kết hợp hiệu năng xung nhịp cao và thẩm mỹ LED tinh xảo cho dàn PC flagship.",
      highlights: [
        {
          title: "Thanh LED DHX RGB tháo rời",
          body: "Dễ dàng tùy biến hiệu ứng ánh sáng qua phần mềm iCUE.",
          image: "/images/page_2_corsair_dominator_ddr5_rgb_bar_detail.webp",
        },
      ],
    },
    gifts: ["Hỗ trợ kích hoạt XMP / EXPO miễn phí"],
    pageNumber: 2,
  },
  {
    id: "psu-rog-strix-850w",
    slug: "nguon-asus-rog-strix-850w-80-plus-gold-atx-3-1",
    sku: "PSU-ROG-850G-A31",
    name: "Nguồn ASUS ROG Strix 850W 80 Plus Gold ATX 3.1",
    shortName: "Nguồn ASUS ROG Strix 850W ATX 3.1",
    brand: "ASUS",
    category: "linh-kien",
    categoryLabel: "Linh kiện",
    usage: ["gaming", "do-hoa", "creator"],
    price: 3990000,
    oldPrice: 4490000,
    discountPercent: 11,
    rating: 5.0,
    reviewsCount: 16,
    soldCount: 54,
    stockStatus: "Sẵn hàng",
    warranty: "120 tháng chính hãng",
    badge: "BH 10 năm",
    image: "/images/page_2_rog_strix_850w_atx_3.1_psu.webp",
    gallery: [
      "/images/page_2_rog_strix_850w_atx_3.1_psu.webp",
      "/images/page_2_rog_strix_850w_modular_ports_detail.webp",
    ],
    imageFit: "contain",
    shortSpecs: ["850W Gold", "ATX 3.1 / PCIe 5.1", "Full Modular", "Quạt 135mm"],
    specs: [
      { label: "Công suất thực", value: "850W · 80 Plus Gold" },
      { label: "Chuẩn nguồn", value: "ATX 3.1 & PCIe 5.1 (cáp 12V-2x6 nguyên bản)" },
      { label: "Cáp nguồn", value: "Full Modular đi dây gọn gàng" },
      { label: "Quạt làm mát", value: "Axial-tech 135mm siêu êm" },
    ],
    description: {
      lead: "Bộ nguồn chuẩn ATX 3.1 bền bỉ bảo hành 10 năm, cấp điện an toàn tuyệt đối cho RTX 5070 Ti / RTX 5080.",
      highlights: [
        {
          title: "Hệ thống cổng Full Modular khoa học",
          body: "Giúp tối ưu đi dây và thông thoáng luồng gió trong thùng máy.",
          image: "/images/page_2_rog_strix_850w_modular_ports_detail.webp",
        },
      ],
    },
    gifts: [],
    pageNumber: 2,
  },
  {
    id: "gear-hyperx-cloud-3-wireless",
    slug: "tai-nghe-hyperx-cloud-iii-wireless",
    sku: "GEAR-HX-CLOUD3W",
    name: "Tai nghe HyperX Cloud III Wireless",
    shortName: "Tai nghe HyperX Cloud III Wireless",
    brand: "HyperX",
    category: "gaming-gear",
    categoryLabel: "Gaming Gear",
    usage: ["gaming", "hoc-tap"],
    price: 3490000,
    oldPrice: 3990000,
    discountPercent: 13,
    rating: 4.9,
    reviewsCount: 39,
    soldCount: 117,
    stockStatus: "Sẵn hàng",
    warranty: "24 tháng chính hãng",
    badge: "Pin 120H",
    image: "/images/page_2_hyperx_cloud_iii_wireless_headset.webp",
    gallery: [
      "/images/page_2_hyperx_cloud_iii_wireless_headset.webp",
      "/images/page_2_hyperx_cloud_iii_earcup_controls.webp",
    ],
    imageFit: "contain",
    shortSpecs: ["Driver 53mm", "Pin 120 giờ", "2.4GHz", "Memory Foam"],
    specs: [
      { label: "Driver âm thanh", value: "53mm góc nghiêng tinh chỉnh" },
      { label: "Thời lượng pin", value: "Lên đến 120 giờ" },
      { label: "Kết nối", value: "2.4GHz Wireless độ trễ thấp" },
      { label: "Đệm tai", value: "Memory Foam cao cấp êm ái" },
    ],
    description: {
      lead: "Tai nghe gaming không dây siêu thoải mái với thời lượng pin kỷ lục 120 giờ và micro lọc ồn rõ ràng.",
      highlights: [
        {
          title: "Nút điều khiển trực quan trên chụp tai",
          body: "Chỉnh âm lượng và tắt/bật micro nhanh gọn ngay trong trận đấu.",
          image: "/images/page_2_hyperx_cloud_iii_earcup_controls.webp",
        },
      ],
    },
    gifts: [],
    pageNumber: 2,
  },
  // PAGE 3 PRODUCTS
  {
    id: "mon-dell-u2724de",
    slug: "man-hinh-dell-ultrasharp-u2724de-27-qhd-120hz",
    sku: "MON-DELL-U2724DE",
    name: 'Màn hình Dell UltraSharp U2724DE 27" QHD 120Hz Thunderbolt Hub',
    shortName: 'Màn hình Dell UltraSharp U2724DE 27"',
    brand: "Dell",
    category: "man-hinh",
    categoryLabel: "Màn hình",
    usage: ["do-hoa", "creator", "van-phong"],
    price: 13490000,
    oldPrice: 14990000,
    discountPercent: 10,
    rating: 5.0,
    reviewsCount: 24,
    soldCount: 61,
    stockStatus: "Còn hàng",
    warranty: "36 tháng Dell Premium",
    badge: "Đồ họa chuẩn màu",
    image: "/images/page_3_dell_ultrasharp_27_qhd_monitor.webp",
    gallery: [
      "/images/page_3_dell_ultrasharp_27_qhd_monitor.webp",
      "/images/page_3_dell_ultrasharp_27_thunderbolt_ports.webp",
    ],
    imageFit: "contain",
    shortSpecs: ["IPS Black 120Hz", "2000:1 Contrast", "98% DCI-P3", "TB4 PD 90W"],
    specs: [
      { label: "Tấm nền", value: '27" IPS Black QHD (2560×1440) 120Hz' },
      { label: "Độ tương phản", value: "2000:1 sâu hơn IPS thông thường" },
      { label: "Độ phủ màu", value: "98% DCI-P3 · Cân màu nhà máy" },
      { label: "Hub kết nối", value: "Thunderbolt 4 PD 90W & LAN RJ45" },
    ],
    description: {
      lead: "Màn hình đồ họa chuẩn doanh nhân & designer thế hệ mới với tần số quét 120Hz mượt mà và Hub Thunderbolt 4 tiện lợi.",
      highlights: [
        {
          title: "Cổng Thunderbolt 4 PD 90W & RJ45 tích hợp",
          body: "Chỉ một sợi cáp duy nhất vừa xuất hình, sạc laptop vừa truyền mạng LAN tốc độ cao.",
          image: "/images/page_3_dell_ultrasharp_27_thunderbolt_ports.webp",
        },
      ],
    },
    gifts: ["Bảo hành 1 đổi 1 theo tiêu chuẩn Dell UltraSharp"],
    pageNumber: 3,
  },
  {
    id: "case-nzxt-h6-flow",
    slug: "vo-case-nzxt-h6-flow-dual-chamber-atx",
    sku: "CASE-NZXT-H6FLOW",
    name: "Vỏ Case NZXT H6 Flow Dual-Chamber ATX",
    shortName: "Vỏ Case NZXT H6 Flow ATX",
    brand: "NZXT",
    category: "linh-kien",
    categoryLabel: "Linh kiện",
    usage: ["gaming", "creator"],
    price: 2890000,
    oldPrice: 3190000,
    discountPercent: 9,
    rating: 4.9,
    reviewsCount: 35,
    soldCount: 97,
    stockStatus: "Sẵn hàng",
    warranty: "24 tháng chính hãng",
    badge: "Dual-Chamber",
    image: "/images/page_3_nzxt_h6_flow_dual_chamber_case.webp",
    gallery: [
      "/images/page_3_nzxt_h6_flow_dual_chamber_case.webp",
      "/images/page_3_nzxt_h6_flow_interior_airflow.webp",
    ],
    imageFit: "cover",
    shortSpecs: ["Kính tràn viền", "2 khoang tách PSU", "3 quạt 120mm", "Chuẩn ATX"],
    specs: [
      { label: "Thiết kế", value: "2 khoang (Dual-Chamber) tách nguồn riêng biệt" },
      { label: "Kính cường lực", value: "Tràn viền 2 mặt khoe trọn linh kiện" },
      { label: "Quạt đi kèm", value: "3 quạt 120mm góc nghiêng làm mát trực tiếp GPU" },
    ],
    description: {
      lead: "Vỏ máy bể cá góc vát độc đáo tối ưu luồng gió trực diện vào card đồ họa mà vẫn gọn gàng diện tích bàn.",
      highlights: [
        {
          title: "Luồng gió góc nghiêng tối ưu tản nhiệt GPU",
          body: "Khoang sau rộng rãi giúp việc đi dây cực kỳ nhanh và đẹp mắt.",
          image: "/images/page_3_nzxt_h6_flow_interior_airflow.webp",
        },
      ],
    },
    gifts: [],
    pageNumber: 3,
  },
  {
    id: "cpu-intel-ultra-7-265k",
    slug: "cpu-intel-core-ultra-7-265k-lga-1851",
    sku: "CPU-INT-U7-265K",
    name: "CPU Intel Core Ultra 7 265K (Socket LGA 1851)",
    shortName: "CPU Intel Core Ultra 7 265K",
    brand: "Intel",
    category: "linh-kien",
    categoryLabel: "Linh kiện",
    usage: ["do-hoa", "creator", "gaming"],
    price: 10490000,
    oldPrice: 11290000,
    discountPercent: 7,
    rating: 4.8,
    reviewsCount: 21,
    soldCount: 58,
    stockStatus: "Sẵn hàng",
    warranty: "36 tháng chính hãng",
    badge: "AI Boost NPU",
    image: "/images/page_3_intel_core_ultra_7_265k_processor.webp",
    gallery: [
      "/images/page_3_intel_core_ultra_7_265k_processor.webp",
      "/images/page_3_intel_core_ultra_7_265k_contact_pads.webp",
    ],
    imageFit: "contain",
    shortSpecs: ["20 Nhân / 20 Luồng", "Boost 5.5GHz", "NPU AI Boost", "LGA 1851"],
    specs: [
      { label: "Nhân / Luồng", value: "20 Nhân (8P + 12E) / 20 Luồng" },
      { label: "Xung nhịp Boost", value: "5.5GHz" },
      { label: "Tích hợp AI", value: "NPU AI Boost & Intel QuickSync" },
      { label: "Bộ nhớ hỗ trợ", value: "DDR5-6400 · Socket LGA 1851" },
    ],
    description: {
      lead: "CPU Arrow Lake thế hệ mới tích hợp nhân NPU AI và bộ giải mã QuickSync tối ưu vượt trội cho biên tập video 4K/8K.",
      highlights: [
        {
          title: "Kiến trúc tiết kiệm điện & ổn định đa luồng",
          body: "Chạy mát và êm hơn khi render timeline dài trong Adobe Premiere và DaVinci Resolve.",
          image: "/images/page_3_intel_core_ultra_7_265k_contact_pads.webp",
        },
      ],
    },
    gifts: [],
    pageNumber: 3,
  },
];

export const ARTICLES: Article[] = [
  {
    id: "art-1",
    slug: "huong-dan-lua-chon-cau-hinh-pc-gaming-2k-4k",
    title: "Hướng dẫn lựa chọn cấu hình PC Gaming 2K & 4K tối ưu ngân sách",
    category: "Tư vấn cấu hình",
    date: "22/12/2026",
    readTime: "5 phút đọc",
    author: "Đội ngũ Kỹ thuật PC Vũ An",
    image: "/images/news_pc_gaming_2k_4k_build_guide.webp",
    lead: "Cách cân đối giữa CPU, GPU và nguồn công suất thực để đạt hiệu năng FPS ổn định mà không lãng phí chi phí.",
    featuredProductSlug: "pc-gaming-vu-an-glacier-white-ryzen-5-9600x-rtx-5070",
    sections: [
      {
        heading: "1. Xác định độ phân giải màn hình trước khi chọn linh kiện",
        paragraphs: [
          "Sai lầm phổ biến nhất khi tự build PC là dồn quá nhiều ngân sách vào CPU cao cấp hoặc tản nhiệt đắt tiền trong khi màn hình chỉ dừng lại ở Full HD 1080p, hoặc ngược lại — mua màn hình 2K 180Hz nhưng đi kèm card đồ họa tầm thấp.",
        ],
        bullets: [
          "Full HD (1080p · 144Hz–240Hz): Ưu tiên CPU xung nhịp đơn nhân cao (Core i5-14400F / Ryzen 5 7600) kết hợp RTX 4060 hoặc RTX 5060 8GB.",
          "QHD (2K 1440p · 165Hz–240Hz): Điểm ngọt hiệu năng trên giá thành năm 2026. Cấu hình lý tưởng là Ryzen 5 9600X / Ryzen 7 9700X đi cùng RTX 5070 12GB hoặc RTX 5070 Ti 16GB.",
          "UHD (4K 2160p · 120Hz+): Cần tối thiểu RTX 5080 16GB, RAM 32GB DDR5-6000 và nguồn chuẩn ATX 3.1 công suất 850W trở lên.",
        ],
      },
      {
        heading: "2. Gợi ý tỷ lệ phân bổ ngân sách theo từng độ phân giải",
        paragraphs: [
          "Dưới đây là tỷ lệ phân bổ ngân sách thực chiến được đội ngũ kỹ thuật PC Vũ An áp dụng cho hàng nghìn bộ máy mỗi năm:",
        ],
        table: {
          headers: ["Thành phần", "Tỷ lệ ngân sách", "Lưu ý chọn linh kiện"],
          rows: [
            ["Card đồ họa (GPU)", "38% – 42%", "Quyết định trực tiếp FPS ở 2K & 4K; ưu tiên VRAM ≥ 12GB"],
            ["CPU + Mainboard", "25% – 28%", "Chọn chipset B760 (Intel) hoặc B650/B850 (AM5) để dễ nâng cấp"],
            ["RAM + SSD NVMe", "12% – 15%", "Tối thiểu 32GB DDR5-6000 CL30 và SSD Gen4 1TB"],
            ["Nguồn + Vỏ + Tản nhiệt", "15% – 18%", "Nguồn chuẩn 80 Plus Gold ATX 3.1, vỏ mesh thoáng khí"],
          ],
        },
      },
      {
        heading: "3. Chọn bộ nguồn (PSU) và tản nhiệt đúng công suất thực",
        paragraphs: [
          "Với thế hệ GPU RTX 50 Series sử dụng đầu cấp nguồn 12V-2x6, người dùng nên chọn bộ nguồn đạt chuẩn ATX 3.0 / ATX 3.1 có dây nguồn nguyên bản đi kèm, tránh dùng đầu chuyển nhiều chạc. Kết hợp cùng tản nhiệt nước AIO 240mm hoặc tản khí tháp đôi sẽ giữ nhiệt độ CPU ổn định dưới 72°C khi chơi game nặng liên tục.",
        ],
      },
    ],
  },
  {
    id: "art-2",
    slug: "danh-gia-rtx-5070-ti-hieu-nang-2k",
    title: "Đánh giá RTX 5070 Ti: Hiệu năng thực tế ở độ phân giải 2K",
    category: "Đánh giá",
    date: "19/12/2026",
    readTime: "4 phút đọc",
    author: "Phòng Test Lab PC Vũ An",
    image: "/images/news_rtx_5070_ti_performance_review.webp",
    lead: "Kiểm thử thực tế mức FPS, nhiệt độ hoạt động và sức mạnh DLSS 4 Frame Generation trên cấu hình Ryzen 7 9700X tại showroom PC Vũ An.",
    featuredProductSlug: "vga-msi-geforce-rtx-5070-ti-gaming-trio-oc-16gb",
    sections: [
      {
        heading: "Kết quả thử nghiệm thực tế tại Test Lab PC Vũ An",
        paragraphs: [
          "Trong điều kiện phòng tiêu chuẩn 26°C tại TP.HCM, phiên bản 3 quạt tản nhiệt MSI Gaming Trio OC mang lại kết quả rất ấn tượng ở cả hiệu năng lẫn độ êm.",
        ],
        bullets: [
          "Hiệu năng Rasterization 2K: Đạt trung bình 135–165 FPS ở thiết lập Ultra trong các tựa game AAA như Black Myth: Wukong, Cyberpunk 2077 và Alan Wake 2.",
          "Công nghệ DLSS 4 & Multi Frame Generation: Giúp tăng tốc độ khung hình thêm 1.8x–2.2x mà vẫn giữ độ sắc nét chi tiết vùng rìa vật thể.",
          "Nhiệt độ & Độ ồn: Mức nhiệt tối đa chỉ 64°C, độ ồn quạt dưới 34 dBA khi chơi liên tục 2 giờ.",
          "Kết luận: Lựa chọn tối ưu nhất cho game thủ màn hình 2K 180Hz và người làm đồ họa 3D/AI bán chuyên với 16GB GDDR7.",
        ],
      },
    ],
  },
  {
    id: "art-3",
    slug: "so-sanh-intel-core-ultra-va-amd-ryzen-9000",
    title: "So sánh Intel Core Ultra và AMD Ryzen 9000: Chọn CPU nào để làm việc?",
    category: "So sánh phần cứng",
    date: "15/12/2026",
    readTime: "6 phút đọc",
    author: "Nguyễn Hoàng Nam — Kỹ sư phần cứng",
    image: "/images/news_cpu_comparison_ryzen_vs_core.webp",
    lead: "Phân tích ưu nhược điểm giữa kiến trúc Zen 5 (AM5) và Arrow Lake (LGA 1851) cho nhu cầu dựng phim Premiere, Blender và lập trình đa luồng.",
    featuredProductSlug: "cpu-amd-ryzen-7-9700x-am5",
    sections: [
      {
        heading: "1. AMD Ryzen 9000 (Ryzen 7 9700X / Ryzen 9 9950X)",
        paragraphs: [
          "AMD tiếp tục ghi điểm nhờ hiệu suất năng lượng vượt trội và khả năng nâng cấp dài hạn của socket AM5.",
        ],
        bullets: [
          "Ưu thế vượt trội về hiệu năng/watt (TDP 65W trên 9700X cực mát).",
          "Nền tảng socket AM5 hỗ trợ nâng cấp dài hạn đến 2027+.",
          "Phù hợp cho cả Gaming lẫn Render 3D Blender / V-Ray.",
        ],
      },
      {
        heading: "2. Intel Core Ultra (Core Ultra 7 265K / Core Ultra 9 285K)",
        paragraphs: [
          "Intel hướng mạnh tới nhà sáng tạo nội dung video và đa nhiệm doanh nghiệp với nhân NPU và QuickSync chuyên biệt.",
        ],
        bullets: [
          "Tích hợp nhân NPU chuyên dụng và bộ giải mã QuickSync tối ưu cực tốt cho Timeline 4K/8K trong Adobe Premiere Pro & DaVinci Resolve.",
          "Khả năng chạy đa nhiệm nhiều luồng nền ổn định.",
        ],
      },
    ],
  },
  {
    id: "art-4",
    slug: "huong-dan-nang-cap-ram-ddr5-va-ssd-nvme",
    title: "Hướng dẫn nâng cấp RAM DDR5 và SSD NVMe giúp máy tính chạy nhanh hơn",
    category: "Thủ thuật & Nâng cấp",
    date: "11/12/2026",
    readTime: "4 phút đọc",
    author: "Trung tâm Bảo hành PC Vũ An",
    image: "/images/category_ram_nvme_ssd.webp",
    lead: "Cách kiểm tra khe cắm, chọn bus RAM phù hợp chuẩn XMP/EXPO và gắn SSD NVMe Gen4 mà không làm mất bảo hành tem niêm phong.",
    featuredProductSlug: "ssd-samsung-990-evo-plus-1tb-nvme-m2",
    sections: [
      {
        heading: "4 bước nâng cấp RAM & SSD hiệu quả nhất",
        paragraphs: [
          "Nâng cấp bộ nhớ là phương án tiết kiệm nhất để tăng tốc độ phản hồi toàn hệ thống mà chưa cần thay toàn bộ PC.",
        ],
        bullets: [
          "Khi nào nên nâng cấp từ 16GB lên 32GB RAM? Khi trình duyệt Chrome mở > 25 tab kèm game hoặc phần mềm Adobe chiếm trên 80% dung lượng RAM.",
          "Chọn đúng cặp kit Dual-Channel: Luôn ưu tiên 2 thanh giống hệt nhau (2×16GB DDR5-6000) gắn vào khe A2 và B2 trên bo mạch chủ.",
          "Nâng cấp SSD NVMe Gen4: Tốc độ đọc/ghi 5.000–7.400 MB/s giúp rút ngắn thời gian khởi động Windows xuống dưới 9 giây và load map game tức thì.",
          "Dịch vụ hỗ trợ miễn phí tại PC Vũ An: Khách hàng mang máy tới 2 chi nhánh TP.HCM & Bình Dương được vệ sinh máy, gắn linh kiện nâng cấp và tối ưu BIOS miễn phí.",
        ],
      },
    ],
  },
];

export const BUILDER_SLOTS: BuilderSlotMeta[] = [
  { key: "cpu", label: "1. Vi xử lý (CPU)", shortLabel: "CPU", required: true },
  { key: "mainboard", label: "2. Bo mạch chủ (Mainboard)", shortLabel: "Mainboard", required: true },
  { key: "vga", label: "3. Card đồ họa (VGA)", shortLabel: "VGA", required: true },
  { key: "ram", label: "4. Bộ nhớ RAM", shortLabel: "RAM", required: true },
  { key: "ssd", label: "5. Ổ cứng SSD NVMe", shortLabel: "SSD", required: true },
  { key: "psu", label: "6. Nguồn máy tính (PSU)", shortLabel: "PSU", required: true },
  { key: "case", label: "7. Vỏ máy (Case)", shortLabel: "Case", required: true },
  { key: "cooling", label: "8. Tản nhiệt CPU", shortLabel: "Tản nhiệt", required: false },
  { key: "monitor", label: "9. Màn hình (Tùy chọn)", shortLabel: "Màn hình", required: false },
];

export const BUILDER_PARTS: BuilderPart[] = [
  // CPUs
  {
    id: "bp-cpu-9700x",
    slot: "cpu",
    name: "AMD Ryzen 7 9700X (AM5 · 8 Nhân / 16 Luồng)",
    brand: "AMD",
    price: 9290000,
    image: "/images/amd_ryzen_7_9700x_processor.webp",
    specText: "AM5 · 3.8–5.5GHz · TDP 65W",
    socket: "AM5",
    wattage: 88,
  },
  {
    id: "bp-cpu-u7-265k",
    slot: "cpu",
    name: "Intel Core Ultra 7 265K (LGA 1851 · 20 Nhân)",
    brand: "Intel",
    price: 10490000,
    image: "/images/page_3_intel_core_ultra_7_265k_processor.webp",
    specText: "LGA 1851 · Boost 5.5GHz · NPU AI",
    socket: "LGA1851",
    wattage: 125,
  },
  {
    id: "bp-cpu-i5-14400f",
    slot: "cpu",
    name: "Intel Core i5-14400F (LGA 1700 · 10 Nhân)",
    brand: "Intel",
    price: 5190000,
    image: "/images/category_processor_cpu.webp",
    specText: "LGA 1700 · Boost 4.7GHz · TDP 65W",
    socket: "LGA1700",
    wattage: 80,
  },
  // Mainboards
  {
    id: "bp-mb-b650a",
    slot: "mainboard",
    name: "ASUS ROG STRIX B650-A GAMING WIFI DDR5",
    brand: "ASUS",
    price: 6290000,
    image: "/images/b760_gaming_motherboard.webp",
    specText: "Socket AM5 · ATX · DDR5 · Wi-Fi 6E",
    socket: "AM5",
    ramType: "DDR5",
    formFactor: "ATX",
  },
  {
    id: "bp-mb-b760f",
    slot: "mainboard",
    name: "ASUS ROG STRIX B760-F GAMING WIFI DDR5",
    brand: "ASUS",
    price: 5890000,
    image: "/images/b760_gaming_motherboard.webp",
    specText: "Socket LGA 1700 · ATX · DDR5 · Wi-Fi 6E",
    socket: "LGA1700",
    ramType: "DDR5",
    formFactor: "ATX",
  },
  {
    id: "bp-mb-z890",
    slot: "mainboard",
    name: "ASUS TUF Gaming Z890-PLUS WIFI DDR5",
    brand: "ASUS",
    price: 7890000,
    image: "/images/b760_gaming_motherboard.webp",
    specText: "Socket LGA 1851 · ATX · DDR5 · Thunderbolt 4",
    socket: "LGA1851",
    ramType: "DDR5",
    formFactor: "ATX",
  },
  // VGAs
  {
    id: "bp-vga-5070ti",
    slot: "vga",
    name: "MSI GeForce RTX 5070 Ti Gaming Trio OC 16GB",
    brand: "MSI",
    price: 24990000,
    image: "/images/rtx_5070_series_graphics_card.webp",
    specText: "16GB GDDR7 · 3 quạt TRI FROZR 4",
    wattage: 300,
  },
  {
    id: "bp-vga-5060",
    slot: "vga",
    name: "ASUS Dual GeForce RTX 5060 8GB OC",
    brand: "ASUS",
    price: 10990000,
    image: "/images/category_graphics_card_vga.webp",
    specText: "8GB GDDR7 · Nhỏ gọn mát mẻ",
    wattage: 165,
  },
  // RAM
  {
    id: "bp-ram-cor-32",
    slot: "ram",
    name: "Corsair Dominator Titanium 32GB (2×16GB) DDR5-6000",
    brand: "Corsair",
    price: 4890000,
    image: "/images/page_2_corsair_dominator_titanium_ddr5_ram.webp",
    specText: "32GB DDR5-6000 CL30 · RGB",
    ramType: "DDR5",
    wattage: 10,
  },
  {
    id: "bp-ram-king-32",
    slot: "ram",
    name: "Kingston Fury Beast 32GB (2×16GB) DDR5-5600",
    brand: "Kingston",
    price: 2890000,
    image: "/images/category_ram_nvme_ssd.webp",
    specText: "32GB DDR5-5600 · Tản nhiệt thấp",
    ramType: "DDR5",
    wattage: 8,
  },
  // SSD
  {
    id: "bp-ssd-990evo",
    slot: "ssd",
    name: "SSD Samsung 990 EVO Plus 1TB NVMe M.2",
    brand: "Samsung",
    price: 2190000,
    image: "/images/samsung_990_evo_nvme_ssd.webp",
    specText: "PCIe Gen4 · Đọc 7.150 MB/s",
    wattage: 6,
  },
  {
    id: "bp-ssd-2tb",
    slot: "ssd",
    name: "SSD Samsung 990 EVO Plus 2TB NVMe M.2",
    brand: "Samsung",
    price: 4190000,
    image: "/images/samsung_990_evo_nvme_ssd.webp",
    specText: "PCIe Gen4 · Dung lượng 2TB",
    wattage: 7,
  },
  // PSU
  {
    id: "bp-psu-850",
    slot: "psu",
    name: "ASUS ROG Strix 850W 80 Plus Gold ATX 3.1",
    brand: "ASUS",
    price: 3990000,
    image: "/images/page_2_rog_strix_850w_atx_3.1_psu.webp",
    specText: "850W · Full Modular · Cáp 12V-2x6",
    psuWatts: 850,
  },
  {
    id: "bp-psu-650",
    slot: "psu",
    name: "Corsair CX650 650W 80 Plus Bronze",
    brand: "Corsair",
    price: 1490000,
    image: "/images/page_2_rog_strix_850w_atx_3.1_psu.webp",
    specText: "650W · Công suất thực",
    psuWatts: 650,
  },
  // Case
  {
    id: "bp-case-nzxt-h6",
    slot: "case",
    name: "NZXT H6 Flow Dual-Chamber ATX",
    brand: "NZXT",
    price: 2890000,
    image: "/images/page_3_nzxt_h6_flow_dual_chamber_case.webp",
    specText: "Kính cường lực 2 mặt · Kèm 3 quạt 120mm",
  },
  {
    id: "bp-case-glacier",
    slot: "case",
    name: "Vỏ bể cá Glacier White ATX Panorama",
    brand: "PC Vũ An",
    price: 1890000,
    image: "/images/glacier_white_gaming_pc_front_view.webp",
    specText: "Tông trắng đồng bộ · Hỗ trợ AIO 360mm",
  },
  // Cooling
  {
    id: "bp-cool-aio240",
    slot: "cooling",
    name: "Tản nhiệt nước AIO 240mm ARGB White",
    brand: "Thermalright",
    price: 1790000,
    image: "/images/aio_liquid_cooling_system.webp",
    specText: "Radiator 240mm · Quạt PWM ARGB",
    wattage: 12,
  },
  // Monitor
  {
    id: "bp-mon-lg27",
    slot: "monitor",
    name: 'LG UltraGear 27GS75Q 27" IPS 2K 180Hz',
    brand: "LG",
    price: 6490000,
    image: "/images/lg_ultragear_27_2k_monitor.webp",
    specText: '27" QHD · 1ms · Chân đế xoay dọc',
  },
  {
    id: "bp-mon-dell27",
    slot: "monitor",
    name: 'Dell UltraSharp U2724DE 27" QHD 120Hz',
    brand: "Dell",
    price: 13490000,
    image: "/images/page_3_dell_ultrasharp_27_qhd_monitor.webp",
    specText: "IPS Black · 98% DCI-P3 · TB4 PD 90W",
  },
];

export const DEFAULT_BUILD: Partial<Record<BuilderSlotKey, string>> = {
  cpu: "bp-cpu-9700x",
  mainboard: "bp-mb-b650a",
  vga: "bp-vga-5070ti",
  ram: "bp-ram-cor-32",
  ssd: "bp-ssd-990evo",
  psu: "bp-psu-850",
  case: "bp-case-nzxt-h6",
  cooling: "bp-cool-aio240",
};

export const INITIAL_SAVED_BUILDS: SavedBuild[] = [
  {
    id: "build-glacier",
    name: "Gaming 2K · Glacier White",
    tag: "Gaming 2K",
    updatedAt: "21/12/2026",
    parts: DEFAULT_BUILD,
  },
  {
    id: "build-ws-ai",
    name: "Workstation AI & Render",
    tag: "Đồ họa & AI",
    updatedAt: "15/12/2026",
    parts: {
      cpu: "bp-cpu-u7-265k",
      mainboard: "bp-mb-z890",
      vga: "bp-vga-5070ti",
      ram: "bp-ram-cor-32",
      ssd: "bp-ssd-2tb",
      psu: "bp-psu-850",
      case: "bp-case-nzxt-h6",
      cooling: "bp-cool-aio240",
      monitor: "bp-mon-dell27",
    },
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: "VA-20261223",
    createdAt: "23/12/2026 · 09:42",
    status: "shipping",
    statusLabel: "Đang giao hàng 2H",
    stepIndex: 3,
    estimatedDelivery: "23/12/2026 · Trước 16:30",
    customerName: "Nguyễn Minh Khang",
    phone: "0908123456",
    address: "456 Nguyễn Đình Chiểu, Phường Bàn Cờ, TP. Hồ Chí Minh",
    deliveryMethod: "shipping",
    paymentMethod: "VNPAY QR (Đã thanh toán)",
    shippingFee: 0,
    discount: 500000,
    total: 44770000,
    items: [
      {
        productId: "pc-glacier-5070",
        slug: "pc-gaming-vu-an-glacier-white-ryzen-5-9600x-rtx-5070",
        name: "PC Gaming PC Vũ An Glacier Ryzen 5 9600X / RTX 5070 White",
        image: "/images/glacier_white_gaming_pc_front_view.webp",
        variantLabel: "32GB DDR5 / SSD 1TB",
        price: 35490000,
        quantity: 1,
      },
      {
        productId: "mon-lg-27gs75q",
        slug: "man-hinh-lg-ultragear-27gs75q-27-ips-2k-180hz",
        name: 'Màn hình LG UltraGear 27GS75Q 27" IPS 2K 180Hz',
        image: "/images/lg_ultragear_27_2k_monitor.webp",
        price: 6490000,
        quantity: 1,
      },
      {
        productId: "gear-logi-gpro-tkl",
        slug: "ban-phim-co-logitech-g-pro-x-tkl",
        name: "Bàn phím cơ Logitech G Pro X TKL",
        image: "/images/logitech_g_pro_mechanical_keyboard.webp",
        price: 3290000,
        quantity: 1,
      },
    ],
    timeline: [
      { time: "23/12/2026 14:20", title: "Shipper nội thành đã nhận hàng", detail: "Kỹ thuật viên giao hàng đang di chuyển tới khu vực Bàn Cờ, TP.HCM.", done: true },
      { time: "23/12/2026 12:45", title: "Hoàn tất Stress Test & đóng gói chống sốc", detail: "Biên bản kiểm thử nhiệt độ CPU 65°C, GPU 62°C đạt chuẩn.", done: true },
      { time: "23/12/2026 10:30", title: "Đang lắp ráp tại phòng kỹ thuật TP.HCM", detail: "Đi dây gọn gàng, cài Windows 11 & driver chính hãng.", done: true },
      { time: "23/12/2026 09:45", title: "Đã xác nhận thanh toán VNPAY", detail: "Đơn hàng đã được tiếp nhận và phân công kỹ thuật viên.", done: true },
    ],
  },
  {
    id: "VA-20261218",
    createdAt: "18/12/2026 · 15:15",
    status: "delivered",
    statusLabel: "Đã giao thành công",
    stepIndex: 4,
    estimatedDelivery: "18/12/2026 · 17:05",
    customerName: "Nguyễn Minh Khang",
    phone: "0908123456",
    address: "128 Lý Thường Kiệt, Phường Diên Hồng, TP. Hồ Chí Minh (Nhận tại Showroom)",
    deliveryMethod: "pickup",
    paymentMethod: "Thẻ tín dụng (Trả góp 0%)",
    shippingFee: 0,
    discount: 0,
    total: 29490000,
    items: [
      {
        productId: "laptop-asus-tuf-f16",
        slug: "asus-tuf-gaming-f16-fx607jv",
        name: "ASUS TUF Gaming F16 FX607JV",
        image: "/images/asus_tuf_gaming_f16_laptop.webp",
        price: 29490000,
        quantity: 1,
      },
    ],
    timeline: [
      { time: "18/12/2026 17:05", title: "Khách hàng đã nhận máy tại Showroom TP.HCM", detail: "Đã bàn giao phiếu bảo hành điện tử & quà tặng balo.", done: true },
      { time: "18/12/2026 15:25", title: "Đã sẵn sàng tại quầy nhận hàng", detail: "Kiểm tra nguyên seal và kích hoạt bảo hành ASUS VN.", done: true },
    ],
  },
  {
    id: "VA-20261210",
    createdAt: "10/12/2026 · 11:02",
    status: "assembling",
    statusLabel: "Đang lắp ráp",
    stepIndex: 1,
    estimatedDelivery: "24/12/2026",
    customerName: "Trần Thanh Hà",
    phone: "0912345678",
    address: "268 Đại lộ Bình Dương, Phường Phú Lợi, Bình Dương",
    deliveryMethod: "shipping",
    paymentMethod: "Chuyển khoản ngân hàng",
    shippingFee: 0,
    discount: 0,
    total: 58990000,
    items: [
      {
        productId: "pc-ws-5080",
        slug: "pc-workstation-ryzen-9-rtx-5080",
        name: "PC Workstation Ryzen 9 RTX 5080",
        image: "/images/workstation_pc_ryzen_9_rtx_5080.webp",
        price: 58990000,
        quantity: 1,
      },
    ],
    timeline: [
      { time: "10/12/2026 11:30", title: "Đang xuất kho linh kiện & lắp ráp", detail: "Kỹ thuật viên chi nhánh Bình Dương đang lắp đặt hệ thống AIO 360mm.", done: true },
      { time: "10/12/2026 11:05", title: "Đã xác nhận đơn hàng", detail: "Đã giữ đủ linh kiện chính hãng.", done: true },
    ],
  },
];

export const SHOWROOMS: Showroom[] = [
  {
    id: "hcm",
    name: "Showroom & TTBH PC Vũ An — TP. Hồ Chí Minh",
    city: "TP. Hồ Chí Minh",
    address: "128 Lý Thường Kiệt, Phường Diên Hồng, TP. Hồ Chí Minh",
    hours: "08:30 – 21:00 (Thứ 2 – Chủ nhật)",
    hotline: "1900 0000 (Nhánh 1)",
    services: [
      "Trải nghiệm trực tiếp 20+ dàn PC Gaming & Màn hình 2K/4K",
      "Lắp ráp PC lấy ngay trong 90 phút",
      "Trung tâm bảo hành & vệ sinh máy miễn phí",
      "Bãi giữ xe ô tô & xe máy rộng rãi",
    ],
    mapUrl: "https://maps.google.com/?q=128+Ly+Thuong+Kiet+Ho+Chi+Minh",
  },
  {
    id: "bd",
    name: "Showroom & TTBH PC Vũ An — Bình Dương",
    city: "Bình Dương",
    address: "268 Đại lộ Bình Dương, Phường Phú Lợi, Bình Dương",
    hours: "08:30 – 20:30 (Thứ 2 – Chủ nhật)",
    hotline: "1900 0000 (Nhánh 2)",
    services: [
      "Khu vực tư vấn doanh nghiệp & Workstation",
      "Giao nhanh nội thành Bình Dương trong 2H",
      "Tiếp nhận bảo hành & cho mượn linh kiện tạm thời",
      "Hỗ trợ trả góp 0% trực tiếp tại quầy",
    ],
    mapUrl: "https://maps.google.com/?q=268+Dai+lo+Binh+Duong",
  },
];

export const WARRANTY_TABLE = [
  { group: "PC Gaming & Workstation (lắp ráp sẵn)", duration: "36 tháng từng linh kiện", policy: "Đổi mới 15 ngày đầu nếu lỗi NSX" },
  { group: "Laptop chính hãng (ASUS, Lenovo...)", duration: "24 tháng", policy: "Bảo hành chính hãng toàn quốc" },
  { group: "CPU / Mainboard / VGA / RAM DDR5", duration: "36 tháng", policy: "Hỗ trợ cho mượn linh kiện tương đương" },
  { group: "Ổ cứng SSD NVMe Samsung", duration: "60 tháng", policy: "Bảo hành theo chuẩn TBW nhà sản xuất" },
  { group: "Nguồn máy tính cao cấp (ROG Strix)", duration: "120 tháng", policy: "Đổi mới theo chính sách hãng" },
  { group: "Màn hình Gaming / Đồ họa", duration: "24 – 36 tháng", policy: "Bao test điểm ảnh chết tại showroom" },
  { group: "Gaming Gear (Phím, Chuột, Tai nghe)", duration: "24 tháng", policy: "1 đổi 1 theo quy định hãng" },
];

export const SERIAL_DATABASE: Record<string, { product: string; status: string; expires: string; branch: string }> = {
  "PCVA-5070-2026": {
    product: "PC Gaming Vũ An Glacier Ryzen 5 9600X / RTX 5070",
    status: "Còn bảo hành chính hãng",
    expires: "23/12/2029",
    branch: "Showroom TP.HCM",
  },
  "RTX5070TI-8821": {
    product: "VGA MSI GeForce RTX 5070 Ti Gaming Trio OC 16GB",
    status: "Còn bảo hành chính hãng",
    expires: "15/11/2029",
    branch: "Showroom Bình Dương",
  },
  "TUF-F16-9942": {
    product: "Laptop ASUS TUF Gaming F16 FX607JV",
    status: "Còn bảo hành chính hãng",
    expires: "18/12/2028",
    branch: "Showroom TP.HCM",
  },
};

export const GUIDE_FAQS: FaqItem[] = [
  {
    question: "Trả góp 0% qua thẻ tín dụng có mất thêm phí chuyển đổi không?",
    answer: "Với các kỳ hạn 3 hoặc 6 tháng tại ngân hàng liên kết, PC Vũ An hỗ trợ 0% lãi suất. Một số ngân hàng có thể thu phí chuyển đổi giao dịch nhỏ (hiển thị minh bạch trước khi xác nhận).",
  },
  {
    question: "Mua trả góp qua công ty tài chính (HD Saison / Home Credit) cần giấy tờ gì?",
    answer: "Chỉ cần CCCD gắn chip chính chủ (từ 18 tuổi trở lên). Thời gian duyệt hồ sơ trực tiếp tại showroom TP.HCM hoặc Bình Dương chỉ từ 15–20 phút.",
  },
  {
    question: "Thời gian giao hàng hỏa tốc 2H áp dụng cho khu vực nào?",
    answer: "Dịch vụ giao hỏa tốc 2H miễn phí áp dụng cho đơn hàng từ 5.000.000₫ trong bán kính 15km từ showroom TP.HCM và Bình Dương.",
  },
  {
    question: "Tôi có được kiểm tra máy và xem biên bản test trước khi thanh toán không?",
    answer: "Có. Với tất cả đơn hàng PC lắp ráp sẵn hoặc Build PC, kỹ thuật viên gửi ảnh/video chạy Stress Test và cho phép khách hàng kiểm tra ngoại quan trước khi thanh toán.",
  },
];

export const WARRANTY_FAQS: FaqItem[] = [
  {
    question: "Thời gian xử lý bảo hành thông thường là bao lâu?",
    answer: "Lỗi phần mềm hoặc linh kiện có sẵn kho sẽ được xử lý ngay trong ngày. Các trường hợp gửi hãng thường từ 5–10 ngày làm việc; khách hàng được hỗ trợ cho mượn linh kiện thay thế.",
  },
  {
    question: "Tự nâng cấp RAM hoặc SSD tại nhà có bị mất bảo hành PC không?",
    answer: "Không. PC Vũ An bảo hành theo số Serial từng linh kiện riêng biệt, không khóa tem vỏ case. Khách hàng vẫn được hỗ trợ gắn nâng cấp miễn phí tại showroom.",
  },
  {
    question: "Chính sách 1 đổi 1 trong 15 ngày áp dụng như thế nào?",
    answer: "Áp dụng cho sản phẩm phát sinh lỗi kỹ thuật từ nhà sản xuất, còn đầy đủ hộp, phụ kiện đi kèm và không bị rơi vỡ, vô nước hay chập cháy do nguồn điện ngoài.",
  },
];

export const PARTNER_VOUCHERS: Record<string, { label: string; amount: number; minOrder: number }> = {
  VUAN500: { label: "Giảm 500.000₫ cho đơn từ 10.000.000₫", amount: 500000, minOrder: 10000000 },
  GAMING200: { label: "Giảm 200.000₫ cho phụ kiện & gear", amount: 200000, minOrder: 2000000 },
  FREESHIP: { label: "Hỗ trợ 100.000₫ phí vận chuyển", amount: 100000, minOrder: 0 },
};

export const PROMO_IMAGE_ASSETS = {
  builderShowcase: "/images/custom_pc_builder_showcase.webp",
  technicianService: "/images/pc_assembly_warranty_technician.webp",
  officeSetup: "/images/office_business_pc_setup.webp",
};
